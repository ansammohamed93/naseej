import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";

export default function Visit() {
  const { t } = useLang();
  return (
    <section className="page container">
      <header className="page__head">
        <p className="eyebrow">{t.store.eyebrow}</p>
        <h1 className="page__title">{t.page.visit.title}</h1>
        <p className="page__lede">{t.store.address}</p>
      </header>
      <div className="visit">
        <figure className="visit__fig"><img src={img("store-1.jpg")} alt="" /></figure>
        <div className="visit__text">
          <p className="visit__line">{t.store.hours}</p>
          <a className="store__cta" href="https://maps.google.com/?q=Raml+Station+Alexandria" target="_blank" rel="noreferrer">{t.store.cta}</a>
        </div>
        <figure className="visit__fig visit__fig--tall"><img src={img("store-2.jpg")} alt="" loading="lazy" /></figure>
      </div>
    </section>
  );
}
