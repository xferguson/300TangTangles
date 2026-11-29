# Hokkien audio: documented deferral

Task: T43 · Decided 2026-11-29 · Builds on: [`hokkien-audio.md`](hokkien-audio.md) (T42 research)

## Decision

**Hokkien audio is deferred. The app shows "coming soon" for it, and everything else about Hokkien keeps working.** Resuming is tracked as T69.

## Why

The T42 research recommended a gated path: pick an engine, then have a native speaker who knows 文讀 listen. Every engine needs something we don't have right now:

| Route | Needs | Status |
|---|---|---|
| BreezyVoice-Taigi (free, open) | GPU (or slow CPU run), the model download, and Tâi-lô input support, which is unconfirmed. Without Tâi-lô input it would read 白讀 instead of 文讀. | The build sandbox has no GPU and cannot reach Hugging Face or arXiv. |
| 意傳 (i3thuan5) free service | Written permission to redistribute its output. | Terms unpublished; not asked. |
| Taigi AI Labs / ATEN (commercial) | An API key and an agreed price; check terms allow committing clips to a public repo. | No key. |
| Human recording | A Hokkien speaker who knows 文讀. | None available. |

The owner also has no native speaker to check the result, and chose to defer instead of shipping unreviewed audio.

## What works today

- Hokkien **readings** (Tâi-lô, both 文讀 and 白讀) are in the poem content and shown in the character popover when the audio language is Hokkien. Only sound is missing.
- The Settings audio-language option for Hokkien is greyed out and labelled "coming soon". The audio button and message for Hokkien say "coming soon", never "this device has no voice".
- The clip-first player is built and tested: it plays a recorded clip when the manifest has one and falls back to browser voices otherwise. A language with clips counts as available in Settings.

## How to resume (T69)

1. Pick a route from the table above and get what it needs (GPU machine, key, permission, or a speaker). Run a short bake-off on 《靜夜思》 with citation-tone 文讀 Tâi-lô as input; pass = every syllable correct and natural sandhi. Prefer a native listener; if none exists, say in the PR that the result is unreviewed.
2. Generate clips for both layers into `public/audio/nan-lit/<poem>/` and `public/audio/nan-col/<poem>/` (full poem, each line, each character; normal and slow).
3. Build the manifest in **one place**: `src/audio/player/appManifest.ts` (`APP_MANIFEST`). The audio player and the Settings screen both read it, so Hokkien then switches from "coming soon" to available with no other code change. Record licence and attribution next to the clips.
4. Add tests (fake vendor for the generator; manifest lookup) and mark T69 done.

If Hokkien clips only exist for the 文讀 layer, the Settings "Hokkien reading layer" note should say so.
