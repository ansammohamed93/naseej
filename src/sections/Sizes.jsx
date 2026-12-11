import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";

export default function Sizes() {
  const { t } = useLang();
  return (
    <section className="sizes container">
      <p className="eyebrow">{t.sizes.eyebrow}</p>
      <h2 className="sizes__title">{t.sizes.title}</h2>
      <p className="sizes__body">{t.sizes.body}</p>
      <Link className="sizes__cta" to="/sizes">{t.sizes.cta}</Link>
    </section>
  );
}
