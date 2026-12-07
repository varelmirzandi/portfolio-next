# Portfolio Website Source (`portfolio-next`)

Kode sumber aplikasi *web* portofolio personal yang dibangun menggunakan **Next.js**, **React**, **TypeScript**, dan **Tailwind CSS**, serta dikonfigurasi untuk *static export* (`output: "export"`) ke repositori GitHub Pages (`varelmirzandi.github.io`).

## Struktur Utama
- `src/app/` — *Layout*, gaya global (`globals.css`), dan halaman utama (`page.tsx`).
- `src/components/` — Komponen antarmuka portofolio (`PortfolioApp.tsx`) dan visualisasi 3D (`NetworkMesh3D.tsx`).
- `src/data/` — Data profil, proyek, sertifikasi, dan catatan teknis (`portfolio.ts`, `tmaPosts.ts`).
- `public/assets/` — Aset visual, ikon teknologi, dan sertifikat.
- `scripts/sync-portfolio.sh` — Skrip sinkronisasi hasil *build* statis (`out/`) ke direktori/repositori GitHub Pages.

## Perintah Pengembangan & Sinkronisasi
- Menjalankan mode pengembangan: `npm run dev`
- Membangun *static export*: `npm run build`
- Menjalankan *linter*: `npm run lint`
- Sinkronisasi *build* ke GitHub Pages: `npm run sync`
