import { test, expect } from "@playwright/test";
import { galleryManifest } from "@/lib/gallery-manifest";
import { getModelBrandLogoPath } from "@/lib/model-brand-logo";
import { getModelLab, LAB_OPTIONS } from "@/lib/model-labs";

const HOME_GALLERY_GROUPS = [
  "with-design-skill",
  "without-design-skill",
  "with-taste-skill",
  "with-gemini-design-skill",
  "with-juice",
  "miscellaneous",
] as const;

const LATEST_ROUTE_SMOKE_COUNT = 5;

const forceArchivedModels = [
  { model: "mimo-x-flash-preview", label: "MiMo X Flash" },
  { model: "union-alpha", label: "Union Alpha" },
  { model: "composer-2.5", label: "Composer 2.5" },
  { model: "gemini-3.5-flash", label: "Gemini 3.5 Flash" },
  { model: "luna", label: "GPT-5.6 Luna" },
  { model: "terra", label: "GPT-5.6 Terra" },
  { model: "opus-4.8", label: "Opus 4.8" },
] as const;

const latestRouteSmokeCases = galleryManifest
  .slice(-LATEST_ROUTE_SMOKE_COUNT)
  .map((entry) => ({
    group: entry.group,
    model: entry.model,
    iteration: entry.defaultIteration,
    source: "latest",
  }));

const sampleRouteSmokeCases = [
  { group: "without-design-skill", model: "opus-5.6", iteration: "1" },
  { group: "without-design-skill", model: "opus-5.6", iteration: "2" },
  { group: "without-design-skill", model: "opus-5.6", iteration: "3" },
  { group: "without-design-skill", model: "opus-5.6", iteration: "4" },
  { group: "without-design-skill", model: "opus-5.6", iteration: "5" },
  { group: "with-design-skill", model: "opus-5.6", iteration: "1" },
  { group: "with-design-skill", model: "opus-5.6", iteration: "2" },
  { group: "with-design-skill", model: "opus-5.6", iteration: "3" },
  { group: "with-design-skill", model: "opus-5.6", iteration: "4" },
  { group: "with-design-skill", model: "opus-5.6", iteration: "5" },
  { group: "with-taste-skill", model: "opus-5.6", iteration: "1" },
  { group: "with-taste-skill", model: "opus-5.6", iteration: "2" },
  { group: "with-taste-skill", model: "opus-5.6", iteration: "3" },
  { group: "with-taste-skill", model: "opus-5.6", iteration: "4" },
  { group: "with-taste-skill", model: "opus-5.6", iteration: "5" },
  { group: "without-design-skill", model: "sonnet-5.6", iteration: "1" },
  { group: "without-design-skill", model: "sonnet-5.6", iteration: "2" },
  { group: "without-design-skill", model: "sonnet-5.6", iteration: "3" },
  { group: "without-design-skill", model: "sonnet-5.6", iteration: "4" },
  { group: "without-design-skill", model: "sonnet-5.6", iteration: "5" },
  { group: "with-design-skill", model: "sonnet-5.6", iteration: "1" },
  { group: "with-design-skill", model: "sonnet-5.6", iteration: "2" },
  { group: "with-design-skill", model: "sonnet-5.6", iteration: "3" },
  { group: "with-design-skill", model: "sonnet-5.6", iteration: "4" },
  { group: "with-design-skill", model: "sonnet-5.6", iteration: "5" },
  { group: "with-taste-skill", model: "sonnet-5.6", iteration: "1" },
  { group: "with-taste-skill", model: "sonnet-5.6", iteration: "2" },
  { group: "with-taste-skill", model: "sonnet-5.6", iteration: "3" },
  { group: "with-taste-skill", model: "sonnet-5.6", iteration: "4" },
  { group: "with-taste-skill", model: "sonnet-5.6", iteration: "5" },
  { group: "without-design-skill", model: "gemini-helium", iteration: "1" },
  { group: "without-design-skill", model: "gemini-helium", iteration: "2" },
  { group: "without-design-skill", model: "gemini-helium", iteration: "3" },
  { group: "without-design-skill", model: "gemini-helium", iteration: "4" },
  { group: "without-design-skill", model: "gemini-helium", iteration: "5" },
  { group: "with-design-skill", model: "gemini-helium", iteration: "1" },
  { group: "with-design-skill", model: "gemini-helium", iteration: "2" },
  { group: "with-design-skill", model: "gemini-helium", iteration: "3" },
  { group: "with-design-skill", model: "gemini-helium", iteration: "4" },
  { group: "with-design-skill", model: "gemini-helium", iteration: "5" },
  { group: "with-gemini-design-skill", model: "fable-5.2", iteration: "1" },
  { group: "with-gemini-design-skill", model: "fable-5.2", iteration: "2" },
  { group: "with-gemini-design-skill", model: "fable-5.2", iteration: "3" },
  { group: "with-gemini-design-skill", model: "fable-5.2", iteration: "4" },
  { group: "with-gemini-design-skill", model: "fable-5.2", iteration: "5" },
  { group: "with-gemini-design-skill", model: "opus-5.5", iteration: "1" },
  { group: "with-gemini-design-skill", model: "opus-5.5", iteration: "2" },
  { group: "with-gemini-design-skill", model: "opus-5.5", iteration: "3" },
  { group: "with-gemini-design-skill", model: "opus-5.5", iteration: "4" },
  { group: "with-gemini-design-skill", model: "opus-5.5", iteration: "5" },
  { group: "with-gemini-design-skill", model: "gpt-6.2-astra", iteration: "1" },
  { group: "with-gemini-design-skill", model: "gpt-6.2-astra", iteration: "2" },
  { group: "with-gemini-design-skill", model: "gpt-6.2-astra", iteration: "3" },
  { group: "with-gemini-design-skill", model: "gpt-6.2-astra", iteration: "4" },
  { group: "with-gemini-design-skill", model: "gpt-6.2-astra", iteration: "5" },
  { group: "with-gemini-design-skill", model: "gemini-4-neon", iteration: "1" },
  { group: "with-gemini-design-skill", model: "gemini-4-neon", iteration: "2" },
  { group: "with-gemini-design-skill", model: "gemini-4-neon", iteration: "3" },
  { group: "with-gemini-design-skill", model: "gemini-4-neon", iteration: "4" },
  { group: "with-gemini-design-skill", model: "gemini-4-neon", iteration: "5" },
  { group: "without-design-skill", model: "sol-6-2", iteration: "1" },
  { group: "without-design-skill", model: "sol-6-2", iteration: "2" },
  { group: "without-design-skill", model: "sol-6-2", iteration: "3" },
  { group: "without-design-skill", model: "sol-6-2", iteration: "4" },
  { group: "without-design-skill", model: "sol-6-2", iteration: "5" },
  { group: "with-design-skill", model: "sol-6-2", iteration: "1" },
  { group: "with-design-skill", model: "sol-6-2", iteration: "2" },
  { group: "with-design-skill", model: "sol-6-2", iteration: "3" },
  { group: "with-design-skill", model: "sol-6-2", iteration: "4" },
  { group: "with-design-skill", model: "sol-6-2", iteration: "5" },
  { group: "with-taste-skill", model: "sol-6-2", iteration: "1" },
  { group: "with-taste-skill", model: "sol-6-2", iteration: "2" },
  { group: "with-taste-skill", model: "sol-6-2", iteration: "3" },
  { group: "with-taste-skill", model: "sol-6-2", iteration: "4" },
  { group: "with-taste-skill", model: "sol-6-2", iteration: "5" },
  { group: "without-design-skill", model: "gpt-6.2-astra", iteration: "1" },
  { group: "without-design-skill", model: "gpt-6.2-astra", iteration: "2" },
  { group: "without-design-skill", model: "gpt-6.2-astra", iteration: "3" },
  { group: "without-design-skill", model: "gpt-6.2-astra", iteration: "4" },
  { group: "without-design-skill", model: "gpt-6.2-astra", iteration: "5" },
  { group: "with-design-skill", model: "gpt-6.2-astra", iteration: "1" },
  { group: "with-design-skill", model: "gpt-6.2-astra", iteration: "2" },
  { group: "with-design-skill", model: "gpt-6.2-astra", iteration: "3" },
  { group: "with-design-skill", model: "gpt-6.2-astra", iteration: "4" },
  { group: "with-design-skill", model: "gpt-6.2-astra", iteration: "5" },
  { group: "with-taste-skill", model: "gpt-6.2-astra", iteration: "1" },
  { group: "with-taste-skill", model: "gpt-6.2-astra", iteration: "2" },
  { group: "with-taste-skill", model: "gpt-6.2-astra", iteration: "3" },
  { group: "with-taste-skill", model: "gpt-6.2-astra", iteration: "4" },
  { group: "with-taste-skill", model: "gpt-6.2-astra", iteration: "5" },
  { group: "without-design-skill", model: "gemini-4-carbon", iteration: "1" },
  { group: "without-design-skill", model: "gemini-4-carbon", iteration: "2" },
  { group: "without-design-skill", model: "gemini-4-carbon", iteration: "3" },
  { group: "without-design-skill", model: "gemini-4-carbon", iteration: "4" },
  { group: "without-design-skill", model: "gemini-4-carbon", iteration: "5" },
  { group: "with-design-skill", model: "gemini-4-carbon", iteration: "1" },
  { group: "with-design-skill", model: "gemini-4-carbon", iteration: "2" },
  { group: "with-design-skill", model: "gemini-4-carbon", iteration: "3" },
  { group: "with-design-skill", model: "gemini-4-carbon", iteration: "4" },
  { group: "with-design-skill", model: "gemini-4-carbon", iteration: "5" },
  { group: "without-design-skill", model: "gemini-4-neon", iteration: "1" },
  { group: "without-design-skill", model: "gemini-4-neon", iteration: "2" },
  { group: "without-design-skill", model: "gemini-4-neon", iteration: "3" },
  { group: "without-design-skill", model: "gemini-4-neon", iteration: "4" },
  { group: "without-design-skill", model: "gemini-4-neon", iteration: "5" },
  { group: "with-design-skill", model: "gemini-4-neon", iteration: "1" },
  { group: "with-design-skill", model: "gemini-4-neon", iteration: "2" },
  { group: "with-design-skill", model: "gemini-4-neon", iteration: "3" },
  { group: "with-design-skill", model: "gemini-4-neon", iteration: "4" },
  { group: "with-design-skill", model: "gemini-4-neon", iteration: "5" },
  { group: "without-design-skill", model: "fable-5.2", iteration: "1" },
  { group: "without-design-skill", model: "fable-5.2", iteration: "2" },
  { group: "without-design-skill", model: "fable-5.2", iteration: "3" },
  { group: "without-design-skill", model: "fable-5.2", iteration: "4" },
  { group: "without-design-skill", model: "fable-5.2", iteration: "5" },
  { group: "with-design-skill", model: "fable-5.2", iteration: "1" },
  { group: "with-design-skill", model: "fable-5.2", iteration: "2" },
  { group: "with-design-skill", model: "fable-5.2", iteration: "3" },
  { group: "with-design-skill", model: "fable-5.2", iteration: "4" },
  { group: "with-design-skill", model: "fable-5.2", iteration: "5" },
  { group: "without-design-skill", model: "deepseek-v4-1-flash", iteration: "1" },
  { group: "without-design-skill", model: "deepseek-v4-1-flash", iteration: "2" },
  { group: "without-design-skill", model: "deepseek-v4-1-flash", iteration: "3" },
  { group: "without-design-skill", model: "deepseek-v4-1-flash", iteration: "4" },
  { group: "without-design-skill", model: "deepseek-v4-1-flash", iteration: "5" },
  { group: "with-design-skill", model: "deepseek-v4-1-flash", iteration: "1" },
  { group: "with-design-skill", model: "deepseek-v4-1-flash", iteration: "2" },
  { group: "with-design-skill", model: "deepseek-v4-1-flash", iteration: "3" },
  { group: "with-design-skill", model: "deepseek-v4-1-flash", iteration: "4" },
  { group: "with-design-skill", model: "deepseek-v4-1-flash", iteration: "5" },
  { group: "with-taste-skill", model: "deepseek-v4-1-flash", iteration: "1" },
  { group: "with-taste-skill", model: "deepseek-v4-1-flash", iteration: "2" },
  { group: "with-taste-skill", model: "deepseek-v4-1-flash", iteration: "3" },
  { group: "with-taste-skill", model: "deepseek-v4-1-flash", iteration: "4" },
  { group: "with-taste-skill", model: "deepseek-v4-1-flash", iteration: "5" },

  { group: "without-design-skill", model: "glm-5.4", iteration: "1" },
  { group: "without-design-skill", model: "glm-5.4", iteration: "2" },
  { group: "without-design-skill", model: "glm-5.4", iteration: "3" },
  { group: "without-design-skill", model: "glm-5.4", iteration: "4" },
  { group: "without-design-skill", model: "glm-5.4", iteration: "5" },
  { group: "with-design-skill", model: "glm-5.4", iteration: "1" },
  { group: "with-design-skill", model: "glm-5.4", iteration: "2" },
  { group: "with-design-skill", model: "glm-5.4", iteration: "3" },
  { group: "with-design-skill", model: "glm-5.4", iteration: "4" },
  { group: "with-design-skill", model: "glm-5.4", iteration: "5" },

  { group: "without-design-skill", model: "kimi-k3-1-pro", iteration: "1" },
  { group: "without-design-skill", model: "kimi-k3-1-pro", iteration: "2" },
  { group: "without-design-skill", model: "kimi-k3-1-pro", iteration: "3" },
  { group: "without-design-skill", model: "kimi-k3-1-pro", iteration: "4" },
  { group: "without-design-skill", model: "kimi-k3-1-pro", iteration: "5" },
  { group: "with-design-skill", model: "kimi-k3-1-pro", iteration: "1" },
  { group: "with-design-skill", model: "kimi-k3-1-pro", iteration: "2" },
  { group: "with-design-skill", model: "kimi-k3-1-pro", iteration: "3" },
  { group: "with-design-skill", model: "kimi-k3-1-pro", iteration: "4" },
  { group: "with-design-skill", model: "kimi-k3-1-pro", iteration: "5" },
  { group: "with-taste-skill", model: "kimi-k3-1-pro", iteration: "1" },
  { group: "with-taste-skill", model: "kimi-k3-1-pro", iteration: "2" },
  { group: "with-taste-skill", model: "kimi-k3-1-pro", iteration: "3" },
  { group: "with-taste-skill", model: "kimi-k3-1-pro", iteration: "4" },
  { group: "with-taste-skill", model: "kimi-k3-1-pro", iteration: "5" },

  { group: "without-design-skill", model: "gemini-4-argon", iteration: "1" },
  { group: "without-design-skill", model: "gemini-4-argon", iteration: "2" },
  { group: "without-design-skill", model: "gemini-4-argon", iteration: "3" },
  { group: "without-design-skill", model: "gemini-4-argon", iteration: "4" },
  { group: "without-design-skill", model: "gemini-4-argon", iteration: "5" },
  { group: "with-design-skill", model: "gemini-4-argon", iteration: "1" },
  { group: "with-design-skill", model: "gemini-4-argon", iteration: "2" },
  { group: "with-design-skill", model: "gemini-4-argon", iteration: "3" },
  { group: "with-design-skill", model: "gemini-4-argon", iteration: "4" },
  { group: "with-design-skill", model: "gemini-4-argon", iteration: "5" },
  { group: "with-taste-skill", model: "gemini-4-argon", iteration: "1" },
  { group: "with-taste-skill", model: "gemini-4-argon", iteration: "2" },
  { group: "with-taste-skill", model: "gemini-4-argon", iteration: "3" },
  { group: "with-taste-skill", model: "gemini-4-argon", iteration: "4" },
  { group: "with-taste-skill", model: "gemini-4-argon", iteration: "5" },

  { group: "with-juice", model: "fable-5.2", iteration: "1" },
  { group: "with-juice", model: "fable-5.2", iteration: "2" },
  { group: "with-juice", model: "fable-5.2", iteration: "3" },
  { group: "with-juice", model: "fable-5.2", iteration: "4" },
  { group: "with-juice", model: "fable-5.2", iteration: "5" },
  { group: "with-juice", model: "opus-5.5", iteration: "1" },
  { group: "with-juice", model: "opus-5.5", iteration: "2" },
  { group: "with-juice", model: "opus-5.5", iteration: "3" },
  { group: "with-juice", model: "opus-5.5", iteration: "4" },
  { group: "with-juice", model: "opus-5.5", iteration: "5" },
  { group: "with-juice", model: "gpt-6.2-astra", iteration: "1" },
  { group: "with-juice", model: "gpt-6.2-astra", iteration: "2" },
  { group: "with-juice", model: "gpt-6.2-astra", iteration: "3" },
  { group: "with-juice", model: "gpt-6.2-astra", iteration: "4" },
  { group: "with-juice", model: "gpt-6.2-astra", iteration: "5" },
  { group: "without-design-skill", model: "gpt-6.3-astra", iteration: "1" },
  { group: "without-design-skill", model: "gpt-6.3-astra", iteration: "2" },
  { group: "without-design-skill", model: "gpt-6.3-astra", iteration: "3" },
  { group: "without-design-skill", model: "gpt-6.3-astra", iteration: "4" },
  { group: "without-design-skill", model: "gpt-6.3-astra", iteration: "5" },
  { group: "with-design-skill", model: "gpt-6.3-astra", iteration: "1" },
  { group: "with-design-skill", model: "gpt-6.3-astra", iteration: "2" },
  { group: "with-design-skill", model: "gpt-6.3-astra", iteration: "3" },
  { group: "with-design-skill", model: "gpt-6.3-astra", iteration: "4" },
  { group: "with-design-skill", model: "gpt-6.3-astra", iteration: "5" },
  { group: "without-design-skill", model: "juice-1", iteration: "1" },
  { group: "without-design-skill", model: "juice-1", iteration: "2" },
  { group: "without-design-skill", model: "juice-1", iteration: "3" },
  { group: "without-design-skill", model: "juice-1", iteration: "4" },
  { group: "without-design-skill", model: "juice-1", iteration: "5" },
  { group: "without-design-skill", model: "ergo-1.0", iteration: "1" },
  { group: "without-design-skill", model: "ergo-1.0", iteration: "2" },
  { group: "without-design-skill", model: "ergo-1.0", iteration: "3" },
  { group: "without-design-skill", model: "ergo-1.0", iteration: "4" },
  { group: "without-design-skill", model: "ergo-1.0", iteration: "5" },
  { group: "with-design-skill", model: "ergo-1.0", iteration: "1" },
  { group: "with-design-skill", model: "ergo-1.0", iteration: "2" },
  { group: "with-design-skill", model: "ergo-1.0", iteration: "3" },
  { group: "with-design-skill", model: "ergo-1.0", iteration: "4" },
  { group: "with-design-skill", model: "ergo-1.0", iteration: "5" },
  { group: "without-design-skill", model: "swe-2.1", iteration: "1" },
  { group: "without-design-skill", model: "swe-2.1", iteration: "2" },
  { group: "without-design-skill", model: "swe-2.1", iteration: "3" },
  { group: "without-design-skill", model: "swe-2.1", iteration: "4" },
  { group: "without-design-skill", model: "swe-2.1", iteration: "5" },
  { group: "with-design-skill", model: "swe-2.1", iteration: "1" },
  { group: "with-design-skill", model: "swe-2.1", iteration: "2" },
  { group: "with-design-skill", model: "swe-2.1", iteration: "3" },
  { group: "with-design-skill", model: "swe-2.1", iteration: "4" },
  { group: "with-design-skill", model: "swe-2.1", iteration: "5" },
  { group: "with-taste-skill", model: "swe-2.1", iteration: "1" },
  { group: "with-taste-skill", model: "swe-2.1", iteration: "2" },
  { group: "with-taste-skill", model: "swe-2.1", iteration: "3" },
  { group: "with-taste-skill", model: "swe-2.1", iteration: "4" },
  { group: "with-taste-skill", model: "swe-2.1", iteration: "5" },
  { group: "without-design-skill", model: "swe-2-flash", iteration: "1" },
  { group: "without-design-skill", model: "swe-2-flash", iteration: "2" },
  { group: "without-design-skill", model: "swe-2-flash", iteration: "3" },
  { group: "without-design-skill", model: "swe-2-flash", iteration: "4" },
  { group: "without-design-skill", model: "swe-2-flash", iteration: "5" },
  { group: "with-taste-skill", model: "swe-2-flash", iteration: "1" },
  { group: "with-taste-skill", model: "swe-2-flash", iteration: "2" },
  { group: "with-taste-skill", model: "swe-2-flash", iteration: "3" },
  { group: "with-taste-skill", model: "swe-2-flash", iteration: "4" },
  { group: "with-taste-skill", model: "swe-2-flash", iteration: "5" },
  { group: "with-design-skill", model: "swe-2-flash", iteration: "1" },
  { group: "with-design-skill", model: "swe-2-flash", iteration: "2" },
  { group: "with-design-skill", model: "swe-2-flash", iteration: "3" },
  { group: "with-design-skill", model: "swe-2-flash", iteration: "4" },
  { group: "with-design-skill", model: "swe-2-flash", iteration: "5" },
  { group: "without-design-skill", model: "muse-wonder-1.0", iteration: "1" },
  { group: "without-design-skill", model: "muse-wonder-1.0", iteration: "2" },
  { group: "without-design-skill", model: "muse-wonder-1.0", iteration: "3" },
  { group: "without-design-skill", model: "muse-wonder-1.0", iteration: "4" },
  { group: "without-design-skill", model: "muse-wonder-1.0", iteration: "5" },
  { group: "with-taste-skill", model: "muse-wonder-1.0", iteration: "1" },
  { group: "with-taste-skill", model: "muse-wonder-1.0", iteration: "2" },
  { group: "with-taste-skill", model: "muse-wonder-1.0", iteration: "3" },
  { group: "with-taste-skill", model: "muse-wonder-1.0", iteration: "4" },
  { group: "with-taste-skill", model: "muse-wonder-1.0", iteration: "5" },
  { group: "with-design-skill", model: "muse-wonder-1.0", iteration: "1" },
  { group: "with-design-skill", model: "muse-wonder-1.0", iteration: "2" },
  { group: "with-design-skill", model: "muse-wonder-1.0", iteration: "3" },
  { group: "with-design-skill", model: "muse-wonder-1.0", iteration: "4" },
  { group: "with-design-skill", model: "muse-wonder-1.0", iteration: "5" },
  { group: "without-design-skill", model: "haiku-5-5", iteration: "1" },
  { group: "without-design-skill", model: "haiku-5-5", iteration: "2" },
  { group: "without-design-skill", model: "haiku-5-5", iteration: "3" },
  { group: "without-design-skill", model: "haiku-5-5", iteration: "4" },
  { group: "without-design-skill", model: "haiku-5-5", iteration: "5" },
  { group: "with-taste-skill", model: "haiku-5-5", iteration: "1" },
  { group: "with-taste-skill", model: "haiku-5-5", iteration: "2" },
  { group: "with-taste-skill", model: "haiku-5-5", iteration: "3" },
  { group: "with-taste-skill", model: "haiku-5-5", iteration: "4" },
  { group: "with-taste-skill", model: "haiku-5-5", iteration: "5" },
  { group: "with-design-skill", model: "haiku-5-5", iteration: "1" },
  { group: "with-design-skill", model: "haiku-5-5", iteration: "2" },
  { group: "with-design-skill", model: "haiku-5-5", iteration: "3" },
  { group: "with-design-skill", model: "haiku-5-5", iteration: "4" },
  { group: "with-design-skill", model: "haiku-5-5", iteration: "5" },
  { group: "without-design-skill", model: "sol-6-1", iteration: "1" },
  { group: "without-design-skill", model: "sol-6-1", iteration: "2" },
  { group: "without-design-skill", model: "sol-6-1", iteration: "3" },
  { group: "without-design-skill", model: "sol-6-1", iteration: "4" },
  { group: "without-design-skill", model: "sol-6-1", iteration: "5" },
  { group: "with-taste-skill", model: "sol-6-1", iteration: "1" },
  { group: "with-taste-skill", model: "sol-6-1", iteration: "2" },
  { group: "with-taste-skill", model: "sol-6-1", iteration: "3" },
  { group: "with-taste-skill", model: "sol-6-1", iteration: "4" },
  { group: "with-taste-skill", model: "sol-6-1", iteration: "5" },
  { group: "with-design-skill", model: "sol-6-1", iteration: "1" },
  { group: "with-design-skill", model: "sol-6-1", iteration: "2" },
  { group: "with-design-skill", model: "sol-6-1", iteration: "3" },
  { group: "with-design-skill", model: "sol-6-1", iteration: "4" },
  { group: "with-design-skill", model: "sol-6-1", iteration: "5" },
  { group: "without-design-skill", model: "mistral-large-4", iteration: "1" },
  { group: "without-design-skill", model: "mistral-large-4", iteration: "2" },
  { group: "without-design-skill", model: "mistral-large-4", iteration: "3" },
  { group: "without-design-skill", model: "mistral-large-4", iteration: "4" },
  { group: "without-design-skill", model: "mistral-large-4", iteration: "5" },
  { group: "with-taste-skill", model: "mistral-large-4", iteration: "1" },
  { group: "with-taste-skill", model: "mistral-large-4", iteration: "2" },
  { group: "with-taste-skill", model: "mistral-large-4", iteration: "3" },
  { group: "with-taste-skill", model: "mistral-large-4", iteration: "4" },
  { group: "with-taste-skill", model: "mistral-large-4", iteration: "5" },
  { group: "with-design-skill", model: "mistral-large-4", iteration: "1" },
  { group: "with-design-skill", model: "mistral-large-4", iteration: "2" },
  { group: "with-design-skill", model: "mistral-large-4", iteration: "3" },
  { group: "with-design-skill", model: "mistral-large-4", iteration: "4" },
  { group: "with-design-skill", model: "mistral-large-4", iteration: "5" },
  { group: "with-design-skill", model: "sonnet-5.5", iteration: "1" },
  { group: "with-design-skill", model: "sonnet-5.5", iteration: "2" },
  { group: "with-design-skill", model: "sonnet-5.5", iteration: "3" },
  { group: "with-design-skill", model: "sonnet-5.5", iteration: "4" },
  { group: "with-design-skill", model: "sonnet-5.5", iteration: "5" },
  { group: "with-taste-skill", model: "sonnet-5.5", iteration: "1" },
  { group: "with-taste-skill", model: "sonnet-5.5", iteration: "2" },
  { group: "with-taste-skill", model: "sonnet-5.5", iteration: "3" },
  { group: "with-taste-skill", model: "sonnet-5.5", iteration: "4" },
  { group: "with-taste-skill", model: "sonnet-5.5", iteration: "5" },
  { group: "without-design-skill", model: "sonnet-5.5", iteration: "1" },
  { group: "without-design-skill", model: "sonnet-5.5", iteration: "2" },
  { group: "without-design-skill", model: "sonnet-5.5", iteration: "3" },
  { group: "without-design-skill", model: "sonnet-5.5", iteration: "4" },
  { group: "without-design-skill", model: "sonnet-5.5", iteration: "5" },
  { group: "with-design-skill", model: "luna-6", iteration: "1" },
  { group: "with-design-skill", model: "luna-6", iteration: "2" },
  { group: "with-design-skill", model: "luna-6", iteration: "3" },
  { group: "with-design-skill", model: "luna-6", iteration: "4" },
  { group: "with-design-skill", model: "luna-6", iteration: "5" },
  { group: "without-design-skill", model: "luna-6", iteration: "1" },
  { group: "without-design-skill", model: "luna-6", iteration: "2" },
  { group: "without-design-skill", model: "luna-6", iteration: "3" },
  { group: "without-design-skill", model: "luna-6", iteration: "4" },
  { group: "without-design-skill", model: "luna-6", iteration: "5" },
  { group: "with-design-skill", model: "sol-6", iteration: "1" },
  { group: "with-design-skill", model: "sol-6", iteration: "2" },
  { group: "with-design-skill", model: "sol-6", iteration: "3" },
  { group: "with-design-skill", model: "sol-6", iteration: "4" },
  { group: "with-design-skill", model: "sol-6", iteration: "5" },
  { group: "with-taste-skill", model: "sol-6", iteration: "1" },
  { group: "with-taste-skill", model: "sol-6", iteration: "2" },
  { group: "with-taste-skill", model: "sol-6", iteration: "3" },
  { group: "with-taste-skill", model: "sol-6", iteration: "4" },
  { group: "with-taste-skill", model: "sol-6", iteration: "5" },
  { group: "without-design-skill", model: "sol-6", iteration: "1" },
  { group: "without-design-skill", model: "sol-6", iteration: "2" },
  { group: "without-design-skill", model: "sol-6", iteration: "3" },
  { group: "without-design-skill", model: "sol-6", iteration: "4" },
  { group: "without-design-skill", model: "sol-6", iteration: "5" },
  { group: "with-design-skill", model: "opus-5.5", iteration: "1" },
  { group: "with-design-skill", model: "opus-5.5", iteration: "2" },
  { group: "with-design-skill", model: "opus-5.5", iteration: "3" },
  { group: "with-design-skill", model: "opus-5.5", iteration: "4" },
  { group: "with-design-skill", model: "opus-5.5", iteration: "5" },
  { group: "with-taste-skill", model: "opus-5.5", iteration: "1" },
  { group: "with-taste-skill", model: "opus-5.5", iteration: "2" },
  { group: "with-taste-skill", model: "opus-5.5", iteration: "3" },
  { group: "with-taste-skill", model: "opus-5.5", iteration: "4" },
  { group: "with-taste-skill", model: "opus-5.5", iteration: "5" },
  { group: "without-design-skill", model: "opus-5.5", iteration: "1" },
  { group: "without-design-skill", model: "opus-5.5", iteration: "2" },
  { group: "without-design-skill", model: "opus-5.5", iteration: "3" },
  { group: "without-design-skill", model: "opus-5.5", iteration: "4" },
  { group: "without-design-skill", model: "opus-5.5", iteration: "5" },
  { group: "without-design-skill", model: "grok-4.7", iteration: "1" },
  { group: "without-design-skill", model: "grok-4.7", iteration: "2" },
  { group: "without-design-skill", model: "grok-4.7", iteration: "3" },
  { group: "without-design-skill", model: "grok-4.7", iteration: "4" },
  { group: "without-design-skill", model: "grok-4.7", iteration: "5" },
  { group: "with-taste-skill", model: "grok-4.7", iteration: "1" },
  { group: "with-taste-skill", model: "grok-4.7", iteration: "2" },
  { group: "with-taste-skill", model: "grok-4.7", iteration: "3" },
  { group: "with-taste-skill", model: "grok-4.7", iteration: "4" },
  { group: "with-taste-skill", model: "grok-4.7", iteration: "5" },
  { group: "with-design-skill", model: "grok-4.7", iteration: "1" },
  { group: "with-design-skill", model: "grok-4.7", iteration: "2" },
  { group: "with-design-skill", model: "grok-4.7", iteration: "3" },
  { group: "with-design-skill", model: "grok-4.7", iteration: "4" },
  { group: "with-design-skill", model: "grok-4.7", iteration: "5" },
  { group: "with-taste-skill", model: "mimo-x-flash-preview", iteration: "1" },
  { group: "with-taste-skill", model: "mimo-x-flash-preview", iteration: "2" },
  { group: "with-taste-skill", model: "mimo-x-flash-preview", iteration: "3" },
  { group: "with-taste-skill", model: "mimo-x-flash-preview", iteration: "4" },
  { group: "with-taste-skill", model: "mimo-x-flash-preview", iteration: "5" },
  { group: "with-design-skill", model: "mimo-x-flash-preview", iteration: "1" },
  { group: "with-design-skill", model: "mimo-x-flash-preview", iteration: "2" },
  { group: "with-design-skill", model: "mimo-x-flash-preview", iteration: "3" },
  { group: "with-design-skill", model: "mimo-x-flash-preview", iteration: "4" },
  { group: "with-design-skill", model: "mimo-x-flash-preview", iteration: "5" },
  { group: "without-design-skill", model: "mimo-x-flash-preview", iteration: "1" },
  { group: "without-design-skill", model: "mimo-x-flash-preview", iteration: "2" },
  { group: "without-design-skill", model: "mimo-x-flash-preview", iteration: "3" },
  { group: "without-design-skill", model: "mimo-x-flash-preview", iteration: "4" },
  { group: "without-design-skill", model: "mimo-x-flash-preview", iteration: "5" },
  { group: "with-taste-skill", model: "mimo-x-pro-preview", iteration: "1" },
  { group: "with-taste-skill", model: "mimo-x-pro-preview", iteration: "2" },
  { group: "with-taste-skill", model: "mimo-x-pro-preview", iteration: "3" },
  { group: "with-taste-skill", model: "mimo-x-pro-preview", iteration: "4" },
  { group: "with-taste-skill", model: "mimo-x-pro-preview", iteration: "5" },
  { group: "with-design-skill", model: "mimo-x-pro-preview", iteration: "1" },
  { group: "with-design-skill", model: "mimo-x-pro-preview", iteration: "2" },
  { group: "with-design-skill", model: "mimo-x-pro-preview", iteration: "3" },
  { group: "with-design-skill", model: "mimo-x-pro-preview", iteration: "4" },
  { group: "with-design-skill", model: "mimo-x-pro-preview", iteration: "5" },
  { group: "without-design-skill", model: "mimo-x-pro-preview", iteration: "1" },
  { group: "without-design-skill", model: "mimo-x-pro-preview", iteration: "2" },
  { group: "without-design-skill", model: "mimo-x-pro-preview", iteration: "3" },
  { group: "without-design-skill", model: "mimo-x-pro-preview", iteration: "4" },
  { group: "without-design-skill", model: "mimo-x-pro-preview", iteration: "5" },
  { group: "with-design-skill", model: "gpt-6-astra", iteration: "1" },
  { group: "with-design-skill", model: "gpt-6-astra", iteration: "2" },
  { group: "with-design-skill", model: "gpt-6-astra", iteration: "3" },
  { group: "with-design-skill", model: "gpt-6-astra", iteration: "4" },
  { group: "with-design-skill", model: "gpt-6-astra", iteration: "5" },
  { group: "with-taste-skill", model: "gpt-6-astra", iteration: "1" },
  { group: "with-taste-skill", model: "gpt-6-astra", iteration: "2" },
  { group: "with-taste-skill", model: "gpt-6-astra", iteration: "3" },
  { group: "with-taste-skill", model: "gpt-6-astra", iteration: "4" },
  { group: "with-taste-skill", model: "gpt-6-astra", iteration: "5" },
  { group: "without-design-skill", model: "gpt-6-astra", iteration: "1" },
  { group: "without-design-skill", model: "gpt-6-astra", iteration: "2" },
  { group: "without-design-skill", model: "gpt-6-astra", iteration: "3" },
  { group: "without-design-skill", model: "gpt-6-astra", iteration: "4" },
  { group: "without-design-skill", model: "gpt-6-astra", iteration: "5" },
  { group: "with-design-skill", model: "composer-2.5", iteration: "5" },
  { group: "with-design-skill", model: "grok-4.5", iteration: "3" },
  { group: "with-design-skill", model: "grok-4.6", iteration: "3" },
  { group: "with-taste-skill", model: "grok-4.6", iteration: "3" },
  { group: "without-design-skill", model: "grok-4.6", iteration: "3" },
  { group: "with-design-skill", model: "kimi-k3", iteration: "3" },
  { group: "with-taste-skill", model: "kimi-k3", iteration: "3" },
  { group: "without-design-skill", model: "kimi-k3", iteration: "3" },
  { group: "with-design-skill", model: "gpt-5.5-high", iteration: "3" },
  { group: "with-taste-skill", model: "fable", iteration: "4" },
  { group: "with-design-skill", model: "fable-5.1", iteration: "1" },
  { group: "with-taste-skill", model: "fable-5.1", iteration: "3" },
  { group: "without-design-skill", model: "fable-5.1", iteration: "5" },
  { group: "miscellaneous", model: "gpt-5.4", iteration: "5" },
  { group: "with-design-skill", model: "sol", iteration: "1" },
  { group: "with-taste-skill", model: "sol", iteration: "3" },
  { group: "without-design-skill", model: "sol", iteration: "5" },
  { group: "with-design-skill", model: "luna", iteration: "1" },
  { group: "with-taste-skill", model: "luna", iteration: "3" },
  { group: "without-design-skill", model: "luna", iteration: "5" },
  { group: "with-design-skill", model: "terra", iteration: "1" },
  { group: "with-taste-skill", model: "terra", iteration: "3" },
  { group: "without-design-skill", model: "terra", iteration: "5" },
  { group: "with-design-skill", model: "opus-5", iteration: "1" },
  { group: "with-taste-skill", model: "opus-5", iteration: "3" },
  { group: "without-design-skill", model: "opus-5", iteration: "5" },
  { group: "with-design-skill", model: "muse-spark-1.2", iteration: "1" },
  { group: "with-taste-skill", model: "muse-spark-1.2", iteration: "3" },
  { group: "without-design-skill", model: "muse-spark-1.2", iteration: "5" },
  { group: "with-design-skill", model: "gemini-3.7-flash", iteration: "1" },
  { group: "with-taste-skill", model: "gemini-3.7-flash", iteration: "3" },
  { group: "without-design-skill", model: "gemini-3.7-flash", iteration: "5" },
  { group: "with-design-skill", model: "glm-5.3-flash", iteration: "1" },
  { group: "with-taste-skill", model: "glm-5.3-flash", iteration: "3" },
  { group: "without-design-skill", model: "glm-5.3-flash", iteration: "5" },
  { group: "with-design-skill", model: "gemini-3.8-flash", iteration: "1" },
  { group: "with-taste-skill", model: "gemini-3.8-flash", iteration: "3" },
  { group: "without-design-skill", model: "gemini-3.8-flash", iteration: "5" },
  { group: "with-design-skill", model: "muse-spark-1.3", iteration: "1" },
  { group: "with-taste-skill", model: "muse-spark-1.3", iteration: "3" },
  { group: "without-design-skill", model: "muse-spark-1.3", iteration: "5" },
  { group: "with-design-skill", model: "swe-2", iteration: "1" },
  { group: "with-taste-skill", model: "swe-2", iteration: "3" },
  { group: "without-design-skill", model: "swe-2", iteration: "5" },
] as const;

const routeSmokeCases = [
  { group: "without-design-skill", model: "union-alpha", iteration: "1", source: "union-alpha" } as const,
  { group: "without-design-skill", model: "union-alpha", iteration: "2", source: "union-alpha" } as const,
  { group: "without-design-skill", model: "union-alpha", iteration: "3", source: "union-alpha" } as const,
  { group: "without-design-skill", model: "union-alpha", iteration: "4", source: "union-alpha" } as const,
  { group: "without-design-skill", model: "union-alpha", iteration: "5", source: "union-alpha" } as const,

  { group: "with-taste-skill", model: "union-alpha", iteration: "1", source: "union-alpha" } as const,
  { group: "with-taste-skill", model: "union-alpha", iteration: "2", source: "union-alpha" } as const,
  { group: "with-taste-skill", model: "union-alpha", iteration: "3", source: "union-alpha" } as const,
  { group: "with-taste-skill", model: "union-alpha", iteration: "4", source: "union-alpha" } as const,
  { group: "with-taste-skill", model: "union-alpha", iteration: "5", source: "union-alpha" } as const,

  { group: "with-design-skill", model: "union-alpha", iteration: "1", source: "union-alpha" } as const,
  { group: "with-design-skill", model: "union-alpha", iteration: "2", source: "union-alpha" } as const,
  { group: "with-design-skill", model: "union-alpha", iteration: "3", source: "union-alpha" } as const,
  { group: "with-design-skill", model: "union-alpha", iteration: "4", source: "union-alpha" } as const,
  { group: "with-design-skill", model: "union-alpha", iteration: "5", source: "union-alpha" } as const,

  ...latestRouteSmokeCases,
  ...sampleRouteSmokeCases.map((route) => ({ ...route, source: "sample" })),
];

test("GLM 5.3 Flash uses the revealed Z.ai identity", () => {
  const entries = galleryManifest.filter((entry) => entry.model === "glm-5.3-flash");

  expect(entries).toHaveLength(3);
  expect(entries.every((entry) => entry.modelLabel === "GLM 5.3 Flash")).toBe(true);
  expect(getModelLab("glm-5.3-flash")).toEqual({ slug: "z-ai", label: "Z.ai" });
  expect(getModelBrandLogoPath("glm-5.3-flash")).toBe("/glm.webp");
});

test("Grok 4.7 is visible in each group and supersedes Grok 4.6", async ({ page }) => {
  await page.goto("/");
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"]) {
    await expect(page.locator(`a[href="/${group}/grok-4.7/1"]`).first()).toBeVisible();
    await expect(page.locator(`a[href="/${group}/grok-4.6/1"]`)).toHaveCount(0);
  }
  expect(getModelLab("grok-4.7")).toEqual({ slug: "x-ai", label: "X AI" });
  expect(getModelBrandLogoPath("grok-4.7")).toBe("/xai-light.svg");
});

test("Union Alpha has fifteen generations and anonymous branding", () => {
  const entries = galleryManifest.filter((entry) => entry.model === "union-alpha");
  expect(entries).toHaveLength(3);
  expect(entries.flatMap((entry) => entry.iterations)).toHaveLength(15);
  expect(entries.every((entry) => entry.modelLabel === "Union Alpha")).toBe(true);
  expect(LAB_OPTIONS.map((lab) => lab.label)).toContain("Anonymous");
  expect(getModelLab("union-alpha")).toEqual({ slug: "anonymous", label: "Anonymous" });
  expect(getModelBrandLogoPath("union-alpha")).toBe("/anonymous-light.svg");
});

test("legacy Ox Alpha routes redirect to GLM 5.3 Flash", async ({ page }) => {
  await page.goto("/with-design-skill/ox-alpha/1");
  await expect(page).toHaveURL("/with-design-skill/glm-5.3-flash/1");
  await expect(page.getByRole("main").first()).toBeVisible();

  await page.goto("/preview/with-taste-skill/ox-alpha/3");
  await expect(page).toHaveURL("/preview/with-taste-skill/glm-5.3-flash/3");
});

test("home page archives Opus 4.7 cards", async ({ page }) => {
  await page.goto("/");
  const opus47Cards = page.getByTestId("gallery-card").filter({ hasText: "Opus 4.7" });
  await expect(opus47Cards).toHaveCount(0);

  while ((await page.getByRole("button", { name: "Show Archived" }).count()) > 0) {
    await page.getByRole("button", { name: "Show Archived" }).first().click();
  }

  const archivedOpus47Count = galleryManifest.filter((e) => e.model === "opus-4.7").length;
  await expect(opus47Cards).toHaveCount(archivedOpus47Count);
  await expect(opus47Cards.first().getByLabel("Archiving soon")).toHaveCount(0);
});

test("home page hides superseded-generation cards until Show Archived", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Which AI Made This?" })).toBeVisible();
  const initialCardCount = await page.getByTestId("gallery-card").count();
  expect(initialCardCount).toBeGreaterThan(0);
  await expect(page.getByTestId("gallery-card").filter({ hasText: "Sonnet 5" })).toHaveCount(
    galleryManifest.filter((e) => HOME_GALLERY_GROUPS.includes(e.group) && e.model === "sonnet-5").length,
  );
  await expect(page.getByTestId("gallery-card").filter({ hasText: "GPT 5.5 low" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Opus 5", exact: true })).toHaveCount(0);
  // Opus 5.6 (With Taste Skill as "v2.6") archives 5.5 in three sections; 5.5 stays With Gemini Design Skill and With Juice.
  await expect(page.getByRole("heading", { name: /^Opus 5\.6( v2\.6)?$/ })).toHaveCount(3);
  await expect(page.getByRole("heading", { name: /^Opus 5\.5( v2)?$/ })).toHaveCount(2);
  for (const { label } of forceArchivedModels) {
    await expect(page.getByTestId("gallery-card").filter({ hasText: label })).toHaveCount(0);
  }
  await expect(page.getByTestId("gallery-card").filter({ hasText: "Opus 4.7" })).toHaveCount(0);

  while ((await page.getByRole("button", { name: "Show Archived" }).count()) > 0) {
    await page.getByRole("button", { name: "Show Archived" }).first().click();
  }

  await expect.poll(() => page.getByTestId("gallery-card").count()).toBeGreaterThan(initialCardCount);
  await expect(page.getByTestId("gallery-card").filter({ hasText: "GPT 5.5 low" })).toHaveCount(
    galleryManifest.filter((e) => HOME_GALLERY_GROUPS.includes(e.group) && e.model === "gpt-5.5-low").length,
  );
  for (const { model, label } of forceArchivedModels) {
    await expect(page.getByTestId("gallery-card").filter({ hasText: label })).toHaveCount(
      galleryManifest.filter((entry) => HOME_GALLERY_GROUPS.includes(entry.group) && entry.model === model).length,
    );
  }
  await expect(page.locator('a[title="Compare"]')).toHaveCount(await page.getByTestId("gallery-card").count());
});

test("home search surfaces archived rows and syncs the URL", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("gallery-card").filter({ hasText: "GPT 5.5 low" })).toHaveCount(0);

  const search = page.getByRole("searchbox", { name: "Search models" });
  await search.fill("5.5");

  const lowCards = page.getByTestId("gallery-card").filter({ hasText: "GPT 5.5 low" });
  await expect(lowCards).toHaveCount(2);
  await expect(lowCards.first()).toContainText("Archived");
  await expect(page.getByRole("heading", { name: "Opus 5", exact: true })).toHaveCount(0);
  // One card per section, With Gemini Design Skill and With Juice included; the With Taste Skill card carries "v2".
  await expect(page.getByRole("heading", { name: /^Opus 5\.5( v2)?$/ })).toHaveCount(5);
  await expect(page.getByRole("button", { name: "Show Archived" })).toHaveCount(0);
  await expect(page).toHaveURL(/\?q=5\.5$/);

  await search.fill("no such model");
  await expect(page.getByTestId("gallery-card")).toHaveCount(0);
  await expect(page.getByText("No models match")).toBeVisible();

  await page.getByRole("button", { name: "Clear search" }).last().click();
  // Opus 5.6 (With Taste Skill as "v2.6") archives 5.5 in three sections; 5.5 stays With Gemini Design Skill and With Juice.
  await expect(page.getByRole("heading", { name: /^Opus 5\.6( v2\.6)?$/ })).toHaveCount(3);
  await expect(page.getByRole("heading", { name: /^Opus 5\.5( v2)?$/ })).toHaveCount(2);
  await expect(page).toHaveURL(/\/$/);
});

test("home search understands hidden aliases", async ({ page }) => {
  const cards = page.getByTestId("gallery-card");
  const search = page.getByRole("searchbox", { name: "Search models" });
  await page.goto("/");

  await search.fill("openai");
  await expect(cards.filter({ hasText: "GPT" })).not.toHaveCount(0);
  await expect(cards.filter({ hasText: "Opus" })).toHaveCount(0);

  await search.fill("claude");
  await expect(cards.filter({ hasText: "Opus 5" })).not.toHaveCount(0);
  await expect(cards.filter({ hasText: "Gemini" })).toHaveCount(0);

  await search.fill("uncodexify");
  await expect(cards).not.toHaveCount(0);
  const sectionHeadings = await page
    .locator('main section:has([data-testid="gallery-card"]) h2')
    .allInnerTexts();
  expect(sectionHeadings).toEqual(["With Uncodexify skill"]);
});

test("home search opens from a ?q= link and the slash key focuses it", async ({ page }) => {
  await page.goto("/?q=astra");
  const search = page.getByRole("searchbox", { name: "Search models" });
  await expect(search).toHaveValue("astra");
  await expect(page.getByTestId("gallery-card").filter({ hasText: "GPT-6 Astra" })).not.toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Opus 5", exact: true })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Opus 5.5", exact: true })).toHaveCount(0);

  await page.getByRole("heading", { level: 1 }).click();
  await page.keyboard.press("/");
  await expect(search).toBeFocused();
});

test("home page sorts newer same-family models first", async ({ page }) => {
  await page.goto("/");
  while ((await page.getByRole("button", { name: "Show Archived" }).count()) > 0) {
    await page.getByRole("button", { name: "Show Archived" }).first().click();
  }

  const withDesignSection = page.locator("section").filter({ has: page.getByRole("heading", { name: "With Design Skill" }) });
  const cardLabels = await withDesignSection.getByTestId("gallery-card").locator("h3 span").allInnerTexts();

  expect(cardLabels.indexOf("Fable 5")).toBeLessThan(cardLabels.indexOf("Opus 4.8"));
});

test("rankings page lists eight models with previews", async ({ page }) => {
  await page.goto("/rankings");
  await expect(page.getByRole("heading", { name: "Model rankings" })).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(8);
  await expect(page.locator("main ol h2")).toHaveText([
    "Fable 5.1",
    "Opus 5",
    "Kimi K3",
    "GLM 5.3 Flash",
    "Gemini 3.8 Flash",
    "Grok 4.6",
    "GPT-5.6 Sol",
    "Sonnet 5",
  ]);
});

test("gallery shell background stays consistent after client navigation into a variant", async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("gallery-color-scheme", "dark");
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
    .toBe(true);

  const initialShellStyles = await page.evaluate(() => ({
    htmlBackgroundColor: window.getComputedStyle(document.documentElement).backgroundColor,
    bodyBackgroundColor: window.getComputedStyle(document.body).backgroundColor,
    isDark: document.documentElement.classList.contains("dark"),
  }));

  expect(initialShellStyles.isDark).toBe(true);

  await page.locator("a[href='/without-design-skill/fable-5.2/1']").first().click();
  await expect(page).toHaveURL("/without-design-skill/fable-5.2/1");
  await page.getByRole("link", { name: /Back to Which AI Made This/ }).click();
  await expect(page).toHaveURL("/");

  const shellStylesAfterReturn = await page.evaluate(() => ({
    htmlBackgroundColor: window.getComputedStyle(document.documentElement).backgroundColor,
    bodyBackgroundColor: window.getComputedStyle(document.body).backgroundColor,
    isDark: document.documentElement.classList.contains("dark"),
  }));

  expect(shellStylesAfterReturn).toEqual(initialShellStyles);
});

test("gallery switcher text colors stay isolated from generated variant CSS", async ({ page }) => {
  await page.goto("/with-design-skill/gpt-5.5-high/1");

  const homeLink = page.getByRole("link", { name: /Back to Which AI Made This/ });
  const activeIteration = page.getByRole("link", { name: "Open iteration 1" });
  const inactiveIteration = page.getByRole("link", { name: "Open iteration 2" });

  await expect(homeLink).toBeVisible();
  await expect(activeIteration).toBeVisible();
  await expect(inactiveIteration).toBeVisible();

  const switcherColors = await page.evaluate(() => {
    const home = document.querySelector<HTMLAnchorElement>('nav[aria-label$="gallery navigation"] a[href="/"]');
    const active = document.querySelector<HTMLAnchorElement>(
      'nav[aria-label$="gallery navigation"] a[aria-current="page"]',
    );
    const inactive = document.querySelector<HTMLAnchorElement>(
      'nav[aria-label$="gallery navigation"] a[aria-label="Open iteration 2"]',
    );

    if (!home || !active || !inactive) {
      throw new Error("Missing gallery switcher controls");
    }

    return {
      active: window.getComputedStyle(active).color,
      inactive: window.getComputedStyle(inactive).color,
      home: window.getComputedStyle(home).color,
    };
  });

  expect(switcherColors).toEqual({
    active: "rgb(250, 250, 250)",
    inactive: "rgb(82, 82, 82)",
    home: "rgb(82, 82, 82)",
  });

  const cssVariables = await page.evaluate(() => {
    const generation = document.querySelector<HTMLElement>("[data-gallery-generation]");
    if (!generation) {
      throw new Error("Missing generation scope");
    }

    return {
      rootBackground: window
        .getComputedStyle(document.documentElement)
        .getPropertyValue("--background")
        .trim(),
      generationBackground: window
        .getComputedStyle(generation)
        .getPropertyValue("--background")
        .trim(),
    };
  });

  expect(cssVariables.rootBackground).toBe("");
  expect(["#fff", "#ffffff"]).toContain(cssVariables.generationBackground);
});

test("gallery switcher can dock on the left and remembers the side", async ({ page }) => {
  await page.goto("/with-design-skill/gpt-5.5-high/1");

  const switcher = page.getByRole("navigation", { name: /gallery navigation/ });
  await expect(switcher).toBeVisible();
  await expect(switcher).toHaveAttribute("data-side", "right");

  const viewportWidth = page.viewportSize()?.width ?? 0;
  const rightBox = await switcher.boundingBox();
  expect(rightBox).not.toBeNull();
  expect(rightBox!.x).toBeGreaterThan(viewportWidth / 2);

  await page.getByRole("button", { name: "Dock sidebar on the left" }).click();
  await expect(switcher).toHaveAttribute("data-side", "left");

  const leftBox = await switcher.boundingBox();
  expect(leftBox).not.toBeNull();
  expect(leftBox!.x).toBeLessThan(viewportWidth / 2);

  // Popovers open away from the docked edge so they stay on screen.
  await page.getByRole("button", { name: /Switch model from/ }).click();
  const menu = page.getByRole("menu", { name: "Switch model" });
  await expect(menu).toBeVisible();
  const menuBox = await menu.boundingBox();
  expect(menuBox).not.toBeNull();
  expect(menuBox!.x).toBeGreaterThan(leftBox!.x + leftBox!.width);
  await page.keyboard.press("Escape");

  await page.reload();
  await expect(switcher).toHaveAttribute("data-side", "left");
  await expect(
    page.getByRole("link", { name: "Open iteration 2" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Dock sidebar on the right" }).click();
  await expect(switcher).toHaveAttribute("data-side", "right");
});

for (const { group, model, iteration, source } of routeSmokeCases) {
  const entry = galleryManifest.find((item) => item.group === group && item.model === model);
  if (!entry) {
    throw new Error(`Missing gallery manifest entry for ${group}/${model}`);
  }

  const routeIteration = entry.iterations.find((item) => item.id === iteration);
  if (!routeIteration) {
    throw new Error(`Missing gallery manifest iteration for ${group}/${model}/${iteration}`);
  }

  test(`${source} iteration page renders for ${group}/${model}/${iteration}`, async ({ page }) => {
    await page.goto(`/${group}/${model}/${iteration}`);
    await expect(page.getByRole("main").first()).toBeVisible();
  });
}

// Taste-skill v2 reruns replace the model's v1 "With Taste Skill" entry in place.
const TASTE_SKILL_V2_MODELS = ["sol-6-1", "gemini-4-argon", "sonnet-5.5", "fable-5.1", "opus-5.5", "deepseek-v4-1-flash", "gpt-6.2-astra", "sol-6-2"] as const;

test("taste-skill v2 reruns are marked on their card and in the skill picker", async ({ page }) => {
  const v2Entries = galleryManifest.filter((entry) => entry.skillVersion === "v2");
  expect(v2Entries.map((entry) => `${entry.group}/${entry.model}`).sort()).toEqual(
    TASTE_SKILL_V2_MODELS.map((model) => `with-taste-skill/${model}`).sort(),
  );

  await page.goto("/");
  // Some v2 entries have a newer model in their lineage (Sol 6.1 under Sol 6.2), so open every archived fold.
  const showArchived = page.getByRole("button", { name: "Show Archived" });
  while ((await showArchived.count()) > 0) await showArchived.first().click();
  // Opus 5.6 and Sonnet 5.6 ran with the skill's 2.6 rewrite, so they're labelled apart from the v2.1.4 runs.
  const labels: [string, string][] = [...TASTE_SKILL_V2_MODELS.map((model): [string, string] => [model, "v2"]), ["opus-5.6", "v2.6"], ["sonnet-5.6", "v2.6"]];
  await expect(page.getByTestId("gallery-card-skill-version")).toHaveCount(labels.length);
  for (const [model, version] of labels) {
    const card = page
      .getByTestId("gallery-card")
      .filter({ has: page.locator(`a[href="/with-taste-skill/${model}/1"]`) });
    await expect(card.getByTestId("gallery-card-skill-version")).toHaveText(version);
  }

  for (const [model, version] of labels) {
    await page.goto(`/with-design-skill/${model}/1`);
    await page.getByRole("button", { name: /Switch skill set/ }).click();
    const menu = page.getByRole("menu", { name: "Switch skill set" });
    await expect(menu.getByText(`With Taste Skill ${version}`, { exact: true })).toBeVisible();
    await expect(menu.getByText("With Design Skill", { exact: true })).toBeVisible();
  }
});

test("Sol 6 and the newest Opus appear in all groups with the correct labs", async ({ page }) => {
  await page.goto("/");
  for (const group of ["with-design-skill", "with-taste-skill", "without-design-skill"]) {
    for (const model of ["sol-6", "opus-5.6"]) {
      await expect(page.locator(`a[href="/${group}/${model}/1"]`).first()).toBeVisible();
    }
  }
  expect(getModelLab("sol-6")).toEqual({ slug: "gpt", label: "GPT" });
  expect(getModelLab("opus-5.5")).toEqual({ slug: "anthropic", label: "Anthropic" });
  expect(getModelBrandLogoPath("sol-6")).toBe("/openai-gpt.svg");
  expect(getModelBrandLogoPath("opus-5.5")).toBe("/anthropic-claude.webp");
});

// GLM 5.4's Without Design Skill pages depend on their own Tailwind theme (compiled into a scoped layer by
// scripts/compile-variant-tailwind.mjs) and both entries on their own bundled fonts. Without either, the pages
// still render, just in the gallery's colors and other entries' faces, so check the computed result.
test("GLM 5.4 pages keep their own Tailwind theme and fonts in the gallery", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });

  await page.goto("/without-design-skill/glm-5.4/4");
  const playful = page.locator('[data-iteration="4"]');
  await expect(playful).toHaveCSS("background-color", "rgb(255, 243, 201)");
  await expect(playful.locator("h1")).toHaveCSS("font-family", /^glm54NoSkillsNunito\b/);

  // /2's citation labels read var(--font-mono), an alias of next/font's --font-geist-mono.
  await page.goto("/without-design-skill/glm-5.4/2");
  await expect(page.locator('[data-iteration="2"] g[font-family="var(--font-mono)"]').first()).toHaveCSS("font-family", /^glm54NoSkillsGeistMono\b/);

  await page.goto("/with-design-skill/glm-5.4/5");
  const heading = page.locator(".v5 h1");
  await expect(heading).toHaveCSS("font-family", /^glm54DesignArchivo\b/);
  // document.fonts.check() is true when no face matches at all, so look for the loaded face itself.
  const archivoLoaded = await page.evaluate(async () => {
    await document.fonts.load("800 40px glm54DesignArchivo");
    return [...document.fonts].some((face) => face.family.replace(/"/g, "") === "glm54DesignArchivo" && face.status === "loaded");
  });
  expect(archivoLoaded).toBe(true);
});

test("With Gemini Design Skill pages draw their headings in their own fonts and stay in the compare pane", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  // next/font named these faces plainly, so other entries' same-named faces stood in for them (Opus /3's condensed
  // Archivo lost its width). Each entry now loads its original build's faces under a prefixed name.
  const cases = [
    ["opus-5.5", "3", "Opus Gemini Archivo"],
    ["fable-5.2", "1", "Fable Gemini Bricolage Grotesque"],
    ["gemini-4-neon", "4", "Neon Gemini Fraunces"],
    ["gpt-6.2-astra", "1", "Astra62 Gemini Instrument Serif"],
  ] as const;
  for (const [model, iteration, family] of cases) {
    await page.goto(`/preview/with-gemini-design-skill/${model}/${iteration}`);
    const heading = page.locator("[data-source-body] h1").first();
    await expect(heading).toHaveCSS("font-family", new RegExp(`^"${family}"`));
    // document.fonts.check() is true when no face matches at all, so look for the loaded face itself.
    const loaded = await page.evaluate(async (family) => {
      await document.fonts.load(`40px "${family}"`);
      return [...document.fonts].some((face) => face.family.replace(/"/g, "") === family && face.status === "loaded");
    }, family);
    expect(loaded, `${model}/${iteration} ${family}`).toBe(true);
  }

  // Opus /5's logo used to point at the gallery route, which loaded a whole gallery page inside a compare pane.
  await page.goto("/preview/with-gemini-design-skill/opus-5.5/5");
  await page.getByRole("link", { name: "Kept home" }).click();
  await expect(page).toHaveURL(/\/preview\/with-gemini-design-skill\/opus-5\.5\/5#top$/);
});

test("Juice-1 pages run their scripts on their own root and clean up when they go", async ({ page }) => {
  // The originals' scripts mark <html> and <body>; in the gallery those classes land on the page's own divs, where
  // page.css moved the html and body rules.
  await page.goto("/without-design-skill/juice-1/5");
  const root = page.locator('[data-source-html="5"]');
  await expect(root).toHaveClass(/\bis-loaded\b/);
  await expect(page.locator("html")).not.toHaveClass(/\bis-loaded\b/);
  await expect(page.locator('[data-source-html="5"] h1')).toHaveCSS("font-family", /^"Juice-1 5 Arimo"/);

  await page.goto("/without-design-skill/juice-1/1");
  await expect(page.locator('[data-source-html="1"] [data-source-body]')).toHaveClass(/\bloaded\b/);
  await expect(page.locator("body")).not.toHaveClass(/\bloaded\b/);
  await expect(page.locator('[data-source-html="1"] h1')).toHaveCSS("font-family", /^"Juice-1 1 STIX Two Text"/);

  // Page 2 listens to window resize (page 3 doesn't); switching designs without a page load must remove its listener.
  const cdp = await page.context().newCDPSession(page);
  const windowListeners = async (type: string) => {
    const { result } = await cdp.send("Runtime.evaluate", { expression: "window" });
    const { listeners } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId! });
    return listeners.filter((listener) => listener.type === type).length;
  };
  await page.getByRole("link", { name: "Open iteration 2", exact: true }).first().click();
  await expect(page.locator('[data-source-html="2"]')).toBeVisible();
  const withPage2 = await windowListeners("resize");
  await page.getByRole("link", { name: "Open iteration 3", exact: true }).first().click();
  await expect(page.locator('[data-source-html="3"]')).toBeVisible();
  await expect(page.locator('[data-source-html="2"]')).toHaveCount(0);
  expect(await windowListeners("resize")).toBe(withPage2 - 1);
});

test("With Juice has its own home section linking to Juice's agent plugin", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href="https://tryjuice.ai/platform/docs/agents"]')).toHaveText("Juice");
  for (const model of ["fable-5.2", "opus-5.5", "gpt-6.2-astra"]) {
    await expect(page.locator(`a[href^="/with-juice/${model}"]`).first()).toBeVisible();
  }
});

test("With Juice pages keep their motion on their own root, their fonts and their scripts", async ({ page }) => {
  // Fable's React port marked <html> with js-anim; in the gallery its root div gets it, where page.css put the rules.
  await page.goto("/with-juice/fable-5.2/4");
  await expect(page.locator('[data-source-html="4"]')).toHaveClass(/\bjs-anim\b/);
  await expect(page.locator("html")).not.toHaveClass(/\bjs-anim\b/);
  await expect(page.locator('[data-source-html="4"] .hero-title')).toHaveCSS("font-family", /^"Fable Juice 4 Roboto"/);

  // Opus serves Juice's HTML; its script and bundled fonts run on the page's own divs.
  await page.goto("/with-juice/opus-5.5/2");
  await expect(page.locator('[data-source-html="2"] h1')).toHaveCSS("font-family", /^"Opus Juice 2 Inter"/);
  // Its SVG wordmarks name the font in markup (font-family="Inter"); they get the page's Inter, not another page's.
  await expect(page.locator('[data-source-html="2"] svg [font-family]').first()).toHaveCSS("font-family", /^"Opus Juice 2 Inter"/);

  // Astra added a scratchpad shared by its five pages (quick-note.js, a <dialog>): it still opens in the gallery.
  await page.goto("/with-juice/gpt-6.2-astra/3");
  await page.locator('[data-source-html="3"] a[href="#quick-note"]').first().click();
  await expect(page.locator("#quick-note")).toBeVisible();
  await expect(page.locator("#quick-note textarea")).toBeFocused();
});

test("Ergo 1.0 With Design Skill logos stay in the compare pane", async ({ page }) => {
  // The source's logos linked to "/<n>"; like SWE-2.1's, they now scroll to the top of the design instead of loading a
  // gallery page inside a compare or Lab Guess pane.
  for (const iteration of ["1", "2", "3", "4", "5"]) {
    await page.goto(`/preview/with-design-skill/ergo-1.0/${iteration}`);
    await page.locator('header a[href="#top"]').first().click();
    await expect(page).toHaveURL(new RegExp(`/preview/with-design-skill/ergo-1\\.0/${iteration}#top$`));
  }
});

test("SWE-2.1 Without Design Skill logos stay in the compare pane", async ({ page }) => {
  // The source's logos linked to "/<n>"; pointed at the gallery route, they loaded a whole gallery page inside a
  // compare or Lab Guess pane. They now scroll to the top of the design.
  for (const iteration of ["1", "2", "3", "4", "5"]) {
    await page.goto(`/preview/without-design-skill/swe-2.1/${iteration}`);
    await page.getByRole("link", { name: "Engram home" }).click();
    await expect(page).toHaveURL(new RegExp(`/preview/without-design-skill/swe-2\\.1/${iteration}#top$`));
  }
});

test("GPT-6.3 Astra pages draw in their own prefixed fonts, render cleanly and keep logo links in the pane", async ({ page }) => {
  // Both runs installed @fontsource packages; the gallery serves the same files under "Astra63 Base"/"Astra63 Design"
  // family names so no other entry's faces can stand in for them, or theirs for another entry's.
  const headingFonts = {
    "without-design-skill": ["Astra63 Base DM Sans", "Astra63 Base Inter", "Astra63 Base Instrument Serif", "Astra63 Base Anton", "Astra63 Base Manrope"],
    "with-design-skill": ["Astra63 Design DM Sans", "Astra63 Design Manrope", "Astra63 Design Fraunces", "Astra63 Design Bricolage", "Astra63 Design Instrument"],
  } as const;
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.url().includes("/variants/")) errors.push(`${request.url()} ${request.failure()?.errorText}`);
  });
  for (const [group, fonts] of Object.entries(headingFonts)) {
    for (const [index, font] of fonts.entries()) {
      const iteration = String(index + 1);
      await page.goto(`/preview/${group}/gpt-6.3-astra/${iteration}`);
      const heading = page.locator("[data-source-html] h1").first();
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS("font-family", new RegExp(`^"${font}"`));
      await expect
        .poll(() =>
          page.evaluate(
            (family) => [...document.fonts].some((face) => face.family.replace(/"/g, "") === family && face.status === "loaded"),
            font,
          ),
        )
        .toBe(true);
      const brokenImages = await page.locator("[data-source-html] img").evaluateAll((images) =>
        (images as HTMLImageElement[]).filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
      );
      expect(brokenImages).toEqual([]);
      // The models' own design switchers aren't rendered; the gallery has its own.
      await expect(page.locator(".switcher, .design-switch")).toHaveCount(0);
      // Logos link to the top of the design, so they don't load a gallery page inside a compare or Lab Guess pane.
      await page.locator('[data-source-html] header a[href="#top"]').first().click();
      await expect(page).toHaveURL(new RegExp(`/preview/${group}/gpt-6\\.3-astra/${iteration}#top$`));
    }
  }
  expect(errors).toEqual([]);
});

test("Gemini Helium pages draw in their own prefixed fonts, render cleanly and keep logo links in the pane", async ({ page }) => {
  // The gallery serves the faces the originals' next/font build served under "Helium Base"/"Helium Design" family
  // names, so other entries' same-named Google faces can't stand in for them.
  const headingFonts = {
    "without-design-skill": ["Helium Base Newsreader", "Helium Base Geist", "Helium Base Inter", "Helium Base Fraunces", "Helium Base IBM Plex Sans"],
    "with-design-skill": ["Helium Design Bricolage Grotesque", "Helium Design Literata", "Helium Design Archivo", "Helium Design Fraunces", "Helium Design Instrument Serif"],
  } as const;
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.url().includes("/variants/")) errors.push(`${request.url()} ${request.failure()?.errorText}`);
  });
  for (const [group, fonts] of Object.entries(headingFonts)) {
    for (const [index, font] of fonts.entries()) {
      const iteration = String(index + 1);
      await page.goto(`/preview/${group}/gemini-helium/${iteration}`);
      const heading = page.locator("[data-source-html] h1").first();
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS("font-family", new RegExp(`^"${font}"`));
      await expect
        .poll(() =>
          page.evaluate(
            (family) => [...document.fonts].some((face) => face.family.replace(/"/g, "") === family && face.status === "loaded"),
            font,
          ),
        )
        .toBe(true);
      const brokenImages = await page.locator("[data-source-html] img").evaluateAll((images) =>
        (images as HTMLImageElement[]).filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
      );
      expect(brokenImages).toEqual([]);
      // The models' own iteration switchers aren't rendered; the gallery has its own. Both always show a
      // "Previous iteration: <name>" button.
      await expect(page.locator('[data-source-html] [aria-label^="Previous iteration:"]')).toHaveCount(0);
      // Logos link to the top of the design, so they don't load a gallery page inside a compare or Lab Guess pane.
      await page.locator('[data-source-html] header a[href="#top"]').first().click();
      await expect(page).toHaveURL(new RegExp(`/preview/${group}/gemini-helium/${iteration}#top$`));
    }
  }
  expect(errors).toEqual([]);
});

// The gallery serves the faces these originals' next/font builds served under prefixed family names, so other entries'
// same-named Google faces can't stand in for them. `logo` is the page's own home link, if any.
const PREFIXED_FONT_PAGES = {
  "without-design-skill/opus-5.6": [
    { font: "Opus Base Atkinson Hyperlegible Next", logo: "#top" },
    { font: "Opus Base Ysabeau", logo: "#" },
    { font: "Opus Base Science Gothic", logo: "#" },
    { font: "Opus Base Gabarito", logo: "#" },
    { font: "Opus Base Piazzolla", logo: "#" },
  ],
  "with-design-skill/opus-5.6": [
    { font: "Opus Design Solway", logo: "#top" },
    { font: "Opus Design Averia Serif Libre", logo: null },
    { font: "Opus Design Hammersmith One", logo: "#top" },
    { font: "Opus Design Grenze Gotisch", logo: null },
    { font: "Opus Design Anybody", logo: null },
  ],
  "with-taste-skill/opus-5.6": [
    { font: "Opus Taste Schibsted Grotesk", logo: "#top" },
    { font: "Opus Taste Familjen Grotesk", logo: "#top" },
    { font: "Opus Taste Special Gothic Condensed One", logo: "#top" },
    { font: "Opus Taste Zalando Sans", logo: "#top" },
    { font: "Opus Taste Red Hat Display", logo: "#top" },
  ],
  "without-design-skill/sonnet-5.6": [
    { font: "Sonnet Base Sora", logo: "#top" },
    { font: "Sonnet Base Newsreader", logo: "#top" },
    { font: "Sonnet Base JetBrains Mono", logo: "#top" },
    { font: "Sonnet Base Bricolage Grotesque", logo: "#top" },
    { font: "Sonnet Base Schibsted Grotesk", logo: "#top" },
  ],
  "with-design-skill/sonnet-5.6": [
    { font: "Sonnet Design Overpass", logo: "#top" },
    { font: "Sonnet Design Literata", logo: "#top" },
    { font: "Sonnet Design Bricolage Grotesque", logo: "#top" },
    { font: "Sonnet Design Anybody", logo: "#top" },
    { font: "Sonnet Design Sofia Sans Extra Condensed", logo: "#top" },
  ],
  "with-taste-skill/sonnet-5.6": [
    { font: "Sonnet Taste Instrument Sans", logo: "#top" },
    { font: "Sonnet Taste Familjen Grotesk", logo: "#map" },
    { font: "Sonnet Taste Shantell Sans", logo: "#desk" },
    { font: "Sonnet Taste Anybody", logo: "#top" },
    { font: "Sonnet Taste Bricolage Grotesque", logo: "#top" },
  ],
} as const;

for (const [entry, designs] of Object.entries(PREFIXED_FONT_PAGES)) {
  test(`${entry} pages draw in their own prefixed fonts, render cleanly and keep logo links in the pane`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("requestfailed", (request) => {
      if (request.url().includes("/variants/")) errors.push(`${request.url()} ${request.failure()?.errorText}`);
    });
    for (const [index, { font, logo }] of designs.entries()) {
      const path = `/preview/${entry}/${index + 1}`;
      await page.goto(path);
      const heading = page.locator("[data-source-html] h1").first();
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS("font-family", new RegExp(`^"${font}"`));
      await expect
        .poll(() =>
          page.evaluate(
            (family) => [...document.fonts].some((face) => face.family.replace(/"/g, "") === family && face.status === "loaded"),
            font,
          ),
        )
        .toBe(true);
      // The model's own switcher isn't rendered; the gallery has its own.
      await expect(page.locator('[data-source-html] nav:is([aria-label="Switch design"], [aria-label="Design versions"])')).toHaveCount(0);
      if (logo) {
        await page.locator(`[data-source-html] :is(header, aside, nav) a[href="${logo}"]`).first().click();
        await expect(page).toHaveURL(new RegExp(`${path}${logo}$`));
      }
    }
    expect(errors).toEqual([]);
  });
}
