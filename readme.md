# 🐾 Speaki Desktop Pet (Electron Edition)

**Speaki** adalah aplikasi desktop pet interaktif berbasis **Electron.js**.  
Dirancang untuk menemani pengguna di desktop dengan animasi halus, efek suara dinamis, serta fungsionalitas praktis sebagai **shortcut launcher aplikasi favorit**.

---

## ✨ Fitur Utama

### 🎞️ Animasi Sprite Presisi
Speaki menggunakan sprite sheet **4 × 4 grid** dan teknik **anti-bleeding offset 1px** untuk memastikan setiap frame tetap tajam dan bersih saat transisi.

### 🔊 Sistem Suara Terintegrasi (SFX)
Efek suara otomatis terpicu berdasarkan status pet:

- **Walking**: Suara langkah kaki berulang (loop)
- **Idle**: Suara napas / santai (loop)
- **Dragging**: Efek suara *yapping* saat pet diangkat
- **Tapped**: Kombinasi suara unik saat pet diklik

### 🚀 Shortcut Launcher
Pet dapat menjalankan hingga **4 aplikasi favorit**, misalnya:
- Chrome
- VS Code
- Game

Langsung melalui menu interaktif pet.

### 🖱️ Interaksi Mouse Dinamis
- **Drag & Drop**: Pindahkan pet ke posisi mana pun di layar  
- **Click-Through**: Area transparan sekitar pet tidak menghalangi klik pada jendela di belakangnya

### ⚙️ Pengaturan Lanjut
- **Autostart**: Jalankan aplikasi saat Windows mulai  
- **Global Mute**: Mematikan seluruh suara dengan satu centang  
- **Auto-Chatter**: Balon kata muncul acak dengan pesan menarik

---

## 🛠️ Instalasi & Persiapan

### 📌 Prasyarat
- Node.js (LTS direkomendasikan)
- npm (biasanya sudah terinstal bersama Node.js)

### 🧩 Cara Menginstal
1. **Clone atau simpan semua file proyek** ke dalam satu folder.
2. Buka **Terminal / Command Prompt** di folder tersebut.
3. Instal dependensi Electron:

```bash
npm install electron --save-dev

