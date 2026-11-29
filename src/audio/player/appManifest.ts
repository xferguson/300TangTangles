import { EMPTY_MANIFEST, type ClipManifest } from './clips';

/**
 * The recorded clips this build ships with: none yet. This is the single place to wire clips in.
 * When Hokkien (or any) clips are committed under `public/audio/`, build the manifest here and
 * both the audio player and the Settings screen pick it up. See `docs/research/hokkien-deferral.md`.
 */
export const APP_MANIFEST: ClipManifest = EMPTY_MANIFEST;
