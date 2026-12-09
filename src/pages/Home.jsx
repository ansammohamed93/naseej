import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useBag } from "../hooks/useBag.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { products } from "../content/products.js";
import { money } from "../lib/money.js";
import Reveal from "../components/Reveal.jsx";
import Icon from "../components/Icons.jsx";
import "../styles/home.css";
import "../styles/pages.css";

const CAT_ICON = { top: "tee", bottom: "trousers", outer: "blazer", shoes: "sneakers" };

export default function Home() {
  const { t, isAr } = useLang();
  const bag = useBag();
  const c = t;
  usePageTitle(c.meta.homeTitle || c.common.brand);
  const name = (p) => (isAr ? p.nameAr : p.nameEn);
  const note = (p) => (isAr ? p.noteAr : p.noteEn);
  const picks = [products[1], products[3], products[4], products[8]];

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <Reveal>
            <span className="hero__badge">{c.hero.badge}</span>
            <h1 className="hero__title">
              {c.hero.title}
              <span className="hero__accent">{c.hero.titleAccent}</span>
            </h1>
            <p className="hero__text">{c.hero.text}</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to="/shop">{c.hero.primaryCta}</Link>
              <Link className="btn btn--ghost" to="/look">{c.hero.secondaryCta}</Link>
            </div>
            <div className="hero__stats">
              {c.hero.stats.map((s) => (
                <div className="hero__stat" key={s.label}>
                  <strong dir="ltr">{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="hero__card">
              <div className="hero__swatches" aria-hidden="true">
                {["#c9b79c", "#8d99a6", "#2b2b33", "#a4562f"].map((col) => (
                  <i key={col} style={{ background: col }} />
                ))}
              </div>
              <h2>{c.hero.cardTitle}</h2>
              <p>{c.hero.cardText}</p>
              <Link className="btn btn--primary btn--sm" to="/shop/shirt-linen">{c.categories.cta}</Link>
              <span className="hero__rating">{c.hero.ratingLabel}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cats">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.categories.eyebrow}</span>
            <h2 className="section-title">{c.categories.title}</h2>
            <p className="pagehead p">{c.categories.subtitle}</p>
          </Reveal>
          <div className="cats__grid">
            {c.categories.items.map((item, i) => (
              <Reveal key={item.key} delay={i * 70}>
                <Link className="cat" to={"/shop?layer=" + item.key}>
                  <span className="cat__icon"><Icon name={CAT_ICON[item.key]} size={22} /></span>
                  <strong>{item.name}</strong>
                  <small>{item.note}</small>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="picks">
        <div className="container">
          <div className="picks__head">
            <Reveal>
              <span className="eyebrow">{c.shop.eyebrow}</span>
              <h2 className="section-title">{c.shop.title}</h2>
            </Reveal>
            <Link className="link-arrow" to="/shop">{c.categories.cta} <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="picks__grid">
            {picks.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <article className="pcard">
                  <Link className="pcard__link" to={"/shop/" + p.id}>
                    <span className="pcard__art" style={{ "--swatch": p.colors[0] }}>
                      <Icon name={p.art} size={46} />
                    </span>
                    <span className="pcard__name">{name(p)}</span>
                    <span className="pcard__note">{note(p)}</span>
                  </Link>
                  <div className="pcard__row">
                    <span className="pcard__price" dir="auto">{money(p.price)} <i>{c.common.currency}</i></span>
                    <button type="button" className="pcard__add" onClick={() => { bag.addProduct(p, p.sizes[1] || p.sizes[0], name(p)); bag.setOpen(true); }}>
                      {c.shop.addToBag}
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <Reveal>
          <div className="band">
            <div>
              <h2>{c.look.title}</h2>
              <p>{c.look.subtitle}</p>
              <Link className="btn btn--primary" to="/look">{c.hero.secondaryCta}</Link>
            </div>
            <div className="lookcard__arts" aria-hidden="true">
              {[products[0], products[4], products[8], products[10]].map((p) => (
                <span key={p.id} style={{ "--swatch": p.colors[0] }}><Icon name={p.art} size={22} /></span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container">
        <Reveal>
          <div className="band" style={{ background: "var(--surface)" }}>
            <div>
              <span className="eyebrow">{c.story.eyebrow}</span>
              <h2>{c.story.title}</h2>
              <p>{c.story.text}</p>
              <Link className="link-arrow" to="/story">{c.nav.story} <Icon name="arrow" size={16} /></Link>
            </div>
            <div className="story__mark" aria-hidden="true">{c.common.brand.slice(0, 1)}</div>
          </div>
        </Reveal>
      </section>

      <section className="reviews">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.reviews.eyebrow}</span>
            <h2 className="section-title">{c.reviews.title}</h2>
            <p className="hero__rating" style={{ color: "var(--text-soft)" }}>{c.reviews.ratingText}</p>
          </Reveal>
          <div className="reviews__grid">
            {c.reviews.items.map((r, i) => (
              <Reveal key={r.name} delay={i * 60}>
                <article className="review">
                  <span style={{ color: "var(--accent)", letterSpacing: "2px" }} aria-hidden="true">★★★★★</span>
                  <p>{r.quote}</p>
                  <div className="review__who">
                    <span className="review__initials">{r.initials}</span>
                    <span>
                      <strong>{r.name}</strong>
                      <small>{r.tag}</small>
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="container">
          <Reveal>
            <div className="strip__inner">
              <div>
                <h2>{c.visit.title}</h2>
                <p>{c.visit.address}</p>
              </div>
              <Link className="btn btn--primary" to="/visit">{c.nav.visit}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
