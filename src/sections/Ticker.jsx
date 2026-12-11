import { useLang } from "../hooks/useLang.jsx";

export default function Ticker() {
  const { t } = useLang();
  const run = [...t.ticker, ...t.ticker];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((k) => (
          <div className="ticker__run" key={k}>
            {run.map((w, i) => (
              <span className="ticker__item" key={`${k}-${i}`}>{w}<i className="ticker__dot" /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
