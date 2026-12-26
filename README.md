# Asa Odası

Şekil çizerek büyü yapılan 3D oda. Fare, parmak ya da kamerada el hareketiyle çalışır. Three.js ile yapıldı.

Canlı: https://asa-odasi.vercel.app

Harry Potter temalı, ücretsiz ve reklamsız bir hayran projesidir. Marka hakları sahiplerine aittir, resmi bir bağlantısı yoktur. Büyü verisi HP-API'den gelir.

El takibi MediaPipe ile tarayıcıda yapılır. Gerekli dosyalar `el/` klasöründe.

## Derleme

```bash
npm install
npm run build
```

Kaynak kod `kaynak/` içinde, derlenen dosya `app.js`. Yerelde denemek için klasörde `python3 -m http.server` çalıştır.
