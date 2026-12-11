import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";

export default function JoinCta() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="join">
      <div className="container join__in">
        <h2 className="join__line">{t.join.line}</h2>
        <p className="join__body">{t.join.body}</p>
        <form className="join__form" onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setDone(true); }}>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.join.placeholder} aria-label={t.join.placeholder} />
          <button type="submit">{done ? t.join.done : t.join.cta}</button>
        </form>
      </div>
    </section>
  );
}
