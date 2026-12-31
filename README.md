# Movira — Folk Dance Learning Academy

<p align="center">
  <img src="assets/movira-logo.png" alt="Movira Logo" width="180" />
</p>

> **Platform:** Android (Capacitor + React + TypeScript + Vite)  
> **Package ID:** `com.movira.folkdance`  
> **Repository:** `https://github.com/mon0505sha/MOVIRA-WORLDRECORD`

---

## Description

**Movira** is an offline-first Android mobile application built with React, TypeScript, Vite, and Capacitor (zero Flutter) for learning authentic world folk dances. It combines structured step-by-step choreography lessons, an interactive SVG footwork stage visualizer, an audible Web Audio folk rhythm metronome, cultural heritage guides, and a personal practice journal—all persisted locally on-device.

---

## Key Features

- **8 Authentic Folk Dance Traditions:** Curated lessons for *Bhangra* (Punjab), *Garba* (Gujarat), *Flamenco Sevillanas* (Spain), *Irish Stepdance Reel* (Ireland), *Samba de Roda* (Brazil), *Kolo* (Serbia), *Hula Kahiko* (Hawaiʻi), and *Tarantella Napoletana* (Italy).
- **Interactive SVG Footwork Stage Visualizer:** Animates Left/Right foot placements, lifted cues, and count accents (`0.75x`, `1x`, `1.25x` tempo + Mirror Mode).
- **Audible Folk Rhythm Metronome:** Synthesizes crisp Web Audio downbeat/offbeat clicks with visual beat pulses and folk presets (*Bhangra Dhol*, *Garba Chalti*, *Sevillanas*, *Kolo*, *Hula Chant*) from 60–160 BPM.
- **Explore & Smart Filtering:** Live search across dance names, origins, rhythms, and steps, paired with Region, Difficulty, and Saved filters.
- **Cultural Knowledge Check:** Built-in 8-question interactive quiz with instant explanations and personal best tracking.
- **Progress, Streaks & Practice Journal:** Tracks mastered steps, XP, daily practice streaks, saved traditions, session logs, and System/Light/Dark themes.

---

## Project Structure

```text
Source-Code/
├── android/                        # Capacitor Android native project (com.movira.folkdance)
├── capacitor.config.ts             # Capacitor configuration (appId, appName: Movira)
├── src/
│   ├── components/
│   │   ├── FolkDanceCard.tsx
│   │   ├── FootworkStageVisualizer.tsx
│   │   └── RhythmMetronomeCard.tsx
│   ├── data/
│   │   └── folkDanceCatalog.ts     # 8 folk dances, detailed steps & 8 quiz questions
│   ├── models/
│   │   └── danceModels.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ExplorePage.tsx
│   │   ├── DanceDetailPage.tsx
│   │   ├── LessonPlayerPage.tsx
│   │   ├── PracticeStudioPage.tsx
│   │   └── ProgressPage.tsx
│   ├── state/
│   │   ├── moviraStore.ts
│   │   └── moviraStore.test.ts
│   ├── utils/
│   │   └── audioMetronome.ts
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

---

## Running & Building

```bash
cd Source-Code
npm install
npm run typecheck
npm test
npm run build
npx cap sync android
```
