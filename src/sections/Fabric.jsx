import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";
import Reveal from "../components/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";

export default function Fabric() {
  const { t } = useLang();
  return (
    <section className="fabric">
      <div className="container fabric__in">
        <figure className="fabric__fig">
          <Parallax shift={80}><img src={img("detail-2.jpg")} alt="" /></Parallax>
        </figure>
        <div className="fabric__text">
          <p className="eyebrow">{t.fabric.eyebrow}</p>
          <h2 className="fabric__title">{t.fabric.title}</h2>
          <ul className="fabric__rows">
            {t.fabric.rows.map(([name, note], i) => (
              <Reveal as="li" key={name} delay={i * 70} className="fabric__row">
                <span className="fabric__name">{name}</span>
                <span className="fabric__note">{note}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
