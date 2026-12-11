import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { pieces, img } from "../content/data.js";
import { pieceName } from "../content/names.js";
import Reveal from "../components/Reveal.jsx";

export default function Shop() {
  const { t, isAr } = useLang();
  return (
    <section className="page container">
      <header className="page__head">
        <p className="eyebrow">{t.pieces.eyebrow}</p>
        <h1 className="page__title">{t.page.shop.title}</h1>
        <p className="page__lede">{t.page.shop.lede}</p>
      </header>
      <ul className="shop__grid">
        {pieces.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 50} className="piece">
            <Link to={`/shop/${p.id}`} className="piece__link">
              <span className="piece__frame"><img src={img(p.img)} alt="" loading={i < 4 ? "eager" : "lazy"} /></span>
              <span className="piece__meta">
                <span className="piece__name">{pieceName(p.id, isAr)}</span>
                <span className="piece__price">{p.price.toLocaleString(isAr ? "ar-EG" : "en-GB")} {t.pieces.price}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
