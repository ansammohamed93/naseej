import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";
import Reveal from "../components/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";

export default function Statement() {
  const { t } = useLang();
  return (
    <section className="statement container">
      <div className="statement__text">
        <p className="eyebrow">{t.statement.eyebrow}</p>
        <Reveal><h2 className="statement__line">{t.statement.line}</h2></Reveal>
        <Reveal delay={120}><p className="statement__body">{t.statement.body}</p></Reveal>
      </div>
      <figure className="statement__fig">
        <Parallax shift={70}><img src={img("fabric-1.jpg")} alt="" /></Parallax>
      </figure>
    </section>
  );
}
