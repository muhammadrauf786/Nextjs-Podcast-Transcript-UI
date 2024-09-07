# Next.js Podcast Transcript UI

An interactive, Spotify-like podcast player built with React and Next.js. Users can listen to an audio track while a synchronized transcript scrolls perfectly in time. Click any sentence to jump the audio, or use the search bar to highlight specific keywords and skip straight to the relevant part of the conversation.

## Features
- **Audio Sync Engine:** Custom React hooks synchronize the HTML5 audio `currentTime` with a JSON transcript.
- **Interactive Transcript:** Click any sentence to instantly seek the audio player to that timestamp.
- **Search & Highlight:** Search for keywords. Matching sentences are highlighted, allowing for easy navigation.
- **Performance Optimized:** Uses `React.memo` to ensure the long transcript doesn't cause browser lag during rapid `timeupdate` re-renders.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
