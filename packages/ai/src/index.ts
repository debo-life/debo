import type {
  Source,
  AskMode,
  SourceStrictness,
  AskResponse,
  AnswerCitation,
  SearchResult,
  MemoryItem,
  People,
  Task,
  Decision,
  ChatMessage,
  TaskStatus,
  TaskPriority,
  DecisionStatus,
} from "@debo/types";

import {
  searchMemory,
  buildContext,
  buildCitation,
  validateCitations,
  extractPeople,
  extractTasks,
  extractDecisions,
  chunkText,
} from "@debo/memory";

import type { MemoryDB } from "@debo/memory";

// --- AI Provider Interface ---

export interface GenerateOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  system?: string;
}

export interface AIProvider {
  generateText(prompt: string, options?: GenerateOptions): Promise<string>;
  streamText(
    prompt: string,
    options?: GenerateOptions
  ): AsyncIterable<string>;
}

// --- Mock Provider ---

interface MockResponsePattern {
  keywords: RegExp[];
  answer: string;
  citation: {
    sourceTitle: string;
    sourceType: Source["type"];
    excerpt: string;
  };
}

const MOCK_PATTERNS: MockResponsePattern[] = [
  {
    keywords: [/promise/i, /raj/i],
    answer:
      "You promised Raj that you would send the Q4 budget allocation by Friday.",
    citation: {
      sourceTitle: "Voice note - Team standup",
      sourceType: "voice",
      excerpt:
        "Raj asked about the Q4 budget and I promised to send the allocation breakdown by end of week Friday.",
    },
  },
  {
    keywords: [/task/i, /todo/i, /to do/i],
    answer:
      "Here are your recent tasks:\n1. Send Q4 budget to Raj (due Friday)\n2. Review the design mockups for the dashboard\n3. Schedule a meeting with the engineering team about the API refactor",
    citation: {
      sourceTitle: "Weekly planning journal",
      sourceType: "journal",
      excerpt:
        "Tasks for this week: send Q4 budget, review design mockups, schedule engineering sync.",
    },
  },
  {
    keywords: [/decision/i, /decided/i, /chose/i],
    answer:
      "You decided to use PostgreSQL over MongoDB for the new project because of the need for complex relational queries and better data integrity guarantees.",
    citation: {
      sourceTitle: "Architecture discussion",
      sourceType: "chat",
      excerpt:
        "After comparing options, decided on PostgreSQL. Complex relational queries and data integrity are the key requirements.",
    },
  },
  {
    keywords: [/meeting/i, /call/i, /discuss/i],
    answer:
      "In your last meeting with the product team, you discussed the roadmap for Q1 2026. Key decisions included prioritizing the mobile app and deferring the analytics dashboard to Q2.",
    citation: {
      sourceTitle: "Product sync notes",
      sourceType: "journal",
      excerpt:
        "Product sync: Q1 roadmap finalized. Mobile app is top priority. Analytics dashboard moved to Q2.",
    },
  },
  {
    keywords: [/budget/i, /cost/i, /spend/i, /money/i],
    answer:
      "Based on your recent notes, the Q4 marketing budget is $45,000, with $15,000 allocated to paid ads and $20,000 to content creation. The remaining $10,000 is reserved for events.",
    citation: {
      sourceTitle: "Budget planning email",
      sourceType: "debo_mail",
      excerpt:
        "Q4 marketing budget breakdown: $45k total. Paid ads $15k, content $20k, events $10k.",
    },
  },
];

const DEFAULT_MOCK: MockResponsePattern = {
  keywords: [],
  answer:
    "Based on your memories, I found some relevant information. Here is what I know about this topic from your saved sources.",
  citation: {
    sourceTitle: "General notes",
    sourceType: "journal",
    excerpt: "A collection of notes and observations from recent conversations and meetings.",
  },
};

export class MockProvider implements AIProvider {
  async generateText(prompt: string, _options?: GenerateOptions): Promise<string> {
    const pattern =
      MOCK_PATTERNS.find((p) => p.keywords.every((kw) => kw.test(prompt))) ??
      DEFAULT_MOCK;
    return pattern.answer;
  }

  async *streamText(
    prompt: string,
    _options?: GenerateOptions
  ): AsyncIterable<string> {
    const text = await this.generateText(prompt);
    const words = text.split(" ");
    for (const word of words) {
      yield word + " ";
      await new Promise((r) => setTimeout(r, 20));
    }
  }
}

// --- Provider Factory ---

export interface ProviderConfig {
  openaiApiKey?: string;
  anthropicApiKey?: string;
  groqApiKey?: string;
  ollamaBaseUrl?: string;
  useMock?: boolean;
}

export function createProvider(config: ProviderConfig): AIProvider {
  if (config.useMock) {
    return new MockProvider();
  }

  // If no API keys are provided, fall back to mock
  if (!config.openaiApiKey && !config.anthropicApiKey && !config.groqApiKey) {
    return new MockProvider();
  }

  // Real providers would be instantiated here based on available keys.
  // For now, return MockProvider as placeholder until real SDKs are integrated.
  return new MockProvider();
}

// --- Ask Debo Pipeline ---

export interface AskOptions {
  mode?: AskMode;
  strictness?: SourceStrictness;
  maxResults?: number;
  saveToHistory?: boolean;
}

interface ChatDB extends MemoryDB {
  createChatMessage(
    message: Omit<ChatMessage, "id" | "createdAt">
  ): Promise<ChatMessage>;
}

export async function askDebo(
  db: ChatDB,
  question: string,
  options: AskOptions = {}
): Promise<AskResponse> {
  const {
    mode = "recall",
    strictness = "only_my_memories",
    maxResults = 5,
    saveToHistory = true,
  } = options;

  // Step 1: Classify intent
  const classifiedMode = classifyIntent(question, mode);

  // Step 2: Search memory
  const sourceTypes = strictness === "only_my_memories" ? undefined : undefined; // all types for now
  const results = await searchMemory(db, question, {
    limit: maxResults,
    sourceTypes,
  });

  // Step 3: Build context
  const context = buildContext(question, results);

  // Step 4: Build prompt
  const systemPrompt = buildSystemPrompt(classifiedMode, strictness);
  const fullPrompt = `${systemPrompt}\n\n${context}\n\nQuestion: ${question}`;

  // Step 5: Generate answer (mock for now)
  const provider = new MockProvider();
  const answer = await provider.generateText(fullPrompt);

  // Step 6: Build citations
  let citations: AnswerCitation[] = results.map((r) => r.citation);

  // Step 7: Validate citations
  citations = await validateCitations(db, citations);

  // Step 8: Suggest actions
  const suggestedActions = suggestActions(classifiedMode, results);

  // Step 9: Collect sources
  const sources = results.map((r) => r.source);

  // Step 10: Save to chat history
  if (saveToHistory) {
    await db.createChatMessage({
      threadId: "ask-debo",
      role: "user",
      content: question,
    });
    await db.createChatMessage({
      threadId: "ask-debo",
      role: "assistant",
      content: answer,
      citations,
    });
  }

  return {
    answer,
    citations,
    suggestedActions,
    sources,
  };
}

// --- Memory Extraction Pipeline ---

interface ExtractionDB extends MemoryDB {
  createChunk(
    chunk: Omit<MemoryChunkType, "id" | "createdAt">
  ): Promise<MemoryChunkType>;
}

interface MemoryChunkType {
  id: string;
  sourceId: string;
  content: string;
  index: number;
  embedding?: number[];
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface ExtractionResult {
  people: People[];
  tasks: Task[];
  decisions: Decision[];
  chunksCount: number;
}

export async function extractMemoryFromSource(
  db: ExtractionDB,
  sourceId: string
): Promise<ExtractionResult> {
  // Step 1: Get source content
  const source = await db.getSource(sourceId);
  if (!source || !source.content) {
    return { people: [], tasks: [], decisions: [], chunksCount: 0 };
  }

  const text = source.content;

  // Step 2: Create chunks
  const chunkTexts = chunkText(text, { maxChunkSize: 1000, overlap: 100 });
  const chunks: MemoryChunkType[] = [];

  for (let i = 0; i < chunkTexts.length; i++) {
    const chunk = await db.createChunk({
      sourceId,
      content: chunkTexts[i],
      index: i,
    });
    chunks.push(chunk);
  }

  // Step 3: Extract people
  const extractedPeople = extractPeople(text);
  const people: People[] = [];
  for (const ep of extractedPeople) {
    const existing = await db.findPersonByName(ep.name);
    if (existing) {
      people.push(existing);
    } else {
      const person = await db.createPerson({
        name: ep.name,
        normalized: ep.name.toLowerCase(),
        role: undefined,
        org: undefined,
        metadata: { context: ep.context },
      });
      people.push(person);
    }
  }

  // Step 4: Extract tasks
  const extractedTasks = extractTasks(text);
  const tasks: Task[] = [];
  for (const et of extractedTasks) {
    const task = await db.createTask({
      sourceId,
      title: et.title,
      description: et.duePhrase ? `Due: ${et.duePhrase}` : undefined,
      status: "inbox" as TaskStatus,
      priority: "medium" as TaskPriority,
      assignee: et.assignee,
    });
    tasks.push(task);
  }

  // Step 5: Extract decisions
  const extractedDecisions = extractDecisions(text);
  const decisions: Decision[] = [];
  for (const ed of extractedDecisions) {
    const decision = await db.createDecision({
      sourceId,
      title: ed.title,
      content: ed.content,
      status: "active" as DecisionStatus,
    });
    decisions.push(decision);
  }

  return { people, tasks, decisions, chunksCount: chunks.length };
}

// --- Helpers ---

function classifyIntent(question: string, fallback: AskMode): AskMode {
  const lower = question.toLowerCase();

  if (/what (did|was|were|is|are|do)/i.test(lower) || /remember|recall|tell me about/i.test(lower)) {
    return "recall";
  }
  if (/summarize|summary|overview|brief/i.test(lower)) {
    return "summarize";
  }
  if (/task|todo|to-do|action item|need to do/i.test(lower)) {
    return "find_tasks";
  }
  if (/plan|schedule|roadmap|timeline/i.test(lower)) {
    return "plan";
  }
  if (/draft|write|compose|create a/i.test(lower)) {
    return "draft";
  }
  if (/compare|versus|vs|difference|better/i.test(lower)) {
    return "compare";
  }

  return fallback;
}

function buildSystemPrompt(mode: AskMode, strictness: SourceStrictness): string {
  const modeInstructions: Record<AskMode, string> = {
    recall:
      "Answer the question based on the user's memories. Be specific and cite sources.",
    summarize:
      "Provide a comprehensive summary based on the user's memories. Organize by themes.",
    find_tasks:
      "Find and list all relevant tasks, action items, and to-dos from the user's memories.",
    plan:
      "Help the user plan based on their memories. Consider deadlines, priorities, and dependencies.",
    draft:
      "Draft content based on the user's memories, writing style, and past decisions.",
    compare:
      "Compare the options mentioned in the user's memories. Highlight pros and cons.",
  };

  const strictnessNote: Record<SourceStrictness, string> = {
    only_my_memories:
      "ONLY use information from the provided memory sources. Do not add external knowledge.",
    memories_plus_reasoning:
      "Use the memory sources as primary evidence. You may add reasoning and connections.",
    brainstorm:
      "Use memories as a starting point. Feel free to brainstorm and suggest new ideas.",
  };

  return `You are Debo, a personal memory assistant. ${modeInstructions[mode]}\n\n${strictnessNote[strictness]}`;
}

function suggestActions(mode: AskMode, results: SearchResult[]): string[] {
  const actions: string[] = [];

  if (results.length > 0) {
    actions.push("View source details");
  }

  switch (mode) {
    case "find_tasks":
      actions.push("Create a task", "Export tasks");
      break;
    case "summarize":
      actions.push("Save as note", "Share summary");
      break;
    case "plan":
      actions.push("Create project", "Set reminders");
      break;
    case "draft":
      actions.push("Edit draft", "Save to journal");
      break;
    case "compare":
      actions.push("Make a decision", "Save comparison");
      break;
    case "recall":
    default:
      actions.push("Ask follow-up", "Save to favorites");
      break;
  }

  return actions;
}
