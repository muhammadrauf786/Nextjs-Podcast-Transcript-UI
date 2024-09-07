# Product Requirements Document (PRD)

**Project Title:** Next.js Podcast Transcript UI
**Category:** React/Next.js - Web Applications
**Target Audience:** Audio Creators, Listeners.

## 1. Executive Summary & Objective
A Spotify-like web player. The "Next.js Podcast Transcript UI" allows a user to listen to an `.mp3` while reading a scrolling, interactive transcript. As the audio plays, the current sentence is highlighted. The user can also click any sentence in the transcript to jump the audio directly to that timestamp.

## 2. Core Features & Capabilities
- **Audio Sync Engine:** A custom React hook (`useAudioSync`) that compares the HTML5 `<audio>` current time against the JSON transcript timestamps.
- **Interactive Transcript:** Renders the text as clickable `<span>` elements. Clicking updates the `audio.currentTime`.
- **Search & Highlight:** A search bar that filters the transcript and highlights matching keywords, allowing the user to skip straight to the part of the podcast they care about.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Audio/Video Synchronization UI.
- **Dependencies:** `lucide-react`.

### 3.1 Required Directory Structure
```text
Nextjs_Podcast_Transcript_UI/
├── Nextjs_Podcast_Transcript_UI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── data/transcript.json
├── components/
│   ├── AudioPlayer.tsx
│   ├── SyncTranscript.tsx
│   └── SearchHighlight.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Media Player / UI Component" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Podcast Transcript UI project`.
  - **Commit 2:** Message: `Build custom React hook for HTML5 audio synchronization`.
  - **Commit 3:** Message: `Add interactive clicking, scrolling text, and search highlighting`.

## 5. Security & Edge Cases
- **Performance (Re-rendering):** A 2-hour podcast might have 2,000 sentences. If the component re-renders the entire transcript list every second as the `currentTime` ticks, the browser will lag. The transcript MUST be memoized (`React.memo`) or virtualized (`react-window`) to ensure only the active sentence changes state.
