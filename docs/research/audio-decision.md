# Audio quality decision: browser voices for Mandarin and Cantonese

Task: T45 · Decided 2026-11-29 · Inputs: [`browser-voices.md`](browser-voices.md) (T41), owner listening test

## Decision

**Keep the browser's built-in voices for Mandarin (`cmn`) and Cantonese (`yue`). Do not add pre-generated clips for them now.**

## Evidence

- The T41 findings could not be verified by ear (see "What could NOT be verified" in `browser-voices.md`). The owner has since listened to both languages on their own device(s) and reported that **Mandarin and Cantonese sound fine**.
- Not recorded: which devices, browsers and voices the owner used. This decision therefore rests on one person's check, not on a device matrix.

## Why not pre-generated clips

- Cost and effort buy little while the voices pass the one listening test we have: a clip pipeline adds a build script, committed audio, a manifest and offline caching, all to fix a problem nobody has reported.
- The `AudioProvider` interface (T40) already lets a `ClipProvider` be slotted in later without touching any screen, so deferring costs nothing.

## Known limits we are accepting

- A browser voice picks its own reading for polyphonic characters; we cannot force one. 《靜夜思》 has none that matter, but later poems may.
- Voice availability varies by device, and Cantonese is the most likely to be missing (Android, Linux). The app shows a clear "no voice installed" state rather than speaking Cantonese text in Mandarin.
- Single-character clips can sound clipped, and slow mode is only a lower speech rate.

## Revisit if

1. A learner reports no Cantonese voice on their device (the likeliest trigger), or a voice that is Mandarin with a Hong Kong label.
2. A poem with polyphonic characters is added and the voice reads one wrongly. Then add clips for that poem only.
3. Offline use becomes a goal. Browser voices on some devices need network access.

If any of these happens, add a follow-up task to generate clips once with a key-less engine (e.g. `edge-tts`) or a free-tier cloud voice and serve them through a `ClipProvider`.

## Out of scope

Hokkien has no browser voice and is tracked separately in T43.
