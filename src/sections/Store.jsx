import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";
import Reveal from "../components/Reveal.jsx";

export default function Store() {
  const { t } = useLang();
  return (
    <section className="store container">
      <div className="store__grid">
        <figure className="store__fig"><img src={img("store-1.jpg")} alt="" loading="lazy" /></figure>
        <div className="store__text">
          <p className="eyebrow">{t.store.eyebrow}</p>
          <Reveal><h2 className="store__title">{t.store.title}</h2></Reveal>
          <Reveal delay={90}>
            <p className="store__line">{t.store.address}</p>
            <p className="store__line store__line--dim">{t.store.hours}</p>
          </Reveal>
          <a className="store__cta" href="https://maps.google.com/?q=Raml+Station+Alexandria" target="_blank" rel="noreferrer">{t.store.cta}</a>
        </div>
        <figure className="store__fig store__fig--tall"><img src={img("store-2.jpg")} alt="" loading="lazy" /></figure>
      </div>
    </section>
  );
}
