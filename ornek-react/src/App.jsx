import Post from "./components/Post.jsx";
import { posts1 } from "./sampleData.js";

export default function App() {
  return (
    <>
      <h1>React Key Gizemi</h1>
      <p className="sub">Canli ders — 15 Nisan 2026</p>

      <div className="question">
        <strong>Ogrenci sorusu:</strong> "Proplardan <code>key</code> gonderiyoruz ama child'da bu <code>key</code>'i alamiyoruz. Onun yerine <code>post.id</code> kullandim."
      </div>

      <section>
        <h2>Ornek: key child'a ulasmiyor</h2>
        <p>
          Asagida her <code>Post</code>'a <code>key={'{p.id}'}</code> ve{" "}
          <code>item={'{p}'}</code> geciyoruz. <strong>F12 Console</strong>'u ac,{" "}
          <code>Post.jsx</code>'teki log'a bak: <code>props.key</code> her zaman{" "}
          <code>undefined</code>.
        </p>

        <div>
          {posts1.map((p) => (
            <Post key={p.id} id={p.id} item={p} onClick={() => {
              alert(`hello ${p.title}`)
            }} />
          ))}
        </div>
      </section>

      <section>
        <h2>Peki neden koyuyoruz?</h2>
        <p>
          <code>key</code> senin kullanman icin degil, <strong>React'in
          kullanmasi icin</strong>. React bir listeyi yeniden render ederken
          "hangi oge eskiden vardi, hangisi yeni, hangisi silindi?" sorusunu
          cevaplamak zorunda. Bu ayrimi yapabilmesi icin her oge'ye sabit bir
          kimlik gerekiyor — iste o kimlik <code>key</code>.
        </p>

        <p>
          Ornek: bir listeden bir oge sildiginde React, hangisinin silindigini
          key'e bakarak anlar ve sadece onun DOM'unu kaldirir. Key olmazsa
          pozisyonla tahmin etmek zorunda kalir, bazen yanlis ogeyi siler gibi
          gorunebilir.
        </p>

        <div className="hint success">
          <strong>Kural:</strong>
          <ul style={{ margin: "6px 0" }}>
            <li><code>key</code> prop degil — child'dan erisemezsin.</li>
            <li>Child'da id lazimsa <code>item.id</code> veya ayri prop olarak gec (senin yaptigin).</li>
            <li>Key degeri genelde <code>item.id</code> — kararli ve benzersiz olmali.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
