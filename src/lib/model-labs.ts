import type { ModelSlug } from "@/lib/gallery-types";

export type LabSlug =
  | "mistral"
  | "anonymous"
  | "xiaomi"
  | "gpt"
  | "anthropic"
  | "google"
  | "meta"
  | "x-ai"
  | "moonshot"
  | "z-ai"
  | "cursor"
  | "cognition"
  | "deepseek"
  | "amazon"
  | "juice";

export interface ModelLab {
  slug: LabSlug;
  label: string;
}

const MODEL_TO_LAB: Record<ModelSlug, ModelLab> = {
  "haiku-5-5": { slug: "anthropic", label: "Anthropic" },
  "sol-6-1": { slug: "gpt", label: "GPT" },
  "sol-6-2": { slug: "gpt", label: "GPT" },
  "mistral-large-4": { slug: "mistral", label: "Mistral AI" },
  "union-alpha": { slug: "anonymous", label: "Anonymous" },
  "mimo-x-flash-preview": { slug: "xiaomi", label: "Xiaomi" },
  "mimo-x-pro-preview": { slug: "xiaomi", label: "Xiaomi" },
  "composer-1.5": { slug: "cursor", label: "Cursor" },
  "composer-2.0": { slug: "cursor", label: "Cursor" },
  "composer-2.5": { slug: "cursor", label: "Cursor" },
  fable: { slug: "anthropic", label: "Anthropic" },
  "fable-5.1": { slug: "anthropic", label: "Anthropic" },
  "fable-5.2": { slug: "anthropic", label: "Anthropic" },
  gemini: { slug: "google", label: "Google" },
  "gemini-3.5-flash": { slug: "google", label: "Google" },
  "gemini-3.7-flash": { slug: "google", label: "Google" },
  "gemini-4-argon": { slug: "google", label: "Google" },
  "gemini-4-carbon": { slug: "google", label: "Google" },
  "gemini-4-neon": { slug: "google", label: "Google" },
  "gemini-helium": { slug: "google", label: "Google" },
  "gemini-3.8-flash": { slug: "google", label: "Google" },
  "glm-5-turbo": { slug: "z-ai", label: "Z.ai" },
  "glm-5.1": { slug: "z-ai", label: "Z.ai" },
  "glm-5.2": { slug: "z-ai", label: "Z.ai" },
  "glm-5.3-flash": { slug: "z-ai", label: "Z.ai" },
  "glm-5.4": { slug: "z-ai", label: "Z.ai" },
  "grok-4.5": { slug: "x-ai", label: "X AI" },
  "grok-4.6": { slug: "x-ai", label: "X AI" },
  "grok-4.7": { slug: "x-ai", label: "X AI" },
  "gpt-5.4": { slug: "gpt", label: "GPT" },
  "gpt-5.5-low": { slug: "gpt", label: "GPT" },
  "gpt-5.5-high": { slug: "gpt", label: "GPT" },
  "gpt-6-astra": { slug: "gpt", label: "GPT" },
  "gpt-6.2-astra": { slug: "gpt", label: "GPT" },
  "gpt-6.3-astra": { slug: "gpt", label: "GPT" },
  sol: { slug: "gpt", label: "GPT" },
  "sol-6": { slug: "gpt", label: "GPT" },
  "luna-6": { slug: "gpt", label: "GPT" },
  luna: { slug: "gpt", label: "GPT" },
  terra: { slug: "gpt", label: "GPT" },
  "kimi-k-2.5": { slug: "moonshot", label: "Moonshot" },
  "kimi-k-2.6": { slug: "moonshot", label: "Moonshot" },
  "kimi-k3-1-pro": { slug: "moonshot", label: "Moonshot" },
  "deepseek-v4-1-flash": { slug: "deepseek", label: "DeepSeek" },
  "kimi-k3": { slug: "moonshot", label: "Moonshot" },
  "muse-spark-1.2": { slug: "meta", label: "Meta" },
  "muse-spark-1.3": { slug: "meta", label: "Meta" },
  "muse-wonder-1.0": { slug: "meta", label: "Meta" },
  "opus-4.6": { slug: "anthropic", label: "Anthropic" },
  "opus-4.7": { slug: "anthropic", label: "Anthropic" },
  "opus-4.8": { slug: "anthropic", label: "Anthropic" },
  "opus-5": { slug: "anthropic", label: "Anthropic" },
  "opus-5.5": { slug: "anthropic", label: "Anthropic" },
  "opus-5.6": { slug: "anthropic", label: "Anthropic" },
  "sonnet-5.5": { slug: "anthropic", label: "Anthropic" },
  "sonnet-5.6": { slug: "anthropic", label: "Anthropic" },
  "sonnet-5": { slug: "anthropic", label: "Anthropic" },
  "swe-2": { slug: "cognition", label: "Cognition" },
  "swe-2-flash": { slug: "cognition", label: "Cognition" },
  "swe-2.1": { slug: "cognition", label: "Cognition" },
  "ergo-1.0": { slug: "amazon", label: "Amazon" },
  "juice-1": { slug: "juice", label: "Juice" },
};

export const LAB_OPTIONS: ModelLab[] = [
  { slug: "mistral", label: "Mistral AI" },
  { slug: "anonymous", label: "Anonymous" },
  { slug: "xiaomi", label: "Xiaomi" },
  { slug: "gpt", label: "GPT" },
  { slug: "anthropic", label: "Anthropic" },
  { slug: "google", label: "Google" },
  { slug: "meta", label: "Meta" },
  { slug: "x-ai", label: "X AI" },
  { slug: "moonshot", label: "Moonshot" },
  { slug: "z-ai", label: "Z.ai" },
  { slug: "cursor", label: "Cursor" },
  { slug: "cognition", label: "Cognition" },
  { slug: "amazon", label: "Amazon" },
  { slug: "juice", label: "Juice" },
];

export function getModelLab(model: ModelSlug): ModelLab {
  return MODEL_TO_LAB[model];
}
