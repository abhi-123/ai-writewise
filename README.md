## ⚡ WriteWise AI

Turn rough messages into clear, confident communication.

WriteWise AI is a lightweight full‑stack app:

- **Frontend**: React UI where you paste a message and get a rewritten version + scores + tone variants.
- **Backend**: FastAPI service that uses OpenAI to (1) detect missing context fields and (2) generate the final message.

<img src="screenshot.png"/>

---

## 🌐 **Live Demo:** https://ai-writewise.vercel.app/

## ✨ Features

- **One‑click message improvement** (paste → generate)
- **Smart follow‑up questions** when important details are missing
- **Generated output includes**:
  - Polished main message
  - **Tone variants**: Formal, Friendly, Confident
  - **Scores** (1–10): clarity, professionalism, confidence, impact
  - Quick improvement suggestions
- **Copy to clipboard** for any output variant

---

## 🧱 Tech Stack

- **Frontend**: React (Vite) + CSS/Tailwind-style utility classes
- **Backend**: FastAPI + Uvicorn
- **AI**: OpenAI Chat Completions (JSON mode)

---

## 📁 Project Structure

- `src/` — React frontend
- `backend/` — FastAPI backend (`main.py`, `.env`, `requirements.txt`)

---

## ✅ Requirements

- Node.js (recommended: 18+)
- Python (recommended: 3.10+)

---

## 🔐 Environment Variables

Create `backend/.env`:

```env
OPENAI_API_KEY=your_openai_api_key_here
ENV=local
```
