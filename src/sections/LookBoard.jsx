import { useRef, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { pieces, img } from "../content/data.js";

const NAMES = {
  "piece-1": ["Wall shirt", "قميص الحائط"],
  "piece-2": ["Long coat", "بالطو طويل"],
  "piece-3": ["Box tee", "تي شيرت واسع"],
  "piece-4": ["Bias dress", "فستان مائل"],
  "piece-5": ["Wide trouser", "بنطلون واسع"],
  "piece-6": ["Wrap skirt", "جيبة لف"],
  "piece-7": ["Field jacket", "جاكيت"],
  "piece-8": ["Silk scarf", "وشاح حرير"],
};

let seq = 0;

export default function LookBoard() {
  const { t, isAr } = useLang();
  const board = useRef(null);
  const [cards, setCards] = useState([]);
  const drag = useRef(null);

  const add = (p) => {
    const rect = board.current?.getBoundingClientRect();
    const w = rect ? rect.width : 600;
    const h = rect ? rect.height : 420;
    const n = cards.length;
    setCards((c) => [
      ...c,
      {
        key: `c${++seq}`,
        id: p.id,
        price: p.price,
        x: Math.min(w - 150, 40 + ((n * 74) % Math.max(120, w - 220))),
        y: Math.min(h - 190, 30 + ((n * 46) % Math.max(80, h - 240))),
        rot: (n % 3 - 1) * 2.4,
      },
    ]);
  };

  const onDown = (e, key) => {
    const rect = board.current.getBoundingClientRect();
    drag.current = { key, dx: e.clientX - rect.left, dy: e.clientY - rect.top };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const rect = board.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width - 140, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height - 170, e.clientY - rect.top));
    setCards((c) => c.map((card) => (card.key === d.key ? { ...card, x, y } : card)));
  };
  const onUp = () => { drag.current = null; };

  const total = cards.reduce((s, c) => s + c.price, 0);

  return (
    <section className="board container">
      <header className="board__head">
        <div>
          <p className="eyebrow">{t.board.eyebrow}</p>
          <h2 className="board__title">{t.board.title}</h2>
          <p className="board__body">{t.board.body}</p>
        </div>
        <div className="board__sum">
          <span className="board__sumlabel">{t.board.total}</span>
          <strong className="board__total">{total.toLocaleString(isAr ? "ar-EG" : "en-GB")}</strong>
          <span className="board__sumlabel">{t.pieces.price}</span>
        </div>
      </header>

      <div className="board__grid">
        <div className="board__stage" ref={board} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          {cards.length === 0 && <p className="board__empty">{t.board.empty}</p>}
          {cards.map((c) => (
            <button
              key={c.key}
              className="board__card"
              style={{ left: c.x, top: c.y, "--r": `${c.rot}deg` }}
              onPointerDown={(e) => onDown(e, c.key)}
              onDoubleClick={() => setCards((list) => list.filter((x) => x.key !== c.key))}
              aria-label={`${isAr ? NAMES[c.id][1] : NAMES[c.id][0]} — ${t.board.clear}`}
            >
              <img src={img(`${c.id}.jpg`)} alt="" draggable="false" />
            </button>
          ))}
        </div>

        <div className="board__rail">
          <p className="eyebrow board__railhead">{t.board.pieces}</p>
          <ul>
            {pieces.map((p) => (
              <li key={p.id}>
                <button className="board__pick" onClick={() => add(p)}>
                  <img src={img(p.img)} alt="" loading="lazy" />
                  <span>{isAr ? NAMES[p.id][1] : NAMES[p.id][0]}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className="board__clear" onClick={() => setCards([])} disabled={!cards.length}>{t.board.clear}</button>
        </div>
      </div>
    </section>
  );
}
