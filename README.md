<div align="center">

<img src="./public/favicon.svg" alt="NKNVERSE Orbital Emblem" width="68" height="68" />

# NKN<span style="color:#35C8FF">VERSE</span>

**One Universe. Endless Creations.**  
*A Digital Universe of Creativity, Ideas, and Experiences — An Ecosystem by [Nafeka Kreasi Nusantara](https://nafeka.my.id/).*

<br />

[![Astro](https://img.shields.io/badge/Astro-7.4.1_SSR-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_%26_Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Steam API](https://img.shields.io/badge/Steam_Store-Auto_Import-1B2838?style=for-the-badge&logo=steam&logoColor=white)](https://store.steampowered.com/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A522.0.0-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

<br />

[NKNVERSE Portal](/) · [Journal](/journal) · [Projects](/projects) · [GameVault](/gamevault) · [Creator](/creator) · [Nafeka Ecosystem](https://nafeka.my.id/)

</div>

---

## Tentang NKNVERSE

**NKNVERSE** merupakan singkatan kreatif dari **Nafeka Kreasi Nusantara (`NKN`)** dan **Universe (`VERSE`)** — sebuah ekosistem digital multifungsi yang menyatukan karya produk, publikasi editorial, identitas kreator, serta pengalaman interaktif dalam satu semesta yang saling terhubung.

Dibangun di atas **Astro 7 SSR (`@astrojs/node`)**, **Tailwind CSS v4**, **TypeScript**, dan **Firebase (Cloud Firestore + Firebase Authentication)** dengan arah visual **Futuristic Digital Universe**, desain editorial premium, sistem orbit interaktif, serta koreografi animasi berbeda pada setiap bagian halaman.

---

## Empat Dimensi Utama

| Dimensi | Rute | Deskripsi |
| :--- | :--- | :--- |
| **Journal** | `/journal` · `/journal/[slug]` | Pusat publikasi dan cerita (evolusi dari *KataKode*) dengan *Featured Story*, filter kategori, pencarian real-time, estimasi waktu baca, parser Markdown-lite, tautan penulis langsung ke profil `/creator?c=[id]`, serta rekomendasi artikel terkait. |
| **Projects** | `/projects` · `/project/[slug]` | Etalase portofolio dan arsip karya digital dengan status siklus hidup (`Archived`, `Completed`, `Concept`, `In Development`), galeri screenshot, sorotan pengembangan, serta filter kategori & status. |
| **GameVault** | `/gamevault` | *Digital Playground* dengan **Steam Store Style Detail Modal** (layout 2 kolom: deskripsi lengkap, developer, publisher, tanggal rilis, poster 2:3, banner 16:9, spesifikasi sistem Minimum & Recommended, filter multi-genre, serta tombol **View on Steam** & **Download / Play**). |
| **Creator** | `/creator` · `/creator?c=[id]` | Halaman direktori **Multi-Creator** dengan bar pilihan nama creator tepat di atas detail profil — menampilkan foto, peran, lokasi, tautan GitHub/Website, headline editorial, biografi, perjalanan kreatif, keahlian, minat personal, dan karya pilihan yang dikelola secara dinamis melalui Studio Console. |

> Rute lama `/blog/*` dan `/owner` otomatis diarahkan (`301 Redirect`) menuju `/journal/*` dan `/creator` demi menjaga kompatibilitas tautan.

---

## Studio Console (`/admin`)

Panel manajemen terpadu yang hanya dapat diakses melalui **Firebase Authentication (Email & Password + Email Verified)**:

- **Auto-Import Steam Store API (`GET /api/steam-app`)** — Di tab **GameVault**, admin dapat mencari judul game, memasukkan App ID, atau menempelkan URL Steam Store untuk menarik otomatis judul, slug, multi-genre, deskripsi lengkap, developer, publisher, tanggal rilis, poster vertical 2:3, banner 16:9, link Steam, serta spesifikasi sistem **Minimum & Recommended** — admin hanya perlu memasukkan **Link Download** eksternal.
- **Multi-Genre Manager** — Dukungan memilih banyak genre sekaligus untuk setiap game serta menambahkan genre baru secara dinamis.
- **Manajemen Projects, Journal & GameVault (CRUD Penuh)** — Tambah, sunting, atur status visibilitas (`published` / `draft`), tandai `featured`, dan hapus entri secara real-time ke Cloud Firestore. Pada form **Journal**, kolom **Penulis** otomatis menampilkan pilihan nama dari data **Creator** yang tersimpan (sinkron secara real-time).
- **Upload Gambar Terproteksi (`POST /api/upload-cover`)** — Mendukung *drag-and-drop*, kompresi otomatis di browser, verifikasi token ID Firebase admin, validasi *magic bytes* (`PNG`, `JPG`, `WebP` maks. 5 MB), dan penyajian publik melalui `GET` / `HEAD /api/covers/[filename]`.
- **Multi-Creator Manager** — Pengelolaan banyak profil kreator pada koleksi `/creatorProfile/{profileId}`: tambah creator baru dengan ID/slug otomatis, cari & sunting detail profil (foto, nama, peran, lokasi, GitHub & Website opsional, headline, biografi, perjalanan kreatif, keahlian, minat) dengan pratinjau kartu langsung, serta hapus profil creator secara individual.
- **Database Reset / Hapus Semua Data** — Aksi pembersihan terautentikasi di workspace admin untuk mengosongkan seluruh koleksi Firestore (Projects, Journal, GameVault, dan seluruh profil Creator) beserta file cover terunggah di server.

---

## Daftar File Penting (Panduan Download Terpisah & Deployment)

Gunakan daftar ini jika Anda mengunduh atau memindahkan file ke server produksi secara terpisah:

### 1. File Secret & Runtime Data (Tidak Masuk Git / Wajib Dipindah Manual)
File berikut otomatis dilindungi oleh `.gitignore` agar kredensial tidak pernah bocor ke repository publik. Simpan dan salin secara terpisah ke server Anda:

| File / Folder | Fungsi & Keterangan |
| :--- | :--- |
| `firebase-applet-config.json` | Konfigurasi proyek Firebase (API Key, Project ID, Auth Domain, App ID, Database ID). **Wajib ada** di server *kecuali* Anda mengisi semua variabel `PUBLIC_FIREBASE_*` di `.env`. |
| `.env` | Variabel environment lokal/produksi (disalin dari `.env.example`, berisi `PUBLIC_SITE_URL` dan/atau variabel `PUBLIC_FIREBASE_*`). |
| `data/uploads/covers/` | Folder penyimpanan gambar cover/poster/banner yang pernah diunggah lewat fitur Upload Admin (diabaikan oleh `.gitignore`). |

### 2. File Inti Aplikasi (Wajib Ada untuk Build & Menjalankan Server)

| File / Folder | Fungsi & Keterangan |
| :--- | :--- |
| `package.json` & `bun.lock` | Daftar dependensi, versi paket, dan skrip `dev` / `build` / `start`. |
| `astro.config.mjs` | Konfigurasi Astro 7 SSR (`@astrojs/node`), Tailwind v4, dan `@astrojs/sitemap`. |
| `tsconfig.json` | Konfigurasi TypeScript proyek. |
| `.env.example` & `.gitignore` | Template variabel environment dan daftar proteksi file rahasia Git. |
| `firebase-blueprint.json` | Definisi skema entitas & koleksi Firestore proyek. |
| `firestore.rules` | Aturan keamanan produksi Cloud Firestore (wajib dideploy ke Firebase Console). |
| `public/` | Aset statis publik (`favicon.svg`, `favicon.ico`, `og-image.png`, `robots.txt`). |
| `src/` | **Seluruh kode sumber aplikasi** (pages, API routes, components, layouts, lib, data, styles, assets). |

### 3. File Pendukung / Opsional (Tidak Dibutuhkan saat Runtime Produksi)

| File | Keterangan |
| :--- | :--- |
| `eslint.config.mjs` & `firestore.rules.test.ts` | Digunakan hanya untuk audit keamanan aturan Firestore saat pengembangan. |
| `security_spec.md` & `AGENTS.md` | Catatan spesifikasi dan panduan pengembangan internal. |
| `DRAFT_firestore.rules` & `astro.config.mjs.backup` | Arsip draf/backup pengembangan (otomatis diabaikan oleh `.gitignore`). |

---

## Arsitektur Beranda & Sistem Gerak

Halaman utama (`/`) dirancang sebagai pintu gerbang eksplorasi ekosistem dengan **identitas animasi yang berbeda pada tiap bagian**:

1. **Hero Section (`OrbitalUniverse`)** — Sistem orbit 3D abstrak dengan partikel kosmik, node dimensi melayang, respons paralaks kursor, serta stagger tipografi.
2. **01 · Featured Discoveries** — Kartu sorotan lintas dimensi (*Projects*, *Journal*, *GameVault*) dengan animasi *split horizontal converge*.
3. **02 · Explore the Universe** — Empat kartu portal dimensi (*Journal*, *Projects*, *GameVault*, *Creator*) dengan efek lipatan perspektif 3D dan *top-beam hover*.
4. **03 · Featured Projects** — Garis ekspansi gradien dan kartu proyek unggulan dengan transisi *architectural skew glide*.
5. **04 · Latest Stories** — Publikasi terbaru dari NKNVERSE Journal dengan efek bukaan tirai majalah (*curtain wipe*).
6. **05 · Featured Games** — Poster vertikal pilihan dari GameVault dengan efek tumpukan kartu *spring deck pop*.
7. **06 · About NKNVERSE** — Narasi filosofi *Discover · Create · Experience* dengan animasi *counter-drift* dan *focus-blur materialize*.
8. **07 · Nafeka Endorsement & Footer** — Kartu afiliasi induk *Nafeka Kreasi Nusantara* dengan efek *portal bloom*, diikuti gelombang kolom Footer dan salin email cepat.

Semua animasi bersifat *progressive-enhanced* dan menghormati pengaturan sistem `prefers-reduced-motion: reduce`.

---

## Identitas Visual & Palet Warna

| Token | Hex | Peran |
| :--- | :--- | :--- |
| **Midnight Navy** | `#0B1020` | Latar utama semesta gelap |
| **Deep Space** | `#121A2B` | Permukaan kartu, modal, dan panel editorial |
| **Electric Violet** | `#635BFF` | Aksen primer interaktif & tombol utama |
| **Cyber Blue** | `#35C8FF` | Aksen sekunder kosmik, penanda indeks, dan highlight |
| **Soft White** | `#E9F1FF` | Tipografi judul dan teks kontras utama |
| **Muted Gray** | `#9CA9BD` | Teks pendukung dan metadata |

**Tipografi:** `Sora` (Heading) · `Manrope` (Body) · `JetBrains Mono` (Metadata & Indeks).

---

## Skema Data Firestore & Keamanan

Mengacu pada `firebase-blueprint.json` dan `firestore.rules` (lolos audit `@firebase/eslint-plugin-security-rules`):

| Koleksi | Kegunaan | Akses Publik | Akses Tulis |
| :--- | :--- | :--- | :--- |
| `/projects/{slug}` | Proyek showcase & arsip karya | Hanya `status == 'published'` | Admin terverifikasi |
| `/articles/{slug}` | Artikel & cerita NKNVERSE Journal | Hanya `status == 'published'` | Admin terverifikasi |
| `/games/{slug}` | Katalog poster, banner, spek PC & tautan GameVault | Hanya `status == 'published'` | Admin terverifikasi |
| `/creatorProfile/{profileId}` | Profil publik para kreator untuk `/creator` & daftar penulis Journal | Publik (`get` & `list` dengan `displayName > ''`) | Admin terverifikasi |
| `/admins/{uid}` | Registri role administrator tambahan | Tidak publik | Bootstrap admin |

---

## Struktur Direktori

```text
├── public/                              # Favicon SVG/ICO, og-image.png, robots.txt
├── src/
│   ├── assets/images/                   # Aset visual editorial & dimensi NKNVERSE
│   ├── components/
│   │   ├── AboutNknverseSection.astro   # Bagian filosofi Discover · Create · Experience
│   │   ├── AdminArticlesPanel.astro     # Modul CMS Journal di /admin (penulis tersinkron dari Creator)
│   │   ├── AdminCreatorPanel.astro      # Modul manajemen Multi-Creator (tambah, edit, hapus) di /admin
│   │   ├── AdminGamesPanel.astro        # Modul CMS GameVault + Auto-Import Steam API
│   │   ├── ArticleCard.astro            # Kartu artikel editorial
│   │   ├── ExploreUniverse.astro        # Empat dimensi utama NKNVERSE
│   │   ├── FeaturedDiscoveries.astro    # Sorotan kurasi lintas dimensi di beranda
│   │   ├── FeaturedGames.astro          # Poster GameVault unggulan di beranda
│   │   ├── FeaturedProjects.astro       # Proyek unggulan di beranda
│   │   ├── Footer.astro                 # Navigasi footer, kontak & ekosistem
│   │   ├── Hero.astro                   # Hero beranda NKNVERSE
│   │   ├── LatestStories.astro          # Cerita terbaru Journal di beranda
│   │   ├── NafekaEndorsement.astro      # Endorsement Nafeka Kreasi Nusantara
│   │   ├── Navbar.astro                 # Navigasi global & Command Search (⌘K)
│   │   ├── NknverseLogo.astro           # Identitas logo geometris orbital NKNVERSE
│   │   ├── OrbitalUniverse.astro        # Visual orbit 3D interaktif & partikel canvas
│   │   ├── ProjectCard.astro            # Kartu proyek & lencana status siklus hidup
│   │   └── ShareButtons.astro           # Panel berbagi media sosial
│   ├── data/
│   │   ├── articles.ts                  # Tipe Article, parser Markdown-lite & batasan
│   │   ├── creator.ts                   # Tipe CreatorProfile (multi-creator) & batasan field
│   │   ├── games.ts                     # Tipe Game, multi-genre, spek PC & batasan field
│   │   └── projects.ts                  # Tipe Project, status metadata & batasan field
│   ├── layouts/
│   │   └── BaseLayout.astro             # HTML shell, SEO meta, JSON-LD & motion observer
│   ├── lib/
│   │   ├── articles.ts                  # Query & mutasi Firestore untuk Journal
│   │   ├── cover-storage.ts             # Validasi magic bytes, auth server & path upload
│   │   ├── creator.ts                   # Query & mutasi Firestore untuk manajemen Multi-Creator
│   │   ├── firebase-config.ts           # Resolver konfigurasi client Firebase (file/env/meta)
│   │   ├── firebase-server-config.ts    # Resolver konfigurasi server Firebase (file/.env)
│   │   ├── firebase.ts                  # Inisialisasi Firebase SDK, Firestore & Auth
│   │   ├── games.ts                     # Query & mutasi Firestore untuk GameVault
│   │   └── projects.ts                  # Query & mutasi Firestore untuk Projects
│   ├── pages/
│   │   ├── index.astro                  # Beranda utama NKNVERSE
│   │   ├── about.astro                  # Halaman About NKNVERSE
│   │   ├── contact.astro                # Halaman kontak & inquiry kolaborasi
│   │   ├── creator.astro                # Halaman direktori & profil Multi-Creator (?c=[id])
│   │   ├── gamevault.astro              # Galeri GameVault & modal detail ala Steam Store
│   │   ├── admin.astro                  # NKNVERSE Studio Console
│   │   ├── owner.astro                  # 301 Redirect ke /creator
│   │   ├── blog/                        # 301 Redirect ke /journal
│   │   ├── journal/                     # Feed Journal (/journal) & pembaca (/journal/[slug])
│   │   ├── projects/                    # Katalog interaktif (/projects)
│   │   ├── project/                     # Detail proyek SSR (/project/[slug])
│   │   └── api/
│   │       ├── steam-app.ts             # Proxy API terautentikasi ke Steam Store API
│   │       ├── search.json.ts           # Indeks pencarian global lintas koleksi
│   │       ├── upload-cover.ts          # Endpoint POST upload gambar terautentikasi
│   │       ├── purge-covers.ts          # Endpoint POST pembersihan file cover terautentikasi
│   │       └── covers/[filename].ts     # Penyaji gambar cover GET/HEAD publik
│   └── styles/
│       └── global.css                   # Entry Tailwind v4, palet & mesin animasi CSS
├── .env.example                         # Template variabel environment produksi
├── .gitignore                           # Proteksi file secret, cache & data upload lokal
├── astro.config.mjs                     # Konfigurasi Astro SSR, Node adapter & sitemap
├── eslint.config.mjs                    # Konfigurasi audit keamanan Firestore Rules
├── firebase-blueprint.json              # Skema entitas & struktur koleksi Firestore
├── firestore.rules                      # Aturan keamanan produksi Cloud Firestore
└── package.json                         # Dependensi dan skrip perintah
```

---

## Memulai Pengembangan & Deployment Server

### Prasyarat
- **Node.js** `>= 22.0.0`
- Proyek **Firebase** dengan **Cloud Firestore** dan **Firebase Authentication (Email/Password)** aktif

### 1. Instal Dependensi

```bash
npm install
```

### 2. Konfigurasi Firebase & Environment

Pilih salah satu metode berikut (keduanya diabaikan oleh `.gitignore`):
- **Opsi A:** Letakkan berkas `firebase-applet-config.json` di root proyek.
- **Opsi B:** Salin `.env.example` menjadi `.env` lalu isi variabel `PUBLIC_FIREBASE_*`:

```bash
cp .env.example .env
```

### 3. Menjalankan di Lokal atau Server Produksi

```bash
# Mode pengembangan (http://localhost:3000)
npm run dev

# Build & jalankan produksi (Port 3000)
npm run build
npm run start
```

---

## Daftar Skrip

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Astro SSR di `0.0.0.0:3000` |
| `npm run build` | Membangun aplikasi SSR produksi (`dist/server` & `dist/client`) beserta sitemap |
| `npm run start` | Menjalankan server produksi Node.js pada port `3000` |
| `npm run preview` | Menjalankan preview lokal hasil build produksi Astro |
| `npm run lint` | Menjalankan `astro check` untuk validasi tipe & template di seluruh proyek |

---

<div align="center">

**NKNVERSE** — *One Universe. Endless Creations.*  
<sub>An Ecosystem by **Nafeka Kreasi Nusantara** · [nafeka.my.id](https://nafeka.my.id/) · [mainkode4@gmail.com](mailto:mainkode4@gmail.com)</sub>

</div>
