import type {
  Source,
  MemoryChunk,
  MemoryItem,
  People,
  Task,
  Decision,
  AnswerCitation,
  SearchResult,
  Confidence,
  TaskStatus,
  TaskPriority,
  DecisionStatus,
} from "@debo/types";

// --- Database interface (minimal shape needed) ---

export interface MemoryDB {
  getChunksBySourceId(sourceId: string): Promise<MemoryChunk[]>;
  getSource(sourceId: string): Promise<Source | null>;
  searchChunks(query: string, limit?: number): Promise<MemoryChunk[]>;
  createMemoryItem(item: Omit<MemoryItem, "id" | "createdAt" | "updatedAt">): Promise<MemoryItem>;
  createPerson(person: Omit<People, "id" | "createdAt">): Promise<People>;
  findPersonByName(name: string): Promise<People | null>;
  createTask(task: Omit<Task, "id" | "createdAt" | "updatedAt">): Promise<Task>;
  createDecision(decision: Omit<Decision, "id" | "createdAt" | "updatedAt">): Promise<Decision>;
}

// --- Search ---

export interface SearchOptions {
  limit?: number;
  sourceTypes?: string[];
  minScore?: number;
}

function scoreChunk(chunk: MemoryChunk, queryWords: string[]): number {
  const content = chunk.content.toLowerCase();
  let matches = 0;
  for (const word of queryWords) {
    if (content.includes(word)) {
      matches++;
    }
  }
  return queryWords.length > 0 ? matches / queryWords.length : 0;
}

export async function searchMemory(
  db: MemoryDB,
  query: string,
  options: SearchOptions = {}
): Promise<SearchResult[]> {
  const { limit = 10, sourceTypes, minScore = 0.1 } = options;
  const queryWords = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);

  // Get candidate chunks via keyword search
  const chunks = await db.searchChunks(query, limit * 3);

  // Score and group by source
  const sourceScores = new Map<string, { chunks: MemoryChunk[]; score: number }>();

  for (const chunk of chunks) {
    const score = scoreChunk(chunk, queryWords);
    if (score < minScore) continue;

    const existing = sourceScores.get(chunk.sourceId);
    if (existing) {
      existing.chunks.push(chunk);
      existing.score = Math.max(existing.score, score);
    } else {
      sourceScores.set(chunk.sourceId, { chunks: [chunk], score });
    }
  }

  // Build results
  const results: SearchResult[] = [];

  for (const [sourceId, { chunks: sourceChunks, score }] of sourceScores) {
    const source = await db.getSource(sourceId);
    if (!source) continue;
    if (sourceTypes && !sourceTypes.includes(source.type)) continue;

    const bestChunk = sourceChunks[0];

    results.push({
      source,
      chunks: sourceChunks,
      score,
      citation: buildCitation(bestChunk, source),
    });
  }

  // Sort by score descending and limit
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

// --- Context building ---

export interface ContextOptions {
  maxChunks?: number;
  includeMetadata?: boolean;
}

export function buildContext(
  query: string,
  results: SearchResult[],
  options: ContextOptions = {}
): string {
  const { maxChunks = 5, includeMetadata = false } = options;

  const parts: string[] = [];
  parts.push(`Query: ${query}`);
  parts.push("");

  let chunkCount = 0;
  for (const result of results) {
    if (chunkCount >= maxChunks) break;

    parts.push(`Source: ${result.source.title} (${result.source.type})`);

    for (const chunk of result.chunks) {
      if (chunkCount >= maxChunks) break;
      parts.push(`[Chunk ${chunk.index}] ${chunk.content}`);
      chunkCount++;
    }

    if (includeMetadata && result.source.metadata) {
      parts.push(`Metadata: ${JSON.stringify(result.source.metadata)}`);
    }

    parts.push("");
  }

  return parts.join("\n");
}

// --- Citations ---

export function buildCitation(chunk: MemoryChunk, source: Source): AnswerCitation {
  return {
    chunkId: chunk.id,
    sourceId: source.id,
    sourceTitle: source.title,
    sourceType: source.type,
    excerpt: chunk.content.length > 200 ? chunk.content.slice(0, 200) + "..." : chunk.content,
    relevance: 1.0,
  };
}

export async function validateCitations(
  db: MemoryDB,
  citations: AnswerCitation[]
): Promise<AnswerCitation[]> {
  const valid: AnswerCitation[] = [];

  for (const citation of citations) {
    const source = await db.getSource(citation.sourceId);
    if (source) {
      valid.push(citation);
    }
  }

  return valid;
}

// --- Extraction ---

interface ExtractedPerson {
  name: string;
  context: string;
}

const PERSON_PATTERNS = [
  /(?:told|asked|mentioned|called|met with|spoke with|said|wants|promised)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/g,
  /(?:^|\.\s+)([A-Z][a-z]+)\s+(?:said|told|asked|mentioned|wants|needs|promised)/gm,
  /(?:with|from|to|for)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\s+(?:about|regarding|concerning)/g,
];

export function extractPeople(text: string): ExtractedPerson[] {
  const found = new Map<string, string>();

  for (const pattern of PERSON_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      const name = match[1].trim();
      if (name.length > 1 && name.length < 50 && !isCommonWord(name)) {
        const sentence = extractSentence(text, match.index);
        if (!found.has(name)) {
          found.set(name, sentence);
        }
      }
    }
  }

  return Array.from(found.entries()).map(([name, context]) => ({ name, context }));
}

interface ExtractedTask {
  title: string;
  assignee?: string;
  duePhrase?: string;
}

const TASK_PATTERNS = [
  /(?:need to|must|should|have to|going to|will)\s+(.{10,80}?)(?:\.|$)/gi,
  /(?:todo|to-do|task):\s*(.{5,80}?)(?:\.|$)/gi,
  /(?:action item|action):\s*(.{5,80}?)(?:\.|$)/gi,
  /(?:deadline|due|by)\s+(\w+\s+\d{1,2}(?:st|nd|rd|th)?(?:,?\s+\d{4})?)\s*[-:]\s*(.{5,80}?)(?:\.|$)/gi,
];

export function extractTasks(text: string): ExtractedTask[] {
  const tasks: ExtractedTask[] = [];
  const seen = new Set<string>();

  for (const pattern of TASK_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      const title = match[match.length > 2 ? 2 : 1].trim();
      const normalizedTitle = title.toLowerCase();
      if (!seen.has(normalizedTitle) && title.length > 3) {
        seen.add(normalizedTitle);
        const assignee = extractAssignee(text, match.index);
        tasks.push({
          title,
          assignee,
          duePhrase: match.length > 2 ? match[1]?.trim() : undefined,
        });
      }
    }
  }

  return tasks;
}

interface ExtractedDecision {
  title: string;
  content: string;
}

const DECISION_PATTERNS = [
  /(?:decided|decision|agreed)\s+(?:to|that|on)\s+(.{10,120}?)(?:\.|$)/gi,
  /(?:we('re| are) going with|chosen|selected|picked)\s+(.{10,120}?)(?:\.|$)/gi,
  /(?:final decision|conclusion|verdict):\s*(.{10,120}?)(?:\.|$)/gi,
];

export function extractDecisions(text: string): ExtractedDecision[] {
  const decisions: ExtractedDecision[] = [];
  const seen = new Set<string>();

  for (const pattern of DECISION_PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      const content = match[match.length > 2 ? 2 : 1].trim();
      const normalized = content.toLowerCase();
      if (!seen.has(normalized) && content.length > 5) {
        seen.add(normalized);
        const sentence = extractSentence(text, match.index);
        decisions.push({
          title: content.length > 60 ? content.slice(0, 60) + "..." : content,
          content: sentence,
        });
      }
    }
  }

  return decisions;
}

// --- Text Chunking ---

export interface ChunkOptions {
  maxChunkSize?: number;
  overlap?: number;
  splitOn?: "sentence" | "paragraph" | "newline";
}

export function chunkText(text: string, options: ChunkOptions = {}): string[] {
  const { maxChunkSize = 1000, overlap = 100, splitOn = "sentence" } = options;

  if (text.length <= maxChunkSize) {
    return [text];
  }

  let segments: string[];

  switch (splitOn) {
    case "paragraph":
      segments = text.split(/\n\s*\n/);
      break;
    case "newline":
      segments = text.split(/\n/);
      break;
    case "sentence":
    default:
      segments = text.split(/(?<=[.!?])\s+/);
      break;
  }

  const chunks: string[] = [];
  let currentChunk = "";

  for (const segment of segments) {
    const trimmed = segment.trim();
    if (!trimmed) continue;

    if (currentChunk.length + trimmed.length > maxChunkSize && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
      // Include overlap from end of previous chunk
      const overlapText = currentChunk.length > overlap
        ? currentChunk.slice(-overlap)
        : currentChunk;
      currentChunk = overlapText + " " + trimmed;
    } else {
      currentChunk += (currentChunk ? " " : "") + trimmed;
    }
  }

  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}

// --- Summarization ---

export function summarizeText(text: string, maxSentences: number = 3): string {
  const sentences = text
    .replace(/\n/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  if (sentences.length <= maxSentences) {
    return sentences.join(" ");
  }

  // Simple extractive summary: pick first N sentences
  return sentences.slice(0, maxSentences).join(" ");
}

// --- Helpers ---

function extractSentence(text: string, index: number): string {
  const start = text.lastIndexOf(".", index) + 1;
  const end = text.indexOf(".", index);
  const sentenceEnd = end === -1 ? Math.min(index + 200, text.length) : end + 1;
  return text.slice(start, sentenceEnd).trim();
}

function extractAssignee(text: string, index: number): string | undefined {
  const before = text.slice(Math.max(0, index - 100), index);
  const assignMatch = before.match(/(?:for|assign(?:ed)?\s+to|delegate\s+to)\s+([A-Z][a-z]+)/);
  return assignMatch?.[1];
}

function isCommonWord(word: string): boolean {
  const common = new Set([
    "The",
    "This",
    "That",
    "These",
    "Those",
    "What",
    "When",
    "Where",
    "Which",
    "While",
    "After",
    "Before",
    "About",
    "Would",
    "Could",
    "Should",
    "Maybe",
    "Still",
    "Also",
    "Just",
    "Here",
    "There",
    "Today",
    "Tomorrow",
    "Yesterday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
    "January",
    "February",
    "March",
    "April",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]);
  return common.has(word);
}
