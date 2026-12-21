import type { ReactNode } from "react";

export type GalleryGroupSlug =
  | "with-design-skill"
  | "with-taste-skill"
  | "with-gemini-design-skill"
  | "with-juice"
  | "without-design-skill"
  | "miscellaneous";
export type ModelSlug =
  | "gemini-4-argon"
  | "gemini-4-carbon"
  | "gemini-4-neon"
  | "gemini-helium"
  | "muse-wonder-1.0"
  | "haiku-5-5"
  | "sol-6-1"
  | "sol-6-2"
  | "mistral-large-4"
  | "union-alpha"
  | "mimo-x-flash-preview"
  | "mimo-x-pro-preview"
  | "composer-1.5"
  | "composer-2.0"
  | "composer-2.5"
  | "fable"
  | "fable-5.1"
  | "fable-5.2"
  | "gemini"
  | "gemini-3.5-flash"
  | "gemini-3.7-flash"
  | "gemini-3.8-flash"
  | "glm-5-turbo"
  | "glm-5.1"
  | "glm-5.2"
  | "glm-5.3-flash"
  | "glm-5.4"
  | "grok-4.5"
  | "grok-4.6"
  | "sol-6"
  | "luna-6"
  | "opus-5.5"
  | "opus-5.6"
  | "sonnet-5.5"
  | "sonnet-5.6"
  | "grok-4.7"
  | "gpt-6-astra"
  | "gpt-6.2-astra"
  | "gpt-6.3-astra"
  | "gpt-5.4"
  | "gpt-5.5-low"
  | "gpt-5.5-high"
  | "kimi-k-2.5"
  | "kimi-k-2.6"
  | "kimi-k3-1-pro"
  | "deepseek-v4-1-flash"
  | "kimi-k3"
  | "muse-spark-1.2"
  | "muse-spark-1.3"
  | "opus-4.6"
  | "opus-4.7"
  | "opus-4.8"
  | "opus-5"
  | "sonnet-5"
  | "sol"
  | "luna"
  | "terra"
  | "swe-2"
  | "swe-2-flash"
  | "swe-2.1"
  | "ergo-1.0"
  | "juice-1";
/** `"{group}/{model}"`, for per-entry data such as added dates and run costs. */
export type GalleryEntryKey = `${GalleryGroupSlug}/${ModelSlug}`;
export type IterationId = "1" | "2" | "3" | "4" | "5";
export type SourceAppType = "next" | "vite" | "html";

export interface GalleryIteration {
  id: IterationId;
  title: string;
  sourceSlug: string;
  thumbnailPath: string;
}

export interface GalleryEntry {
  group: GalleryGroupSlug;
  groupLabel: string;
  model: ModelSlug;
  modelLabel: string;
  sourceDir: string;
  sourceAppType: SourceAppType;
  defaultIteration: IterationId;
  summary: string;
  iterations: GalleryIteration[];
  /**
   * Version of the group's skill that produced this run, when it differs from the original.
   * Taste-skill reruns with design-taste-frontend v2.1.4 (Leonxlnx/taste-skill@6010f91a) set `"v2"`, and runs with
   * its 2.6 rewrite (@bada7b70) set `"v2.6"`;
   * absent means the original v1 skill recorded in that run's provenance.
   */
  skillVersion?: "v2" | "v2.6";
}

export interface VariantRenderProps {
  entry: GalleryEntry;
  iteration: IterationId;
  preview: boolean;
}

export interface VariantModule {
  render(props: VariantRenderProps): ReactNode;
}
