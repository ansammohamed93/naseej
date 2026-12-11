import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";

const SHOTS = ["atelier-1.jpg", "atelier-2.jpg", "atelier-3.jpg", "atelier-4.jpg"];

export default function Atelier() {
  const { t } = useLang();
  return (
    <section className="page container">
      <header className="page__head">
        <p className="eyebrow">{t.atelier.eyebrow}</p>
        <h1 className="page__title">{t.page.story.title}</h1>
        <p className="page__lede">{t.page.story.lede}</p>
      </header>
      <div className="story">
        <div className="story__text">
          <p>{t.statement.line}</p>
          <p>{t.statement.body}</p>
        </div>
        <figure className="story__fig"><img src={img("atelier-3.jpg")} alt="" /></figure>
      </div>
      <ol className="atelier__steps atelier__steps--page">
        {t.atelier.steps.map(([name, note], i) => (
          <li key={name} className="atelier__step">
            <figure className="atelier__fig"><img src={img(SHOTS[i])} alt="" loading="lazy" /></figure>
            <span className="atelier__num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="atelier__name">{name}</h3>
            <p className="atelier__note">{note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
