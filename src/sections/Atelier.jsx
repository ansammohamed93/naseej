import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";
import Reveal from "../components/Reveal.jsx";

const SHOTS = ["atelier-1.jpg", "atelier-2.jpg", "atelier-3.jpg", "atelier-4.jpg"];

export default function Atelier() {
  const { t } = useLang();
  return (
    <section className="atelier container">
      <header className="atelier__head">
        <p className="eyebrow">{t.atelier.eyebrow}</p>
        <h2 className="atelier__title">{t.atelier.title}</h2>
      </header>
      <ol className="atelier__steps">
        {t.atelier.steps.map(([name, note], i) => (
          <Reveal as="li" key={name} delay={i * 80} className="atelier__step">
            <figure className="atelier__fig"><img src={img(SHOTS[i])} alt="" loading="lazy" /></figure>
            <span className="atelier__num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="atelier__name">{name}</h3>
            <p className="atelier__note">{note}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
