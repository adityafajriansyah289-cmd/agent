# AI Office 3D

Versi sederhana dari **3D Virtual Office untuk AI Agents** (inspirasi dari Claw3D).

## Fitur

- Kantor 3D interaktif (Three.js)
- 6 AI agents dengan status (Working / Idle / Meeting)
- Klik agent → lihat detail + chat simulasi
- Tombol **Standup** → agents berkumpul di meja meeting
- Orbit camera (drag + scroll)
- Responsive UI overlay

## Cara Menjalankan

### Opsi 1: Langsung buka
Cukup buka `index.html` di browser modern (Chrome / Firefox / Edge).

> Catatan: Karena pakai ES modules + CDN, lebih baik dijalankan lewat local server.

### Opsi 2: Local Server (disarankan)

```bash
# Pakai Python
python -m http.server 8080

# atau Node
npx serve .
```

Lalu buka: http://localhost:8080

### Opsi 3: Deploy
Upload seluruh folder ini ke:
- Vercel
- Netlify
- GitHub Pages
- VPS / hosting biasa

Karena pure static (HTML + CSS + JS), tidak butuh backend.

## Kontrol

| Aksi              | Cara                  |
|-------------------|-----------------------|
| Rotate kamera     | Klik + drag           |
| Zoom              | Scroll mouse          |
| Pilih agent       | Klik agent di 3D / sidebar |
| Chat              | Ketik di panel kanan  |
| Standup meeting   | Tombol 📢 Standup     |
| Reset view        | Tombol 🔄 Reset View  |

## Customization

Edit file `main.js`:
- Array `AGENTS` → ubah nama, role, warna, task
- Posisi meja & agent
- Warna tema di `style.css`

## Tech Stack

- Three.js r170 (CDN)
- Vanilla JS (ES Modules)
- CSS modern (backdrop-filter, dll)

---

Dibuat sebagai demo sederhana.  
Bukan full clone Claw3D (yang butuh Next.js + WebSocket + gateway AI).
