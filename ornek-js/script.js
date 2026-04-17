/* ===== BÖLÜM 1 ===== */
let bolum1_urunler = ["Elma", "Armut", "Kiraz"];
const bolum1_ekstra = ["Muz", "Portakal", "Çilek", "Üzüm", "Karpuz"];
let bolum1_i = 0;
const bolum1_liste = document.querySelector("#bolum1-liste");

function bolum1_ciz() {
  bolum1_liste.innerHTML = "";
  bolum1_urunler.forEach((urun) => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = urun;
    bolum1_liste.appendChild(div);
  });
}

function bolum1_ekle() {
  if (bolum1_i < bolum1_ekstra.length) {
    bolum1_urunler.push(bolum1_ekstra[bolum1_i++]);
    bolum1_ciz();
  }
}

function bolum1_sifirla() {
  bolum1_urunler = ["Elma", "Armut", "Kiraz"];
  bolum1_i = 0;
  bolum1_ciz();
}

bolum1_ciz();

/* ===== BÖLÜM 2 ===== */
const bolum2_urunler = ["Ekmek", "Süt", "Peynir"];
const bolum2_ekstra = ["Yumurta", "Domates", "Salatalık"];
let bolum2_i = 0;
const cikti = document.querySelector("#cikti");
const bolum2_diziBox = document.querySelector("#bolum2-dizi");

function bolum2_goster() {
  bolum2_diziBox.textContent = "urunler = " + JSON.stringify(bolum2_urunler);
}

function yaz(satir) {
  cikti.textContent += satir + "\n";
  console.log(satir);
}

function bolum2_for() {
  yaz("--- for ---");
  for (let i = 0; i < bolum2_urunler.length; i++) {
    yaz(i + " → " + bolum2_urunler[i]);
  }
}

function bolum2_forEach() {
  yaz("--- forEach ---");
  bolum2_urunler.forEach((urun, i) => yaz(i + " → " + urun));
}

function bolum2_ekle() {
  if (bolum2_i < bolum2_ekstra.length) {
    bolum2_urunler.push(bolum2_ekstra[bolum2_i++]);
    bolum2_goster();
  }
}

function bolum2_temizle() {
  cikti.textContent = "";
}

bolum2_goster();

/* ===== BÖLÜM 3 ===== */
const bolum3_urunler = ["Kitap", "Kalem", "Defter"];
const bolum3_ekstra = ["Silgi", "Cetvel", "Makas"];
let bolum3_i = 0;
const liste = document.querySelector("#liste");

function bolum3_ciz() {
  liste.innerHTML = "";
  bolum3_urunler.forEach((urun) => {
    const li = document.createElement("li");
    li.textContent = urun;
    liste.appendChild(li);
  });
}

function bolum3_ekle() {
  if (bolum3_i < bolum3_ekstra.length) {
    bolum3_urunler.push(bolum3_ekstra[bolum3_i]);
    bolum3_i++;
    bolum3_ciz();
  }
}

function bolum3_bosalt() {
  bolum3_urunler.length = 0;
  bolum3_ciz();
}

bolum3_ciz();

/* ===== BÖLÜM 4 — Mini proje ===== */
const alisveris = [];
const input = document.querySelector("#alisveris-input");
const ekleBtn = document.querySelector("#alisveris-ekle");
const alisverisUl = document.querySelector("#alisveris");

function alisveris_ciz() {
  alisverisUl.innerHTML = "";
  if (alisveris.length === 0) {
    const bos = document.createElement("div");
    bos.className = "empty";
    bos.textContent = "Liste boş. Yukarıdan ekle 👆";
    alisverisUl.appendChild(bos);
    return;
  }
  alisveris.forEach((urun, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = urun;
    const silBtn = document.createElement("button");
    silBtn.textContent = "Sil";
    silBtn.className = "danger";
    silBtn.addEventListener("click", () => {
      alisveris.splice(i, 1);
      alisveris_ciz();
    });
    li.appendChild(span);
    li.appendChild(silBtn);
    alisverisUl.appendChild(li);
  });
}

function alisveris_ekle() {
  const deger = input.value.trim();
  if (deger === "") return;
  alisveris.push(deger);
  input.value = "";
  input.focus();
  alisveris_ciz();
}

ekleBtn.addEventListener("click", alisveris_ekle);

input.addEventListener("keydown", (e) => { if (e.key === "Enter") alisveris_ekle(); });

alisveris_ciz();
