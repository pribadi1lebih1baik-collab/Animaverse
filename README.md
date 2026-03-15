# AnimaVerse 🎌

Platform streaming anime & donghua + baca manga/manhwa/webtoon dengan subtitle Indonesia.

## Tech Stack
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Database & Auth**: Supabase (PostgreSQL + Auth)
- **Hosting**: Vercel
- **State Management**: Zustand + TanStack Query
- **APIs**: Sanka Vollerei, Anichin, MangaDex

## Setup

### 1. Clone & Install
```bash
git clone <repo-url>
cd animaverse
npm install
```

### 2. Environment Variables
```bash
cp .env.local.example .env.local
# Isi dengan nilai dari Supabase dashboard
```

### 3. Setup Supabase
- Buat project di https://supabase.com
- Jalankan SQL dari `src/lib/supabase/schema.sql` di SQL Editor
- Aktifkan Google OAuth di Authentication > Providers
- Set redirect URL: `https://your-domain.vercel.app/auth/callback`

### 4. Run Development
```bash
npm run dev
# Buka http://localhost:3000
```

### 5. Deploy ke Vercel
```bash
npm install -g vercel
vercel --prod
# Set environment variables di Vercel Dashboard
```

## Fitur
- 🎌 Streaming anime dari 12+ sumber (subtitle Indonesia)
- 🐉 Streaming donghua (animasi China)
- 📖 Baca manga global via MangaDex API
- 📚 Baca komik lokal Indonesia
- 👤 Akun pengguna lengkap (OAuth Google)
- 📋 Watchlist & Reading list
- ⏱️ Riwayat tonton & baca
- ⭐ Rating & review
- 🔍 Pencarian lintas konten
- 📱 Responsive mobile-first

## Struktur API Routes
```
/api/anime        - List anime (ongoing/completed/popular)
/api/anime/[slug] - Detail anime
/api/anime/episode/[slug] - Stream episode
/api/anime/search - Cari anime
/api/donghua      - Donghua list
/api/donghua/[slug] - Detail donghua  
/api/manga        - Manga dari MangaDex
/api/manga/[id]   - Detail + chapter list
/api/manga/chapter/[id] - Halaman chapter
/api/comic        - Komik lokal Indonesia
/api/search       - Pencarian global
/api/user/watchlist - CRUD watchlist
/api/user/reading-list - CRUD reading list
/api/user/history - Riwayat tonton/baca
/api/user/reviews - Rating & ulasan
/api/user/profile - Profil pengguna
```

## Catatan Penting
- API Sanka Vollerei dan Anichin adalah API pihak ketiga, pastikan endpoint masih aktif
- MangaDex API adalah API resmi dan gratis
- Semua konten streaming berasal dari sumber eksternal
