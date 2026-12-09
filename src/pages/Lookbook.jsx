import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { findProduct, lookTotal } from "../content/products.js";
import { money } from "../lib/money.js";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

const PRESETS = [
  ["tee-cotton", "trouser-straight", "sneaker-leather"],
  ["shirt-linen", "wideleg-linen", "loafer-brown"],
  ["knit-merino", "skirt-pleated", "blazer-wool", "boot-suede"],
];

export default function Lookbook() {
  const { t, isAr } = useLang();
  const b = t.lookbook;
  usePageTitle(b.title);
  const name = (p) => (isAr ? p.nameAr : p.nameEn);

  return (
    <div className="container">
      <header className="pagehead">
        <span className="eyebrow">{b.eyebrow}</span>
        <h1>{b.title}</h1>
        <p>{b.subtitle}</p>
      </header>

      <div className="looks">
        {PRESETS.map((ids, i) => {
          const picks = ids.map(findProduct).filter(Boolean);
          const total = lookTotal(picks);
          return (
            <Reveal key={ids.join("-")} delay={i * 80}>
              <article className="lookcard">
                <div className="lookcard__arts" aria-hidden="true">
                  {picks.map((p) => (
                    <span key={p.id} style={{ "--swatch": p.colors[0] }}><Icon name={p.art} size={22} /></span>
                  ))}
                </div>
                <h2>{b.piecesLabel.replace("{count}", String(picks.length))}</h2>
                <ul>
                  {picks.map((p) => (
                    <li key={p.id}>{name(p)} · <span dir="auto">{money(p.price)}</span></li>
                  ))}
                </ul>
                <div className="lookcard__total">
                  <span>{t.look.priceLabel}</span>
                  <strong dir="auto">{money(total)} <i style={{ fontStyle: "normal", fontSize: "0.76rem", color: "var(--text-soft)" }}>{t.common.currency}</i></strong>
                </div>
                <Link className="btn btn--primary" to={"/look?look=" + ids.join(",")}>{b.tryLook}</Link>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
