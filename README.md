# 🎨 Nuralyf Group — Design Hub

> **UI that never looks templated.**  
> Platform studio desain *full-stack* berbasis arsitektur **Vercel Multi-Service (Next.js + FastAPI)** dan **Gemini AI** untuk merancang komponen React/Tailwind, artifact HTML interaktif, poster vektor SVG/PNG, seni generatif p5.js, design system, hingga animasi stiker Slack.

🌐 **Live Demo:** [https://nuralyf-design-hub-1vq7.vercel.app/](https://nuralyf-design-hub-1vq7.vercel.app/)

---

## ✨ Fitur Utama (6 Modul Aktif)

| Modul | Route | Fungsi Utama |
| :--- | :--- | :--- |
| **Frontend Design** | `/frontend-design` | Bold React + Tailwind UI generator dengan arah visual & palet warna |
| **Web Artifacts** | `/web-artifacts` | Standalone HTML artifact bergaya shadcn/ui lengkap dengan *live iframe preview* |
| **Canvas Design** | `/canvas-design` | Poster & artwork vektor SVG dengan tombol download **SVG** dan **PNG** |
| **Algorithmic Art** | `/algorithmic-art` | Generative p5.js sketch generator dengan *live canvas preview* & tombol restart |
| **UI/UX Pro Max** | `/ui-ux-pro-max` | Design-system intel: color tokens, typography pairing, UX guidelines, & `@theme` Tailwind |
| **Slack GIF** | `/slack-gif` | Animated SVG emoji/sticker 128×128px looping untuk reaksi Slack |

---

## 🏗️ Arsitektur & Tech Stack

* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
* **Backend:** Python, FastAPI, Pydantic
* **AI Orchestrator:** Google GenAI SDK (`gemini-3.5-flash-lite`) dengan *Structured JSON Output* & *Graceful Fallback*
* **Deployment:** Vercel Multi-Service (`vercel.json` routing `/api/(.*)` → FastAPI & `/(.*)` → Next.js)

---

## 📁 Struktur Proyek

```text
nuralyf-design-hub/
├── backend/
│   └── app/
│       ├── main.py
│       ├── agents/          # Logika Gemini AI untuk 6 modul
│       └── schemas/         # Validasi Pydantic request/response
├── frontend/
│   └── src/app/
│       ├── page.tsx         # Halaman utama Design Hub
│       ├── frontend-design/
│       ├── web-artifacts/
│       ├── canvas-design/
│       ├── algorithmic-art/
│       ├── ui-ux-pro-max/
│       └── slack-gif/
├── requirements.txt
└── vercel.json              # Konfigurasi Vercel Multi-Service
```

---

## 🚀 Menjalankan Secara Lokal

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r ../requirements.txt
uvicorn app.main:app --reload
```
Tambahkan file `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Tambahkan file `frontend/.env.local`:
```env
NEXT_PUBLIC_API_BASE=[http://127.0.0.1:8000](http://127.0.0.1:8000)
```

Buka **`http://localhost:3000`** di browser.

---

## 📦 Deployment (Vercel)

Proyek ini menggunakan **Vercel Multi-Service** melalui `vercel.json`.  
Pastikan environment variable **`GEMINI_API_KEY`** sudah ditambahkan di **Project Settings → Environment Variables** di Vercel agar seluruh modul menggunakan Gemini AI secara langsung.

---

Built for **Nuralyf Group** · Department 02 / 07 — Design
