import { Link, Navigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useBag } from "../hooks/useBag.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { findProduct, byLayer } from "../content/products.js";
import { money } from "../lib/money.js";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

export default function Product() {
  const { id } = useParams();
  const { t, isAr } = useLang();
  const bag = useBag();
  const s = t.shop;
  const product = findProduct(id);
  const [size, setSize] = useState(product ? product.sizes[1] || product.sizes[0] : "");
  usePageTitle(product ? (isAr ? product.nameAr : product.nameEn) : s.title);

  if (!product) return <Navigate to="/shop" replace />;

  const name = (p) => (isAr ? p.nameAr : p.nameEn);
  const note = (p) => (isAr ? p.noteAr : p.noteEn);
  const related = byLayer(product.layer).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="container">
      <Link className="pdp__back" to="/shop">
        <Icon name="arrow" size={15} /> {s.eyebrow}
      </Link>

      <div className="pdp">
        <div className="pdp__art" style={{ "--swatch": product.colors[0] }}>
          <Icon name={product.art} size={120} />
          <span className="pdp__swatch" aria-hidden="true" />
        </div>

        <div>
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{name(product)}</h1>
          <p className="pdp__price" dir="auto">{money(product.price)} <i>{t.common.currency}</i></p>
          <p className="pdp__note">{note(product)}</p>

          <div className="pdp__block">
            <span>{s.colorsLabel}</span>
            <div className="chips">
              {product.colors.map((c) => (
                <span key={c} className="chip" style={{ background: c, width: 34, padding: 0, height: 34 }} aria-label={c} />
              ))}
            </div>
          </div>

          <div className="pdp__block">
            <span>{s.sizeLabel}</span>
            <div className="chips">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={"chip" + (size === sz ? " is-on" : "")}
                  aria-pressed={size === sz}
                  onClick={() => setSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary pdp__add"
            onClick={() => { bag.addProduct(product, size, name(product)); bag.setOpen(true); }}
          >
            {s.addToBag}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related">
          <h2>{s.relatedTitle}</h2>
          <div className="grid">
            {related.map((p) => (
              <article className="pcard" key={p.id}>
                <Link className="pcard__link" to={"/shop/" + p.id}>
                  <span className="pcard__art" style={{ "--swatch": p.colors[0] }}>
                    <Icon name={p.art} size={46} />
                  </span>
                  <span className="pcard__name">{name(p)}</span>
                </Link>
                <div className="pcard__row">
                  <span className="pcard__price" dir="auto">{money(p.price)} <i>{t.common.currency}</i></span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
