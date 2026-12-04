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
| **Journal** | `/journal` · `/journal/[slug]` | Pusat publikasi dan cerita (evolusi dari *KataKode*) dengan *Featured Story*, filter kategori, pencarian real-time, estimasi waktu baca, parser Markdown-lite, serta rekomendasi artikel terkait. |
| **Projects** | `/projects` · `/project/[slug]` | Etalase portofolio dan arsip karya digital dengan status siklus hidup (`Archived`, `Completed`, `Concept`, `In Development`), galeri screenshot, sorotan pengembangan, serta filter kategori & status. |
| **GameVault** | `/gamevault` | *Digital Playground* berisi kartu poster vertikal interaktif. Mengklik kartu membuka modal imersif berisi **Banner Game**, **Poster Vertikal** di tengah, serta 2 tombol utama (**Spec** menuju Steam & **Download** eksternal). |
| **Creator** | `/creator` | Halaman identitas personal, headline editorial, biografi, perjalanan kreatif, keahlian, minat personal, dan karya pilihan yang dikelola secara dinamis melalui Studio Console. |

> Rute lama `/blog/*` dan `/owner` otomatis diarahkan (`301 Redirect`) menuju `/journal/*` dan `/creator` demi menjaga kompatibilitas tautan.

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

Semua animasi bersifat *progressive-enhanced* (aman jika JavaScript nonaktif) dan menghormati pengaturan sistem `prefers-reduced-motion: reduce`.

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

## Studio Console (`/admin`)

Panel manajemen terpadu yang hanya dapat diakses melalui **Firebase Authentication (Email & Password + Email Verified)**:

- **Manajemen Projects, Journal & GameVault (CRUD Penuh)** — Tambah, sunting, atur status visibilitas (`published` / `draft`), tandai `featured`, dan hapus entri secara real-time ke Cloud Firestore.
- **Upload Gambar Terproteksi (`POST /api/upload-cover`)** — Mendukung *drag-and-drop*, kompresi otomatis di browser, verifikasi token ID Firebase admin, validasi *magic bytes* (`PNG`, `JPG`, `WebP` maks. 5 MB), dan penyajian publik melalui `GET` / `HEAD /api/covers/[filename]`.
- **Live Preview Card Simulator** — Pratinjau tampilan kartu proyek, artikel, dan profil kreator secara langsung sebelum dipublikasikan.
- **Creator Profile Editor** — Pengelolaan foto, nama, peran, headline, biografi, perjalanan kreatif, keahlian, dan minat di dokumen `/creatorProfile/main`.
- **Database Reset / Hapus Semua Data** — Aksi pembersihan terautentikasi di workspace admin untuk mengosongkan seluruh koleksi Firestore beserta file cover terunggah di server dalam satu konfirmasi aman.

---

## Global Search, SEO & Social Sharing

- **Global Command Search (`⌘K` / `Ctrl+K`)** — Modal pencarian cepat lintas koleksi melalui `GET /api/search.json` yang mencakup *Projects*, *Journal*, dan *GameVault*.
- **Dynamic Meta Tags & Open Graph** — `<title>`, `og:title`, `og:description`, `og:image`, canonical URL, `robots.txt`, serta sitemap XML otomatis (`@astrojs/sitemap`) dengan resolusi host dinamis (`x-forwarded-proto` & `x-forwarded-host`).
- **JSON-LD Structured Data** — Skema `WebSite`, `Organization`, `CollectionPage`, `CreativeWork`, `BlogPosting`, dan `ProfilePage`.
- **Social Share Buttons** — Tombol berbagi siap pakai ke WhatsApp, LinkedIn, X, Facebook, Telegram, Threads, salin tautan, serta Web Share API.

---

## Skema Data Firestore & Keamanan

Mengacu pada `firebase-blueprint.json` dan `firestore.rules` (lolos audit `@firebase/eslint-plugin-security-rules`):

| Koleksi | Kegunaan | Akses Publik | Akses Tulis |
| :--- | :--- | :--- | :--- |
| `/projects/{slug}` | Proyek showcase & arsip karya | Hanya `status == 'published'` | Admin terverifikasi |
| `/articles/{slug}` | Artikel & cerita NKNVERSE Journal | Hanya `status == 'published'` | Admin terverifikasi |
| `/games/{slug}` | Katalog poster, banner & tautan GameVault | Hanya `status == 'published'` | Admin terverifikasi |
| `/creatorProfile/main` | Dokumen tunggal profil halaman `/creator` | Read-only (`get`) | Admin terverifikasi |
| `/admins/{uid}` | Registri role administrator tambahan | Tidak publik | Bootstrap admin |

---

## Struktur Direktori

```text
├── public/                              # Favicon SVG/ICO, og-image.png, robots.txt
├── src/
│   ├── assets/images/                   # Aset visual editorial & dimensi NKNVERSE
│   ├── components/
│   │   ├── AboutNknverseSection.astro   # Bagian filosofi Discover · Create · Experience
│   │   ├── AdminArticlesPanel.astro     # Modul CMS Journal di /admin
│   │   ├── AdminCreatorPanel.astro      # Modul editor profil Creator di /admin
│   │   ├── AdminGamesPanel.astro        # Modul CMS GameVault di /admin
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
│   │   ├── creator.ts                   # Tipe CreatorProfile & batasan field
│   │   ├── games.ts                     # Tipe Game & batasan field GameVault
│   │   └── projects.ts                  # Tipe Project, status metadata & batasan field
│   ├── layouts/
│   │   └── BaseLayout.astro             # HTML shell, SEO meta, JSON-LD & motion observer
│   ├── lib/
│   │   ├── articles.ts                  # Query & mutasi Firestore untuk Journal
│   │   ├── cover-storage.ts             # Validasi magic bytes, auth server & path upload
│   │   ├── creator.ts                   # Query & mutasi Firestore untuk Creator Profile
│   │   ├── firebase.ts                  # Inisialisasi Firebase SDK, Firestore & Auth
│   │   ├── games.ts                     # Query & mutasi Firestore untuk GameVault
│   │   └── projects.ts                  # Query & mutasi Firestore untuk Projects
│   ├── pages/
│   │   ├── index.astro                  # Beranda utama NKNVERSE
│   │   ├── about.astro                  # Halaman About NKNVERSE
│   │   ├── contact.astro                # Halaman kontak & inquiry kolaborasi
│   │   ├── creator.astro                # Halaman profil Creator dinamis
│   │   ├── gamevault.astro              # Galeri GameVault & modal detail game
│   │   ├── admin.astro                  # NKNVERSE Studio Console
│   │   ├── owner.astro                  # 301 Redirect ke /creator
│   │   ├── blog/                        # 301 Redirect ke /journal
│   │   ├── journal/                     # Feed Journal (/journal) & pembaca (/journal/[slug])
│   │   ├── projects/                    # Katalog interaktif (/projects)
│   │   ├── project/                     # Detail proyek SSR (/project/[slug])
│   │   └── api/
│   │       ├── search.json.ts           # Indeks pencarian global lintas koleksi
│   │       ├── upload-cover.ts          # Endpoint POST upload gambar terautentikasi
│   │       ├── purge-covers.ts          # Endpoint POST pembersihan file cover terautentikasi
│   │       └── covers/[filename].ts     # Penyaji gambar cover GET/HEAD publik
│   └── styles/
│       └── global.css                   # Entry Tailwind v4, palet & mesin animasi CSS
├── firebase-blueprint.json              # Skema entitas & struktur koleksi Firestore
├── firestore.rules                      # Aturan keamanan produksi Cloud Firestore
├── eslint.config.mjs                    # Konfigurasi audit keamanan Firestore Rules
├── astro.config.mjs                     # Konfigurasi Astro SSR, Node adapter & sitemap
└── package.json                         # Dependensi dan skrip perintah
```

---

## Memulai Pengembangan Lokal

### Prasyarat
- **Node.js** `>= 22.0.0`
- Proyek **Firebase** dengan **Cloud Firestore** dan **Firebase Authentication (Email/Password)** aktif

### 1. Instal Dependensi

```bash
npm install
```

### 2. Konfigurasi Firebase & Environment

Pastikan berkas `firebase-applet-config.json` tersedia di root proyek (otomatis diabaikan oleh `.gitignore`), atau atur variabel opsional pada `.env` dari `.env.example`:

```bash
cp .env.example .env
```

### 3. Jalankan Server Pengembangan

```bash
npm run dev
```

Aplikasi berjalan di **`http://localhost:3000`**.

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
