import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";

const FRAMES = ["edit-1.jpg", "edit-2.jpg", "edit-3.jpg", "edit-4.jpg", "hero-b.jpg", "detail-2.jpg"];

export default function Lookbook() {
  const { t } = useLang();
  return (
    <section className="page container">
      <header className="page__head">
        <p className="eyebrow">{t.lookbook.eyebrow}</p>
        <h1 className="page__title">{t.page.lookbook.title}</h1>
        <p className="page__lede">{t.page.lookbook.lede}</p>
      </header>
      <div className="lbgrid">
        {FRAMES.map((f, i) => (
          <figure className={`lbgrid__fig lbgrid__fig--${i % 6}`} key={f}>
            <img src={img(f)} alt="" loading={i < 2 ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>
    </section>
  );
}
