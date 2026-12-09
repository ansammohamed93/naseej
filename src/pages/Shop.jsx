import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useBag } from "../hooks/useBag.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { products } from "../content/products.js";
import { money } from "../lib/money.js";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

const BADGE = { new: "newBadge", sale: "saleBadge" };

export default function Shop() {
  const { t, isAr } = useLang();
  const bag = useBag();
  const s = t.shop;
  const [params, setParams] = useSearchParams();
  const layer = params.get("layer") || "all";
  const [added, setAdded] = useState("");
  usePageTitle(s.title);

  const list = layer === "all" ? products : products.filter((p) => p.layer === layer);
  const name = (p) => (isAr ? p.nameAr : p.nameEn);
  const note = (p) => (isAr ? p.noteAr : p.noteEn);

  const add = (p) => {
    bag.addProduct(p, p.sizes[1] || p.sizes[0], name(p));
    setAdded(p.id);
    bag.setOpen(true);
    setTimeout(() => setAdded(""), 1600);
  };

  return (
    <div className="container">
      <header className="pagehead">
        <span className="eyebrow">{s.eyebrow}</span>
        <h1>{s.title}</h1>
        <p>{s.subtitle}</p>
      </header>

      <div className="filters">
        <div className="chips" role="group" aria-label={s.filtersLabel}>
          {s.filters.map((f) => (
            <button
              key={f.key}
              type="button"
              className={"chip" + (layer === f.key ? " is-on" : "")}
              aria-pressed={layer === f.key}
              onClick={() => setParams(f.key === "all" ? {} : { layer: f.key })}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="filters__count">{s.countLabel.replace("{count}", String(list.length))}</span>
      </div>

      {list.length === 0 ? (
        <p className="empty-state">{s.empty}</p>
      ) : (
        <div className="grid">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i * 45, 260)}>
              <article className="pcard">
                <Link className="pcard__link" to={"/shop/" + p.id}>
                  <span className="pcard__art" style={{ "--swatch": p.colors[0] }}>
                    <Icon name={p.art} size={46} />
                    {p.badge && <span className="pcard__badge">{BADGE[p.badge] ? s[BADGE[p.badge]] : p.badge}</span>}
                  </span>
                  <span className="pcard__name">{name(p)}</span>
                  <span className="pcard__note">{note(p)}</span>
                </Link>
                <div className="pcard__row">
                  <span className="pcard__price" dir="auto">{money(p.price)} <i>{t.common.currency}</i></span>
                  <button type="button" className="pcard__add" onClick={() => add(p)}>
                    {added === p.id ? s.added : s.addToBag}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
