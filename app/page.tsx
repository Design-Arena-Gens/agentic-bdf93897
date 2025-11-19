import { CatScene } from "./components/CatScene";

export default function Page() {
  return (
    <main className="page">
      <CatScene />
      <section className="story">
        <article>
          <h2>Catatan Sutradara</h2>
          <p>
            Adegan ini merangkum keajaiban ikatan keluarga. Waktu seakan melambat saat
            tetesan hujan jatuh dalam slow-motion, mengabadikan momen tatapan penuh kasih
            antara sang induk dan anak kucing yang menggigil.
          </p>
          <p>
            Palet warna bergeser dari dingin ke hangat di sekitar induk, menegaskan rasa aman
            yang tercipta. Setiap detail — dari napas lembut hingga kilau bulu basah —
            dirancang untuk membuat penonton merasa berada tepat di tengah pelukan itu.
          </p>
        </article>
        <aside>
          <h3>Spesifikasi Sinematik</h3>
          <ul>
            <li>Format: Close-up sinematik, rasio 16:9</li>
            <li>Nuansa: Emosional, hangat, menyentuh</li>
            <li>Teknik: Tetesan hujan slow-motion, pencahayaan soft warm</li>
            <li>Fokus: Ekspresi wajah induk dan anak kucing</li>
          </ul>
        </aside>
      </section>
    </main>
  );
}
