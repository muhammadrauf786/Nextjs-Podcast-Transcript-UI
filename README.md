# Podcast Transcript UI: Synchronised Transcript Sketch

Next.js sketch for a podcast player with a clickable, auto highlighting transcript and search highlighting.

Full write-up: https://muhammadrauf.com/podcast-transcript-ui-nextjs-synchronized-click-seek/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, and the audio were not run.

The sixteen transcript lines are an invented Future Tech Podcast interview from second 0 to second 86, while the audio element points at a public SoundHelix example song. The words and the sound do not belong together, and the interface does not label the sample. There is no upload, episode list, feed, transcription, WebVTT or SRT import, speaker labels, chapters, or download. Replace both the audio and the data before real use.

The requirements document promises a useAudioSync hook. No such hook exists. Synchronisation is page level state, the player keeps a second clock, play state is set by clicks instead of media events, the play promise is unhandled, and transcript seek always autoplays. Skip back and skip forward buttons have no handlers, a volume icon is imported and never rendered, and there are no speed, volume, loading, or error controls.

Search highlights whole matching sentences only, the active line hides its own match, and there is no match count, next or previous navigation, or empty result message. Transcript lines are clickable spans, not keyboard operable controls, with no aria current marker, follow along toggle, or reduced motion support.

The memoised sentence component is undermined by inline click handlers created on every render and top level clock state re-rendering the page on every timeupdate. Auto scroll queries the DOM by styling class name. Sixteen lines prove layout, not two thousand line performance.

The app cannot assemble as committed: the player and transcript components contain escaped template literals, and the root layout, global stylesheet, Tailwind and PostCSS config, TypeScript config for the path alias, lockfile, and tests are missing.

## What exists

- Player card with play, pause, seek slider, and time display
- Clickable transcript lines with active highlighting and auto scroll
- Search input with sentence level match highlighting
- Sixteen line sample transcript data with start and end seconds

## Installation

```bash
git clone https://github.com/muhammadrauf786/Nextjs-Podcast-Transcript-UI.git
cd Nextjs-Podcast-Transcript-UI
npm install
npm run dev
```

The documented start will fail until syntax and launch config files are repaired.

## Build order

1. Repair syntax, root layout, styling config, path alias, lockfile, and tests.
2. Pair real audio with a real transcript, label sample data, add WebVTT and SRT import with cue validation and speaker labels.
3. Event driven playback state, working skip buttons, speed, volume, loading, and error states.
4. Accessible line controls, keyboard activation, aria current, follow along toggle, reduced motion support.
5. Search navigation with match count, next and previous, word level marking.
6. Stable handlers, active index derivation, narrow clock state, virtualisation, long transcript fixture test.

## Testing

Needed coverage: matched audio and cues, malformed timestamps, play promise failure, keyboard line activation, search navigation, auto scroll lock, two thousand line rendering.

## Limitations

- Invented transcript over an unrelated example song, unlabelled in the interface
- No transcription, import, speakers, chapters, or episode structure
- Dead skip buttons, optimistic play state, forced autoplay on transcript seek
- Sentence search without navigation, span lines without keyboard access
- Memo claim undermined by inline handlers and top level clock state
- Broken player and transcript syntax, missing launch config, no lockfile or tests

## Contributing

See CONTRIBUTING.md. Sample audio and synthetic transcripts only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
