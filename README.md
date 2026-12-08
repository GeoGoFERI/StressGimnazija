<p align="center">
  <img src="images/tobi.svg" alt="Tobi the turtle" width="140">
</p>

# Stress 🐢 – gimnazija

Stress is a web application that helps Slovenian gimnazija students (ages 15–19)
prepare for the English matura, from B1 through B2 to C1. It follows the five
strands of the 2025 gimnazija English curriculum: _sprejemanje_, _tvorjenje_,
_interakcija_, _posredovanje_ and _jezik_.

The interface is in Slovenian; all learning content is in English. Tobi the
turtle appears only as a small accent for streaks, rewards and tips.

This is a private academic project. It is not released, deployed or commercial,
and it runs locally on Firebase emulators.

<p align="center">
  <img src="screenshots/1-mission.png" alt="Mission screen" width="260">
  <img src="screenshots/5-progress.png" alt="Progress radar" width="260">
  <img src="screenshots/4-writing.png" alt="AI writing coach" width="260">
</p>

## ✨ Features

- 🗺️ **13 missions** grouped by band (B1, B2, C1), one theme each. Missions
  unlock in order. Each mission is a 15–20 minute flow:
  **Beri → Poslušaj → Fraze → Vaja → Posreduj → Piši**.
    - **Beri:** an original article with True/False/Not given and multiple-choice
      questions; key phrases are highlighted.
    - **Poslušaj:** five missions have a recorded podcast, interview or
      conversation with speakers of different accents. Matura mode allows two
      plays; practice mode allows unlimited plays, 0.9× speed and a transcript.
    - **Fraze:** collocations, phrasal verbs, idioms, word families and
      register pairs on cards (»Še vadim« / »Znam«), then a phrase–definition
      matching game.
    - **Vaja:** use of English (word formation, open and multiple-choice cloze),
      register rewriting, or linkers, depending on the mission.
    - **Posreduj:** mediation – explain an English notice to a Slovenian reader.
    - **Piši** (optional): the AI writing coach marks the text like the matura
      (content, organisation, vocabulary, accuracy) and shows corrections inline.
- 💬 **Bonus: pogovor** – AI role-play chats on missions 5, 6, 9 and 12.
- 🔁 **Spaced review** – missed phrases come back after 0, 1, 3 and 7 days;
  a daily streak counts days with any mission step or review.
- 📈 **Progress** – mastery per curriculum strand on a radar, the weakest
  strand with a »Vadi …« shortcut, and a predicted matura band (an estimate
  from in-app practice, not an official grade).
- ⏱️ **Matura vadba** – a 35-minute mixed set (reading, use of English and
  listening) with a per-part score report; the last five attempts are kept
  in the browser.
- 🐚 **Rewards** – shells per step and per completed mission, a shop with
  themes, frames and Tobi outfits, and avatars unlocked by completed missions.
- 📅 **Phrase of the week** on the mission map.

## 🛠️ Technology stack

- React, Vite, TypeScript, CSS
- Firebase Authentication and Cloud Firestore (local emulators)
- Vitest for unit tests and content validation
- A Vite dev-server middleware (`server/ai/`) for the AI features
- ElevenLabs text-to-speech for recorded audio

## 🚀 Development

Requires Node.js 22 or newer, npm, and Java 21.

```sh
npm ci       # once after cloning, or when dependencies change
npm run dev
```

This starts the Auth and Firestore emulators, creates the test user, and starts
the app. Stop with Ctrl+C; emulator data is saved for next time.

- **Test user:** `test@example.com` / `test-password`
- **Emulator UI:** http://127.0.0.1:4000
- **Reset data:** stop the app and delete `.firebase/emulator-data/`.
- **App only (emulators already running):** `npm run dev:app`

### 🔑 `.env.local`

`.env.local` is gitignored. All keys are optional; copy `.env.example` to start.

| Key                           | Purpose                                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| `AI_API_KEY`                  | Key for an OpenAI-compatible chat API (Groq by default). Without it the AI runs in mock mode. |
| `AI_BASE_URL`                 | API base URL. Default `https://api.groq.com/openai/v1`.                                       |
| `AI_MODEL`                    | Model name. Default `openai/gpt-oss-120b`.                                                    |
| `ELEVENLABS_API_KEY`          | Only needed to (re)generate audio. Without recordings, listening falls back to transcripts.   |
| `VITE_UNLOCK_ALL`             | `true` unlocks every mission and step, for demos.                                             |
| `VITE_USE_FIREBASE_EMULATORS` | Overrides `.env.development` / `.env.production`.                                             |

The `AI_*` and `ELEVENLABS_*` keys are read only on the server side (Vite
middleware and Node scripts). Never prefix them with `VITE_`, which would put
them in the client bundle.

### 🤖 AI writing coach and chat

The Vite dev server (and `vite preview`) serves `POST /api/ai/feedback` and
`POST /api/ai/chat` (JSON, ≤ 16 KB, 20 requests a minute). Student text is sent
inside `<student_text>` tags and the system prompt tells the model to ignore
instructions in it; request bodies are never logged.

**Mock mode:** without `AI_API_KEY`, both endpoints answer with realistic canned
responses marked `mock: true`, and the UI shows »Primer povratne informacije
(AI ni nastavljen)«. Mock results are not saved toward mastery.

Use sample texts only – never real students' writing. Sample essays for testing
are in `server/ai/fixtures/`.

### 🎧 Recorded audio

Recordings are generated with [ElevenLabs](https://elevenlabs.io) and committed in
`public/audio/`. Each script only generates missing files, prints the exact
number of characters before spending any, and stores the settings of each file
in `scripts/audio-manifest.json`.

```sh
npm run audio:listening:check            # listening lines: missing/outdated + total characters
npm run audio:listening                  # generate missing listening lines
npm run audio:listening -- --recording city-debate --force
node scripts/generate-listening.mjs --list-voices irish   # find voices (no characters spent)

npm run audio:check                      # phrase pronunciations
npm run audio:generate                   # generate missing phrase audio (all: --all --force)

npm run audio:ambience                   # synthesise public/audio/ambience/cafe.wav (no API)
npm run audio:feedback                   # synthesise UI feedback sounds (no API)
```

Listening scripts live in `src/data/listening/` (one file per recording, with a
`voiceId` per speaker). Both ElevenLabs scripts refuse to exceed 9,500
characters in total. Phrase cards without a recording fall back to the browser's
speech synthesis (`en-GB`).

### ✅ Checks

- `npm test` – unit tests (scoring, mastery, review, matura, AI guards) and the
  content validator for all missions (`src/data/missions/validate.test.ts`).
- `npm run check` – formatting, linting, tests and build.
- `npm run format` – format files.

## 🔗 Sources and acknowledgements

Third-party assets and services remain subject to their respective licenses and
terms. The references below do not imply endorsement by their authors or
publishers. All learning texts, dialogues and questions were written for this
project.

### Curriculum

- **Učni načrt: Tuji jezik – angleščina (splošna, klasična in strokovna
  gimnazija),** adopted by the Strokovni svet RS za splošno izobraževanje on
  22 May 2025, in use from 2026/27. Listed in
  [Uradni list RS 84/2025](https://www.uradni-list.si/files/RS_-2025-084-02968-OB~P001-0000.PDF).
  The curriculum itself is published on the ministry's eportal.

### ElevenLabs – recorded audio

Listening recordings and phrase pronunciations were generated with
[ElevenLabs](https://elevenlabs.io/) text-to-speech on the free plan, for
non-commercial use with attribution.

### Groq – AI feedback and chat

When an API key is set, the writing coach and the role-play chats use the
[Groq](https://groq.com/) API (free tier, model `openai/gpt-oss-120b`) through an
OpenAI-compatible endpoint.

### Atkinson Hyperlegible – font

[Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible),
a typeface developed for the Braille Institute.

- **Source:** Google Fonts.
- **License:** SIL Open Font License 1.1.
- **Project and license information:**
  [Atkinson Hyperlegible font project](https://github.com/googlefonts/atkinson-hyperlegible).

### OpenMoji – emoji illustrations and icons

Emoji illustrations and icons are from [OpenMoji](https://openmoji.org/).

- **Credit:** OpenMoji contributors.
- **License:**
  [Creative Commons Attribution-ShareAlike 4.0 International
  (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/).
