import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { img } from "../content/data.js";
import Parallax from "../motion/Parallax.jsx";

const FRAMES = ["edit-1.jpg", "edit-2.jpg", "edit-3.jpg", "edit-4.jpg"];

export default function Lookbook() {
  const { t } = useLang();
  return (
    <section className="lookbook">
      <div className="container lookbook__head">
        <div>
          <p className="eyebrow">{t.lookbook.eyebrow}</p>
          <h2 className="lookbook__title">{t.lookbook.title}</h2>
          <p className="lookbook__body">{t.lookbook.body}</p>
        </div>
        <Link className="lookbook__cta" to="/lookbook">{t.lookbook.cta}</Link>
      </div>
      <div className="lookbook__rail">
        {FRAMES.map((f, i) => (
          <figure className={`lookbook__frame lookbook__frame--${i % 4}`} key={f}>
            <Parallax shift={i % 2 ? 70 : 110}><img src={img(f)} alt="" loading="lazy" /></Parallax>
          </figure>
        ))}
      </div>
    </section>
  );
}
