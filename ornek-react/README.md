# React Key Gizemi — Ders Örneği

Bir Vite + React projesi. s6-photogram ile aynı yapı.

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır.

## Yapı

```
src/
├── main.jsx              # React'i root'a bağlar
├── App.jsx               # Tüm bölümleri bir araya getirir
├── App.css               # Stiller
├── sampleData.js         # Demo verileri
└── components/
    ├── Post.jsx              # Bölüm 1 — props.key undefined demosu
    ├── ReconcilerPanels.jsx  # Bölüm 2 — 3 panel (key yok / index / id)
    ├── Photogram.jsx         # Bölüm 3 — alkış, tek render
    └── UserResetDemo.jsx     # Bölüm 4 — key ile component reset
```

## Ders akışı için

Eğitmen notu: `../react-notu.html`
