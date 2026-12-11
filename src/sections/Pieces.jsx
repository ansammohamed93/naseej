import { Link } from "react-router-dom";
import { pieceName } from "../content/names.js";
import { useLang } from "../hooks/useLang.jsx";
import { pieces, img } from "../content/data.js";
import Reveal from "../components/Reveal.jsx";


export default function Pieces() {
  const { t, isAr } = useLang();
  return (
    <section className="pieces container">
      <header className="pieces__head">
        <p className="eyebrow">{t.pieces.eyebrow}</p>
        <h2 className="pieces__title">{t.pieces.title}</h2>
        <Link className="pieces__all" to="/shop">{t.pieces.all}</Link>
      </header>
      <ul className="pieces__grid">
        {pieces.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 60} className="piece">
            <Link to={`/shop/${p.id}`} className="piece__link">
              <span className="piece__frame"><img src={img(p.img)} alt="" loading="lazy" /></span>
              <span className="piece__meta">
                <span className="piece__name">{pieceName(p.id, isAr)}</span>
                <span className="piece__price">{p.price.toLocaleString("en-US")} {t.pieces.price}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
