# Afjri Agent — AI Office 3D

Kantor virtual 3D untuk perusahaan **Afjri Agent**.

## Fitur

- **Ruangan CEO** khusus (kamu)
- Karyawan:
  - **Raka** — UI Designer
  - **Dimas** — System Engineer
  - **Salsa** — Content Researcher (cari konten viral)
  - **Bima** — Frontend Developer
- Chat AI pakai **Groq** (gratis)
- Musik langsung dari **YouTube**
- Standup Meeting
- Agent jalan-jalan di kantor

## Cara Pakai

1. Extract / upload folder ini
2. Jalankan local server:

```bash
python -m http.server 8080
```

3. Buka http://localhost:8080

### Aktifkan Chat AI (Gratis)

1. Buka https://console.groq.com
2. Buat akun → buat API Key
3. Klik ⚙️ Settings di pojok kanan atas
4. Paste API Key → Simpan

Sekarang chat dengan karyawan akan dijawab AI sungguhan.

### Musik

Klik 🎵 → pilih preset Lofi / Coding Music, atau paste link YouTube apa saja.

## Deploy ke Vercel

1. Extract folder
2. Drag & drop folder ke vercel.com
3. Selesai

## Tech

- Three.js
- Vanilla JS
- Groq API (Llama 3.3)
- YouTube Embed
