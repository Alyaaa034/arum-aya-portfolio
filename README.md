# Arum Aliya Anjani | Portfolio

## Bahasa Indonesia

Website portofolio pribadi yang menampilkan profil, keahlian, pengalaman, dan proyek pengembangan aplikasi. Pengalih bahasa Indonesia dan Inggris tersedia untuk konten yang telah diterjemahkan. Situs ini dibuat sebagai website statis menggunakan HTML, CSS, dan JavaScript.

### Fitur

- Pengalih bahasa Indonesia dan Inggris untuk konten yang telah diterjemahkan
- Tema terang dan gelap
- Tampilan responsif untuk desktop dan perangkat seluler
- Halaman detail proyek dengan alur, fitur, teknologi, dan galeri
- Animasi dan interaksi antarmuka
- Guestbook untuk komentar pengunjung menggunakan Supabase
- Playlist Spotify yang dapat diputar langsung

### Teknologi

- HTML, CSS, JavaScript
- Supabase REST API untuk guestbook
- Google Fonts dan Devicon
- Spotify Embed

### Menjalankan secara lokal

Tidak perlu memasang dependensi. Dengan Python 3, jalankan server statis dari folder proyek:

```bash
py -m http.server 8000
```

Di macOS atau Linux, gunakan `python3 -m http.server 8000`. Kemudian buka <http://localhost:8000>. Alternatifnya, buka folder ini di VS Code dan gunakan ekstensi Live Server.

### Konfigurasi guestbook

Guestbook memerlukan proyek Supabase. Sesuaikan URL REST API dan anon/publishable key pada `js/supabase-config.js`, lalu jalankan `supabase/portfolio-comments.sql` melalui SQL Editor Supabase. Jangan pernah menaruh service-role key di kode frontend.

### Struktur utama

| File atau folder | Keterangan |
| --- | --- |
| `index.html` | Halaman utama portofolio |
| `project.html` | Kerangka halaman detail proyek |
| `css/style.css` | Gaya dan tata letak situs |
| `js/projects-data.js` | Data proyek dan kontennya |
| `js/project-detail.js` | Render dan interaksi halaman detail proyek |
| `js/script.js` | Interaksi halaman dan guestbook |
| `js/localization.js` | Teks terjemahan dan pergantian bahasa |
| `js/theme.js` | Pengaturan tema terang dan gelap |
| `js/site-effects.js` | Efek dan animasi situs |
| `js/supabase-config.js` | Konfigurasi koneksi guestbook |
| `supabase/portfolio-comments.sql` | Skema dan kebijakan akses guestbook |
| `assets/images/` | Foto profil |
| `assets/` | Gambar, dokumen, sertifikat, dan aset proyek |

### Deploy

Situs ini tidak memerlukan proses build. Untuk menerbitkannya melalui GitHub Pages, pilih branch dan folder root proyek sebagai sumber publikasi.

## English

A personal portfolio website showcasing my profile, skills, experience, and application development projects. An Indonesian and English language toggle is available for translated content. It is a static website built with HTML, CSS, and JavaScript.

### Features

- Indonesian and English language toggle for translated content
- Light and dark themes
- Responsive layout for desktop and mobile
- Project detail pages with workflows, features, technologies, and galleries
- Interface animations and interactions
- A Supabase-powered guestbook
- An embedded Spotify playlist

### Tech stack

- HTML, CSS, and JavaScript
- Supabase REST API for the guestbook
- Google Fonts and Devicon
- Spotify Embed

### Run locally

No dependencies need to be installed. With Python 3, start a static server from the project directory:

```bash
py -m http.server 8000
```

On macOS or Linux, use `python3 -m http.server 8000`. Then open <http://localhost:8000>. Alternatively, open the folder in VS Code and use the Live Server extension.

### Guestbook setup

The guestbook requires a Supabase project. Set the REST API URL and anon/publishable key in `js/supabase-config.js`, then run `supabase/portfolio-comments.sql` in the Supabase SQL Editor. Never put a service-role key in frontend code.

### Deployment

No build step is required. To publish with GitHub Pages, select the branch and the project root folder as the publishing source.
