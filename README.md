# Movira — Folk Dance Learning Academy

<p align="center">
  <img src="assets/movira-logo.png" alt="Movira Logo" width="180" />
</p>

> **Chest No:** `217`  
> **Platform:** Android (`React.js` + TypeScript + Capacitor)  
> **Latest Release:** `v1.0.0` — `apk/MOVIRA.apk`  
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

- **Version:** `v1.0.0`
- **Package ID:** `com.movira.folkdance`
- **APK Target Path:** [`apk/`](apk/) → `apk/MOVIRA.apk`
- **Direct GitHub Download URL:** `https://github.com/mon0505sha/MOVIRA-WORLDRECORD/raw/main/apk/MOVIRA.apk`
- **WhatsApp Share Link (1-Tap Share):**  
  `https://wa.me/?text=Download%20Movira%20-%20Folk%20Dance%20Learning%20App%20(v1.0.0)%3A%20https%3A%2F%2Fgithub.com%2Fmon0505sha%2FMOVIRA-WORLDRECORD%2Fraw%2Fmain%2Fapk%2FMOVIRA.apk`

> **Build Environment Note:** `npx cap sync android` synced all production web assets into `Source-Code/android/app/src/main/assets/public/`, and `Source-Code/android/app/build.gradle` is configured for release signing (`keystore.properties`). Because the Android SDK (`ANDROID_HOME`) and `adb` are not installed on this build machine, run `./gradlew assembleRelease` on a machine with Android Studio / Android SDK to output `apk/MOVIRA.apk`.

---

## Development Progression (27 Prompts)

| Prompt | Milestone Delivered |
|---|---|
| **Prompt 1** | Core Movira application architecture, multi-page navigation, and folk dance curriculum |
| **Prompt 2** | Custom colorful Movira logo inspired by Indian folk dance (`assets/movira-logo.png`) |
| **Prompt 3** | Animated Splash Screen with Movira logo, mandala rings, and tagline |
| **Prompt 4** | Attractive Login, Sign Up, and Forgot Password pages with salted SHA-256 authentication |
| **Prompt 5** | Modern color palette, Playfair Display + Plus Jakarta Sans typography, glass cards, and animations |
| **Prompt 6** | Home Dashboard with featured dances, in-app videos, photo gallery, recommendations, and quick nav |
| **Prompt 7** | Expanded dance categories: Bharathanatyam, Karagattam, Kummi, Kolattam, Oyilattam, Mayilattam, Lavani, Ghoomar, Bihu |
| **Prompt 8** | Individual Dance Details pages with history, origin, costumes, instruments, cultural importance, and facts |
| **Prompt 9** | Dedicated Video Library with thumbnails, categories, level filters, and direct in-app playback |
| **Prompt 10** | High-resolution Folk Dance Image Gallery with zero repeated logos or placeholders |
| **Prompt 11** | Beginner, Intermediate, and Advanced lessons with step-by-step instructions and live demonstrations |
| **Prompt 12** | Smart Search across dances, artists, videos, tutorials, and cultural information |
| **Prompt 13** | Favourites system to save and manage favourite dances, images, videos, and tutorials |
| **Prompt 14** | My Learning hub (enrolled lessons, completed tutorials, watched videos) + offline Mini-AI Mentor |
| **Prompt 15** | Interactive Folk Dance Quizzes with categories, MCQs, live scores, and answer review |
| **Prompt 16** | Daily Challenges with Daily Dance Questions, learning activities, records, and achievement badges |
| **Prompt 17** | Cultural Library covering traditional costumes, instruments, festivals, and regional traditions |
| **Prompt 18** | Famous Folk Artists directory with photographs, biographies, achievements, and contributions |
| **Prompt 19** | Traditional Folk Music Library with direct audio playback, Pause, Repeat, and Volume controls |
| **Prompt 20** | Notifications Center with learning reminders, new video alerts, daily challenges, and events |
| **Prompt 21** | Folk Community hub to share experiences, achievements, likes, and replies |
| **Prompt 22** | Progress Tracker with 7-day weekly bar chart and category mastery radial charts |
| **Prompt 23** | Editable User Profile with personal details, avatar/photo upload, saved dances, and history |
| **Prompt 24** | Offline Mode to download video demos, study packs, and exportable `.txt` guides |
| **Prompt 25** | Settings modal with Dark/Light mode, Language selection (EN/TA/HI/ES), Notifications, and Privacy |
| **Prompt 26** | Full E2E testing (34/34 tests), `ErrorBoundary` crash protection, and Vite chunk optimization |
| **Prompt 27** | Capacitor Android sync, release signing config, README documentation, and final repository push |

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
