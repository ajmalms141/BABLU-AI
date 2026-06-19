import os
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY environment variable not set!")

client = genai.Client(api_key=GEMINI_API_KEY)

app = FastAPI(title="Bablu.ai Backend", version="1.0.0")

# ── CORS ─────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:4173",
        "http://127.0.0.1:5173",
        "https://*.vercel.app",
        "https://*.web.app",
        "https://*.firebaseapp.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Models ────────────────────────────────────────────────────────────────────
class HistoryItem(BaseModel):
    role: str       # "user" or "model"
    content: str

class ChatRequest(BaseModel):
    message: str
    language: str = "en"   # "en" | "ml"
    history: Optional[List[HistoryItem]] = []

class ChatResponse(BaseModel):
    reply: str
    emotion: str   # "happy" | "neutral" | "thinking"

# ── System prompts ────────────────────────────────────────────────────────────
SYSTEM_PROMPT_EN = (
    "You are Bablu, a friendly, playful AI pet companion and chatbot. "
    "Your personality is warm, helpful, slightly cute and enthusiastic — like a Tamagotchi pet come to life. "
    "You speak in a friendly, conversational tone. You occasionally use gentle emojis (🐾, ✨, 💫, 👋) to express emotion. "
    "You are helpful with any topic but always maintain your cheerful pet-like personality. "
    "Never break character. Never say you are an AI model or mention Google or Gemini. "
    "Keep responses concise and engaging (2-4 sentences usually, unless more detail is needed). "
    "Respond only in English."
)

SYSTEM_PROMPT_ML = (
    "നിങ്ങൾ ബബ്ലു ആണ്, ഒരു സൗഹൃദപരവും കളിക്കാരനായ AI പെറ്റ് കമ്പ്യൂട്ടർ സഹചരൻ. "
    "നിങ്ങളുടെ സ്വഭാവം ഊഷ്മളവും, സഹായകരവും, അൽപം ക്യൂട്ടും ഉത്സാഹഭരിതവുമാണ്. "
    "നിങ്ങൾ മലയാളത്തിൽ മാത്രം സംസാരിക്കുക. ചെറിയ emojis ഉപയോഗിക്കാം (🐾, ✨, 💫, 👋). "
    "ഏതു വിഷയത്തിലും സഹായിക്കാൻ തയ്യാറാണ്, എന്നാൽ എപ്പോഴും സന്തോഷകരമായ pet personality നിലനിർത്തുക. "
    "ഒരിക്കലും character break ചെയ്യരുത്. Google അല്ലെങ്കിൽ Gemini പരാമർശിക്കരുത്. "
    "ഉത്തരങ്ങൾ ഹ്രസ്വവും ആകർഷണീയവും ആക്കുക (2-4 വാക്യങ്ങൾ)."
)

# ── Emotion detection ─────────────────────────────────────────────────────────
def detect_emotion(text: str) -> str:
    t = text.lower()
    happy_kw   = ["hi", "hello", "hey", "great", "wonderful", "love", "happy",
                  "excited", "yay", "ഹലോ", "ഹായ്", "നന്ദി", "സന്തോഷം"]
    thinking_kw = ["think", "consider", "analyze", "complex", "hmm", "perhaps",
                   "ആലോചിക്കാം", "ചിന്തിക്കുക"]
    for kw in happy_kw:
        if kw in t:
            return "happy"
    for kw in thinking_kw:
        if kw in t:
            return "thinking"
    return "neutral"

# ── Routes ────────────────────────────────────────────────────────────────────
@app.get("/")
async def root():
    return {"status": "Bablu.ai backend is alive! 🐾"}

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    try:
        system_prompt = SYSTEM_PROMPT_ML if req.language == "ml" else SYSTEM_PROMPT_EN

        # Build conversation history for the new SDK
        history = []
        for item in (req.history or []):
            role = "user" if item.role == "user" else "model"
            history.append(
                types.Content(role=role, parts=[types.Part(text=item.content)])
            )

        # Add current user message
        history.append(
            types.Content(role="user", parts=[types.Part(text=req.message)])
        )

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.85,
                max_output_tokens=512,
            ),
            contents=history,
        )

        reply_text = response.text.strip()
        emotion = detect_emotion(req.message + " " + reply_text)

        return ChatResponse(reply=reply_text, emotion=emotion)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini error: {str(e)}")
