import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

export default function Story() {
  const { t } = useLang();
  const s = t.story;
  usePageTitle(s.title);

  return (
    <div className="container">
      <header className="pagehead">
        <span className="eyebrow">{s.eyebrow}</span>
        <h1>{s.title}</h1>
      </header>

      <section className="story">
        <Reveal>
          <div className="story__text">
            <p>{s.text}</p>
            <div className="stats">
              {s.stats.map((st) => (
                <div key={st.label}>
                  <strong dir="ltr">{st.value}</strong>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="story__mark" aria-hidden="true">{t.common.brand.slice(0, 1)}</div>
        </Reveal>
      </section>

      <div className="feats">
        {s.features.map((f, i) => (
          <Reveal key={f.title} delay={i * 60}>
            <article className="feat">
              <span className="feat__icon" dir="ltr" style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem" }}>
                {"0" + (i + 1)}
              </span>
              <strong>{f.title}</strong>
              <p>{f.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <section style={{ padding: "clamp(26px,4vw,48px) 0" }}>
        <Reveal>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", margin: "0 0 8px" }}>{s.fabricsTitle}</h2>
          <p style={{ color: "var(--text-soft)", lineHeight: 1.8, maxWidth: "60ch", margin: 0 }}>{s.fabricsNote}</p>
        </Reveal>
      </section>
    </div>
  );
}
