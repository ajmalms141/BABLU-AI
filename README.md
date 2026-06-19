# 🐾 Bablu.ai — AI Pet Companion Chatbot

A game-inspired AI pet chatbot with animated mascot, voice I/O, and Malayalam support.

## ✅ Features

| Feature | Details |
|---------|---------|
| **Dual Input** | Keyboard text + Microphone voice (Web Speech API) |
| **Speech-to-Text** | Voice converted to text via `SpeechRecognition` before processing |
| **Dual Output** | Chat displayed in UI + spoken aloud via `SpeechSynthesis` |
| **Conversation Log** | Download full chat with timestamps as `.txt` file |
| **AI Backend** | FastAPI + Google Gemini 1.5 Flash |
| **Malayalam** | Full `ml-IN` STT + TTS + Gemini responses in Malayalam |
| **3D Effects** | Three.js particle starfield + torus ring |
| **Animated Mascot** | SVG Bablu pet with 5 animated states |

## 🚀 Quick Start

### Backend (FastAPI)

```bash
cd backend
# Windows:
C:\Users\ajmal\AppData\Local\Python\bin\python3.exe -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

> Make sure `backend/.env` has your `GEMINI_API_KEY`.

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## 📁 Project Structure

```
bablu-ai/
├── frontend/              # React + Vite + Tailwind + Three.js
│   └── src/
│       ├── components/    # BabluPet, ChatWindow, InputBar, Sidebar, etc.
│       ├── hooks/         # useSpeechRecognition, useSpeechSynthesis, useChat
│       ├── context/       # BabluContext (global state)
│       └── utils/         # api.js
└── backend/               # Python FastAPI
    ├── main.py            # /chat endpoint + Gemini
    ├── requirements.txt
    └── Dockerfile
```

## 🎙️ Voice Flow

1. Press 🎤 → `SpeechRecognition` starts (`lang = "en-US"` or `"ml-IN"`)
2. Speak → transcript fills input field
3. Auto-sends → Gemini processes → Bablu replies
4. `SpeechSynthesis` reads reply aloud
5. Download 📥 button saves full log as `.txt`

## 🌏 Malayalam Mode

Toggle **ML** in the top bar to switch Bablu to Malayalam:
- STT uses `lang="ml-IN"`
- Gemini system prompt switches to Malayalam instructions
- TTS selects Malayalam voice
- Input placeholder shows `ബബ്ലുവിനോട് സംസാരിക്കൂ...`

## 📝 Conversation Logging

Click the **LOG** button in the sidebar to download a `.txt` file:

```
╔══════════════════════════════════════════════════════════╗
║             BABLU.AI — CONVERSATION LOG                  ║
╚══════════════════════════════════════════════════════════╝
Exported: 19/06/2026, 4:30:00 pm
...
[19/06/2026, 4:30:05 pm] 👤 YOU
Hello Bablu!

[19/06/2026, 4:30:07 pm] 🐾 BABLU
Hi! I'm Bablu! Your AI buddy. 👋
```
