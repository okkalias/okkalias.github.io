# OKKALI A.Ş. — kurumsal vitrin

React, TypeScript, Vite, Tailwind CSS v4, Framer Motion ve Lenis.

    npm install
    npm run dev
    npm run build   # çıktı: dist/

## GitHub Pages'te yayın

1. Bu klasörün içeriğini bir depoya, `main` dalına gönderin (gizli `.github` klasörü dahil).
2. Depoda Settings > Pages > Source altında **GitHub Actions** seçin.
3. Bundan sonra `main` dalına her gönderim siteyi kendiliğinden derleyip yayınlar (`.github/workflows/yayin.yml`).
4. Kendi alan adınız için Settings > Pages > Custom domain alanını doldurun, alan adı firmasında DNS kayıtlarını girin, sonra Enforce HTTPS'i açın ve iş akışını bir kez yeniden çalıştırın.

Başka bir yerde yayınlamak için derleme komutu `npm run build`, çıktı klasörü `dist`. Bu durumda `.env` içindeki `VITE_SITE_URL` alanına sitenin adresini yazın; paylaşım kartının görseli buna bağlıdır. GitHub Pages'te bu adres kendiliğinden dolar.

E-posta adresi belli olunca `src/data/areas.ts` içindeki `contact.email` alanına yazın; iletişim bölümünde kendiliğinden görünür.

## Nerede ne var

- Faaliyet metinleri ve görselleri: `src/data/areas.ts`
- Renk ve tipografi değişkenleri: `src/index.css` içindeki `@theme`
- Amblem: `src/components/Logo.tsx` ve `public/logo.svg` (150 px görselden yeniden çizildi; elinizde özgün vektör varsa onunla değiştirin)
- Konum krokisi elle çizilmiş bir şemadır, ölçekli harita değildir (`Location.tsx`).
- Girişteki amblem: `src/components/HeroEmblem.tsx`, animasyonu `src/index.css` (`.herokol`). Fotoğraf geçişi: `src/photoSwap.ts`. Sıvı cam yüzeyler: `src/glass.ts`. Menüdeki kayan vurgu: `src/navPill.ts`.
- Görseller: `public/img`. Alan görselleri Unsplash stok fotoğraflarıdır (Unsplash License, https://unsplash.com/license); OKKALI A.Ş. projesi değildir:
  - emlak: https://unsplash.com/photos/4453DIQWtsQ (soldaki gökyüzü genişletildi)
  - insaat: https://unsplash.com/photos/a7xke_rxZRs
  - mimarlik: https://unsplash.com/photos/vIbxvHj9m9g
  - otomotiv: https://unsplash.com/photos/K8ZtyTUCuPI
  - sigorta: https://unsplash.com/photos/doplSDELX7E
