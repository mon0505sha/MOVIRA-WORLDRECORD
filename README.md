# Movira — Folk Dance Learning Academy

<p align="center">
  <img src="assets/movira-logo.png" alt="Movira Logo" width="180" />
</p>

> **Chest No:** `217`  
> **Platform:** Android (`React.js` + TypeScript + Capacitor)  
> **Latest Release:** `v1.0.6` — `apk/MOVIRA.apk`  
> **Status:** `Completed`

---

## Description

**Movira** is a complete, offline-first Android mobile application built with **React.js**, **TypeScript**, **Vite**, and **Capacitor** for learning authentic Indian and world folk dances. Designed for beginners, students, and cultural enthusiasts, Movira unites structured step-by-step choreography lessons, an animated SVG footwork stage visualizer, an audible Web Audio folk rhythm metronome, in-app tutorial videos, a traditional folk music player, cultural heritage guides, interactive quizzes, daily challenges, a community hub, and an offline-ready Mini-AI Mentor. All user progress, favourites, custom profile details, and practice logs persist locally on-device with salted SHA-256 authentication and Light/Dark/System theme support.

---

## Outcome

- **User Impact:** Makes authentic folk and classical dance learning accessible anywhere—breaking down complex footwork, posture (*Araimandi*, *Chaal*, *Kāholo*), mudras, and rhythms into count-by-count interactive visual demonstrations.
- **Functional Deliverable:** Complete multi-page Android/Capacitor React application featuring 17 dance traditions, 13 in-app tutorial videos, 8 traditional folk music tracks, 15 categorized quiz MCQs, 16 cultural library entries, 6 famous artist profiles, and an offline Mini-AI Mentor.
- **Quality & Reliability:** Verified with `tsc --noEmit` (0 errors), `vitest run` (**15 test suites / 34 tests passed**), `vite build` (clean code-split production bundle), and `npx cap sync android`.

---

## Technology Used

| Category | Technology / Tool |
|---|---|
| **Frontend Framework** | React.js (`v19`), TypeScript (`v5.7`), Vite (`v7.3`) |
| **Android Native Wrapper** | Capacitor Android (`@capacitor/core`, `@capacitor/android` `v7`) |
| **UI, Icons & Typography** | Custom CSS Glassmorphism, Light/Dark Themes, `lucide-react`, Playfair Display & Plus Jakarta Sans |
| **Interactive Visualizers** | Custom SVG Footwork Stage Visualizer, SVG Weekly Bar & Category Radial Charts |
| **Audio & Media Engines** | Web Audio API (Metronome + Offline Folk Synthesizer), HTML5 Audio, `youtube-nocookie` Embeds |
| **Authentication & Security** | Salted SHA-256 Password Hashing (`crypto.subtle.digest`) + `localStorage` Persistence |
| **Testing & Quality** | Vitest (`34/34` unit & E2E integrity tests), TypeScript strict typecheck (`tsc --noEmit`) |
| **Version Control** | Git & GitHub (`https://github.com/mon0505sha/MOVIRA-WORLDRECORD`) |

---

## Key Features

- **Animated Splash Screen & Secure Auth:** Custom mandala-ring splash screen followed by Login, Sign Up (with password strength meter), Forgot Password recovery, and Guest mode.
- **17 Folk & Classical Dance Traditions:** Includes *Bharathanatyam*, *Karagattam*, *Kummi*, *Kolattam*, *Oyilattam*, *Mayilattam*, *Lavani*, *Ghoomar*, *Bihu*, *Bhangra*, *Garba*, *Flamenco Sevillanas*, *Irish Stepdance Reel*, *Samba de Roda*, *Kolo*, *Hula Kahiko*, and *Tarantella Napoletana*.
- **Beginner, Intermediate & Advanced Lessons:** Step-by-step count instructions synced with the animated SVG Footwork Stage Visualizer (`0.75x`, `1x`, `1.25x` tempo + Mirror Mode).
- **In-App Video Library & Image Gallery:** 13 categorized folk dance tutorials with thumbnails and direct in-app playback + 5 high-resolution cultural dance photographs.
- **Traditional Folk Music Library & Metronome:** 8 folk tracks with Play, Pause, Repeat, and Volume controls plus an audible 60–160 BPM folk metronome.
- **Smart Search, Cultural Library & Famous Artists:** Instant search across dances, tutorials, videos, artists, and instruments; 16 entries for costumes, instruments, festivals, and regional traditions; 6 famous folk dancer biographies.
- **My Learning, Mini-AI Mentor, Daily Challenges & Progress Charts:** Offline Mini-AI Mentor to clarify dance doubts, Daily Dance Questions, 6 achievement badges, weekly bar chart, and category mastery radial rings.
- **Community, Favourites, Editable Profile, Notifications, Offline Mode & Settings:** Share experiences/achievements, save favourite media, customize dancer profile & avatar, download offline study packs, and switch Light/Dark mode or Language (English, Tamil, Hindi, Spanish).

---

## Screenshots & Visual Gallery

| Movira Emblem | Bharathanatyam | Karagattam |
| :---: | :---: | :---: |
| ![Movira Logo](assets/movira-logo.png) | ![Bharathanatyam](assets/gallery/bharathanatyam.jpg) | ![Karagattam](assets/gallery/karagattam.jpg) |

| Mayilattam | Bhangra | Garba |
| :---: | :---: | :---: |
| ![Mayilattam](assets/gallery/mayilattam.jpg) | ![Bhangra](assets/gallery/bhangra.jpg) | ![Garba](assets/gallery/garba.jpg) |

---

## App Icon

Movira uses a custom, colorful Indian folk dance emblem (`assets/movira-logo.png` and `Source-Code/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`) depicting a spinning folk dancer framed by a golden lotus mandala ring and ghungroo bells.

---

## Latest Release & APK

- **Version:** `v1.0.6`
- **Package ID:** `com.movira.folkacademy`
- **APK Target Path:** [`apk/`](apk/) → `apk/MOVIRA.apk`
- **GitHub Release APK Download Link:** `https://github.com/mon0505sha/MOVIRA-WORLDRECORD/releases/download/v1.0.6/MOVIRA.apk`
- **WhatsApp Share Link (1-Tap Share):**  
  `https://wa.me/?text=Download%20Movira%20-%20Folk%20Dance%20Learning%20App%20(v1.0.6)%3A%20https%3A%2F%2Fgithub.com%2Fmon0505sha%2FMOVIRA-WORLDRECORD%2Freleases%2Fdownload%2Fv1.0.6%2FMOVIRA.apk`

> **Build Environment Note:** `npx cap sync android` synced all production web assets into `Source-Code/android/app/src/main/assets/public/`, and `.github/workflows/android-apk.yml` is configured to compile `MOVIRA.apk` on GitHub Actions. Because the Android SDK (`ANDROID_HOME`) and Gradle are not installed on this local Windows machine, `apk/MOVIRA.apk` is built via GitHub Actions or any workstation with Android Studio installed.

---

## Project Structure

```text
.
├── assets/
│   ├── movira-logo.png             # Custom Indian folk dance emblem
│   └── gallery/                    # High-resolution folk dance gallery images
├── apk/                            # Target folder for signed MOVIRA.apk
├── Source-Code/
│   ├── android/                    # Capacitor Android native project (com.movira.folkdance)
│   ├── public/                     # Web & Capacitor static assets (logo + gallery/)
│   ├── src/
│   │   ├── components/             # FootworkStageVisualizer, SplashScreen, MiniAiMentor, Modals, Charts
│   │   ├── data/                   # folkDanceCatalog, mediaCatalog, culturalLibrary, artistsCatalog, musicCatalog
│   │   ├── models/                 # TypeScript interfaces (FolkDance, DanceStep, PracticeLogEntry)
│   │   ├── pages/                  # Home, Explore, Videos, DanceDetail, LessonPlayer, PracticeStudio, Community, Progress, Auth
│   │   ├── state/                  # authStore & moviraStore
│   │   ├── tests/                  # e2eIntegrity.test.ts
│   │   └── utils/                  # smartSearch, moviraMentorAgent, dailyChallenges, offlineStore, settingsStore, etc.
│   ├── capacitor.config.ts
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

---

## Getting Started (How to Run)

### Prerequisites
- **Node.js** `v20+` and **npm**
- **JDK 17+** (for Android Gradle builds) and **Android Studio / Android SDK** (API 35)
- **Git**

### Run Locally
```bash
# 1. Clone the repository
git clone https://github.com/mon0505sha/MOVIRA-WORLDRECORD.git
cd MOVIRA-WORLDRECORD/Source-Code

# 2. Install dependencies
npm install

# 3. Start local dev server
npm run dev
```

### Build Signed Release APK
```bash
cd Source-Code
npm run build
npx cap sync android

# Generate release keystore (one-time)
keytool -genkey -v -keystore android/movira-release.keystore -alias movira -keyalg RSA -keysize 2048 -validity 10000

# Create android/keystore.properties (gitignored), then build signed APK:
cd android
./gradlew assembleRelease

# Copy signed APK to repo apk/ folder and verify on device:
cp app/build/outputs/apk/release/app-release.apk ../../apk/MOVIRA.apk
adb install -r ../../apk/MOVIRA.apk
```

---

## Technical Flow with Diagram

```mermaid
flowchart TD
    A["SplashScreen (Animated Logo & Tagline)"] --> B{"Active Session?"}
    B -- "No" --> C["AuthPages (Login / Sign Up / Forgot Password / Guest)"]
    C --> D["Main App Shell (ErrorBoundary + 6-Tab Navigation)"]
    B -- "Yes" --> D
    D --> E["HomePage (Continue Learning, Daily Challenge, Videos, Gallery)"]
    D --> F["ExplorePage (Smart Search, Dances, Cultural Library, Artists)"]
    D --> G["VideoLibraryPage (Categorized Tutorials + In-App Player)"]
    D --> H["PracticeStudioPage (Quizzes, Metronome, Folk Music Library)"]
    D --> I["CommunityPage (Share Experiences, Badges, Likes & Replies)"]
    D --> J["ProgressPage (Mini-AI Mentor, Charts, Favourites, Profile, Offline, Settings)"]
    E & F --> K["DanceDetailPage (History, Costumes, Instruments, Facts)"]
    K --> L["LessonPlayerPage (SVG Footwork Visualizer + Tempo + Mirror Mode)"]
```

---

## Testing & Verification

| Check | Command | Result |
|---|---|---|
| TypeScript Strict Check | `npm run typecheck` (`tsc --noEmit`) | **PASS** (0 errors) |
| Unit & E2E Integrity Tests | `npm test` (`vitest run`) | **PASS** (15 test files, 34/34 tests passed) |
| Production Bundle | `npm run build` (`tsc -b && vite build`) | **PASS** (code-split chunks, 0 warnings) |
| Capacitor Android Sync | `npx cap sync android` | **PASS** (`dist` synced to `android/app/src/main/assets/public`) |
| Android Gradle APK & ADB | `./gradlew assembleRelease` / `adb install` | **Not run here** (Android SDK & `adb` not installed in host environment) |

---

## Limitations & Future Scope

- **Current Limitations:**
  - Authentication, community posts, and progress persistence run locally on-device (`localStorage`) without a remote cloud database.
  - Streaming video tutorials and remote folk audio samples require internet access unless using Movira's built-in offline **Interactive Step Demo**, **Web Audio Synthesizer**, and **Offline Study Packs**.
  - Release `.apk` compilation requires running `./gradlew assembleRelease` on a workstation with the Android SDK installed.
- **Future Enhancements:**
  - Cloud sync (Firebase / Supabase) for cross-device progress, live community feeds, and push notifications.
  - AI pose-estimation camera feedback (MediaPipe) to score *Araimandi*, *Chaal*, and posture alignment in real time.
  - Pre-bundled offline MP4/MP3 media packs inside native Android assets.

---

## Changelog

### `v1.0.0` (2026-12-31)
- **Core App & Android Shell (`727b300`):** Built Movira with React, TypeScript, Vite, and Capacitor Android (`com.movira.folkdance`), featuring 6 pages, SVG footwork visualizer, and Web Audio metronome.
- **Branding & Auth (`4281cbc`, `2720aad`, `8b47611`):** Added custom Indian folk dance logo, animated mandala Splash Screen, and salted SHA-256 Login/Sign Up/Forgot Password pages.
- **UI & Home Dashboard (`ed017c3`, `bea1ce0`):** Applied Playfair Display + Plus Jakarta Sans typography, glassmorphic cards, animations, featured dances, in-app videos, and recommendations.
- **Dance Curriculum, Videos & Gallery (`d7f0eb2`, `cbf9d8b`, `30ee327`, `0fbf749`, `c8fb826`):** Added Bharathanatyam, Karagattam, Kummi, Kolattam, Oyilattam, Mayilattam, Lavani, Ghoomar, Bihu, full cultural details, categorized Video Library, 5 high-res gallery photos, and Beginner/Intermediate/Advanced lessons.
- **Search, Learning, Quizzes & Challenges (`6129bee`, `2976560`, `053edf5`, `2d3b99b`, `a95ce9c`):** Implemented Smart Search, Favourites, My Learning + Mini-AI Mentor, 15 categorized quiz MCQs, and Daily Challenges with 6 achievement badges.
- **Culture, Artists, Music & Community (`d75807e`, `b9a0f19`, `bd1eb48`, `e58cbed`, `21e848c`):** Added Cultural Library, 6 Famous Folk Artists, Traditional Folk Music Library (Play/Pause/Repeat/Volume), Notifications Center, and Folk Community hub.
- **Tracker, Profile, Offline, Settings & QA (`519123d`, `eeefa7d`, `2929a6b`, `06b76dc`, `39f41d2`, `b0ea38e`):** Added Weekly & Category Progress Charts, Editable User Profile, Offline Mode, Dark/Light/Language/Privacy Settings, `ErrorBoundary`, 34/34 passing tests, and Capacitor Android sync.
