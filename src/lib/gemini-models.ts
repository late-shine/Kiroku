/**
 * Gemini fallback chain, tried in order. Store bare IDs (no "models/" prefix) — AI Studio's
 * "Get code" showed some with the prefix and some without, so `normalizeModelId()` strips it
 * and `geminiEndpoint()` builds `models/${id}:generateContent` itself.
 *
 * Free-tier limits seen on the user's AI Studio dashboard (Dec 2026): the full text-out models
 * 5 requests/min and 20/day; the Flash Lite models 15/min and 500/day. Models that showed 0/0
 * (Gemini 4 Neon, Gemini 4 Carbon, 3.1 Pro, 2 Flash, 2 Flash Lite) are intentionally not here, and
 * neither are the older 3 Flash and 2.5 Flash Lite (same or worse quota than what is listed).
 * Gemini 3.7 Flash and 3.5 Flash no longer appear on the dashboard and were removed.
 * Newest first. A renamed or retired model is a one-line fix in this array.
 *
 * If you change a model here, also check `visionTickAllowed()` in gemini-vision.ts: it lists
 * which models may show a green photo tick.
 */
export const GEMINI_MODEL_CHAIN: readonly string[] = [
  "gemini-4-hydrogen",
  "gemini-helium",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite", // last resorts — much higher daily quota
  "gemini-3.1-flash-lite",
];

/**
 * Photo checks send an image, so they use text-out models that read images. The Gemini 4 models were
 * added on the text-out rule and are not yet confirmed on a real photo; 3.8, 3.6 and 3.1 Lite were
 * confirmed earlier. A 404 here moves on to the next model (see `moveOnNotFound`).
 */
export const VISION_MODEL_CHAIN: readonly string[] = [
  "gemini-4-hydrogen",
  "gemini-helium",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.1-flash-lite",
];

/** How long one model gets to answer before the chain moves on (also shown in the UI). */
export const GEMINI_ATTEMPT_TIMEOUT_MS = 45_000;

export function normalizeModelId(id: string): string {
  return id.trim().replace(/^models\//, "");
}

export function geminiEndpoint(modelId: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${normalizeModelId(modelId)}:generateContent`;
}

/**
 * Returns the chain reordered to start with the model *after* `modelId`, wrapping around so every
 * model is still present (the ones already tried come last). Used by "Try another model": it
 * resumes past the model that just failed instead of hitting it again. An unknown or empty
 * `modelId` returns the chain unchanged.
 */
export function rotateChainAfter(chain: readonly string[], modelId: string): string[] {
  const id = normalizeModelId(modelId);
  const i = chain.findIndex((m) => normalizeModelId(m) === id);
  if (i === -1) return [...chain];
  return [...chain.slice(i + 1), ...chain.slice(0, i + 1)];
}
