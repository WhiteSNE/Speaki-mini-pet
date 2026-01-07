# ✨ Speaki Mini Pet

[![HTML](https://img.shields.io/badge/Language-HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Electron](https://img.shields.io/badge/Framework-Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![npm](https://img.shields.io/badge/Package_Manager-npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/)

> Speaki Mini Pet adalah aplikasi desktop virtual pet yang dibangun menggunakan Electron, HTML, CSS, dan JavaScript, yang bertujuan untuk menghadirkan teman digital ke desktop Anda.

---

## ✨ Fitur Utama

*   **Aplikasi Desktop Virtual Pet:** Disediakan sebagai aplikasi desktop mandiri berkat Electron, memungkinkan Speaki hidup di latar belakang atau di jendela terpisah di perangkat Anda.
*   **Antarmuka Pengguna Interaktif:** Menawarkan antarmuka visual yang menarik yang dibangun dengan HTML dan CSS, memberikan pengalaman pengguna yang menarik untuk berinteraksi dengan hewan peliharaan Anda.
*   **Logika Perilaku Pet Inti:** Mengelola perilaku, interaksi, dan status hewan peliharaan virtual melalui JavaScript, memungkinkan fitur seperti makan, bermain, atau sekadar menampilkan status hewan peliharaan.
*   **Representasi Visual yang Unik:** Menampilkan representasi visual Speaki melalui aset gambar (`speaki.png`), memberikan identitas yang berbeda dan karakter yang menawan untuk hewan peliharaan Anda.

## 🛠️ Tumpukan Teknologi

| Kategori         | Teknologi   | Catatan                                                               |
| :--------------- | :---------- | :-------------------------------------------------------------------- |
| Framework Aplikasi | Electron    | Untuk membangun aplikasi desktop lintas platform.                     |
| Markup           | HTML        | Struktur dasar antarmuka pengguna aplikasi.                           |
| Scripting Klien  | JavaScript  | Mengimplementasikan logika dan interaktivitas hewan peliharaan.       |
| Styling          | CSS         | Untuk gaya dan tata letak visual aplikasi.                            |
| Manajer Paket    | npm         | Mengelola dependensi dan skrip proyek.                                |

## 🏛️ Tinjauan Arsitektur

Speaki Mini Pet dirancang sebagai aplikasi desktop menggunakan **Electron**. Arsitektur ini memungkinkan pengembangan aplikasi desktop menggunakan teknologi web standar (HTML, CSS, JavaScript). Aplikasi ini kemungkinan besar terdiri dari:

*   **Main Process:** Sebuah proses Node.js yang mengelola siklus hidup aplikasi, berinteraksi dengan sistem operasi, dan membuat jendela browser.
*   **Renderer Process:** Setiap jendela aplikasi adalah instans Chromium, merender antarmuka pengguna menggunakan HTML, CSS, dan JavaScript. Logika inti hewan peliharaan dan interaksi pengguna akan berjalan di sini.

Pendekatan ini menyatukan kekuatan pengembangan web dengan kemampuan aplikasi desktop asli, memungkinkan pengalaman pengguna yang responsif dan familiar.

## 🚀 Memulai

Ikuti langkah-langkah ini untuk menjalankan Speaki Mini Pet di lingkungan pengembangan lokal Anda.

### Prasyarat

Pastikan Anda telah menginstal yang berikut:

*   Node.js (bersama dengan npm)

### Instalasi

1.  **Kloning repositori:**

    ```bash
    git clone https://github.com/WhiteSNE/Speaki-mini-pet.git
    cd Speaki-mini-pet
    ```

2.  **Instal dependensi:**

    ```bash
    npm install
    ```

3.  **Jalankan aplikasi:**

    ```bash
    npm start
    ```

    Ini akan meluncurkan jendela aplikasi Electron Speaki Mini Pet.

## 📂 Struktur File

```
/
├── .gitignore
├── index.html
├── main.js
├── package-lock.json
├── package.json
├── readme.md
├── speaki.png
└── style.css
```

*   `/`: Direktori root proyek.
*   `index.html`: File HTML utama yang mendefinisikan struktur antarmuka pengguna aplikasi.
*   `main.js`: File JavaScript utama yang berisi logika inti aplikasi Electron (proses utama) dan/atau logika perilaku hewan peliharaan.
*   `style.css`: File CSS untuk mengatur gaya dan tampilan aplikasi.
*   `speaki.png`: Aset gambar untuk representasi visual hewan peliharaan Speaki.
*   `package.json`: Berisi metadata proyek dan daftar dependensi.
