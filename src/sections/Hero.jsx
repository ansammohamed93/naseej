import { img } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import Parallax from "../motion/Parallax.jsx";
import Words from "../motion/Words.jsx";

const PANELS = [
  { id: "a", src: img("detail-1.jpg"), shift: 90, delay: 0 },
  { id: "b", src: img("hero-b.jpg"), shift: 150, delay: .08 },
  { id: "c", src: img("fabric-2.jpg"), shift: 110, delay: .16 },
];

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="hero__panels">
        {PANELS.map((p) => (
          <figure key={p.id} className={`hero__panel hero__panel--${p.id}`} style={{ "--d": `${p.delay}s` }}>
            <Parallax shift={p.shift}><img src={p.src} alt="" /></Parallax>
          </figure>
        ))}
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__copy container">
        <p className="hero__kicker">{t.brand.small}</p>
        <h1 className="hero__title"><Words text={t.hero.line} /></h1>
        <p className="hero__sub">{t.hero.sub}</p>
        <span className="hero__scroll" aria-hidden="true"><i /></span>
      </div>
    </section>
  );
}
