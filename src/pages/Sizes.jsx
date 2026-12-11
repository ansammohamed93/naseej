import { useLang } from "../hooks/useLang.jsx";

const ROWS = [
  ["Shoulder", "38", "40", "42"],
  ["Chest", "96", "102", "108"],
  ["Length", "68", "70", "72"],
  ["Sleeve", "58", "59", "60"],
];

export default function Sizes() {
  const { t, isAr } = useLang();
  return (
    <section className="page container">
      <header className="page__head">
        <p className="eyebrow">{t.sizes.eyebrow}</p>
        <h1 className="page__title">{t.page.sizes.title}</h1>
        <p className="page__lede">{t.sizes.body}</p>
      </header>
      <table className="sizetable">
        <thead>
          <tr><th /> <th>S</th><th>M</th><th>L</th></tr>
        </thead>
        <tbody>
          {ROWS.map(([label, ...vals]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {vals.map((v) => <td key={v}>{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="sizetable__note">{isAr ? "بالسنتيمتر." : "In centimetres."}</p>
    </section>
  );
}
