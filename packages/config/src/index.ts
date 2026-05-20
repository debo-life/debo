import { z } from "zod";

const EnvSchema = z.object({
  DATABASE_URL: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  GROQ_API_KEY: z.string().optional(),
  OLLAMA_BASE_URL: z.string().optional(),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .optional()
    .default("development"),
});

export interface AppConfig {
  databaseUrl: string;
  openaiApiKey: string | undefined;
  anthropicApiKey: string | undefined;
  groqApiKey: string | undefined;
  ollamaBaseUrl: string;
  isLocal: boolean;
  isDevelopment: boolean;
}

let cachedConfig: AppConfig | null = null;

export function getConfig(): AppConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const env = EnvSchema.parse(process.env);

  const openaiApiKey = env.OPENAI_API_KEY || undefined;
  const anthropicApiKey = env.ANTHROPIC_API_KEY || undefined;
  const groqApiKey = env.GROQ_API_KEY || undefined;

  cachedConfig = {
    databaseUrl: env.DATABASE_URL ?? "file:./debo.db",
    openaiApiKey,
    anthropicApiKey,
    groqApiKey,
    ollamaBaseUrl: env.OLLAMA_BASE_URL ?? "http://localhost:11434",
    isLocal: !openaiApiKey && !anthropicApiKey && !groqApiKey,
    isDevelopment: env.NODE_ENV === "development",
  };

  return cachedConfig;
}

export function resetConfig(): void {
  cachedConfig = null;
}
