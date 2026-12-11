import { useEffect, useMemo, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useBag } from "../hooks/useBag.jsx";
import { products, layers, byLayer, findProduct, harmonyOf, lookTotal } from "../content/products.js";
import { money } from "../lib/money.js";
import Icon from "./Icons.jsx";

const EMPTY = { top: null, bottom: null, outer: null, shoes: null };
const SIZES = ["S", "M", "L", "XL"];

// لوحة التنسيق: اسحبي القطعة على الخانة أو دوسي عليها، واللوحة بتحسب
// السعر والتناسق، وتضيف اللوك للسلة كامل.
export default function LookBoard({ initial = [] }) {
  const { t, isAr } = useLang();
  const l = t.look;
  const bag = useBag();
  const [slots, setSlots] = useState(EMPTY);
  const [size, setSize] = useState("M");
  const [pinned, setPinned] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [announce, setAnnounce] = useState("");

  const name = (p) => (isAr ? p.nameAr : p.nameEn);

  // لوك جاهز من اللوك بوك بيوصل هنا كمعرّفات، فبيترص على اللوحة مرة واحدة.
  useEffect(() => {
    if (!initial.length) return;
    const next = { ...EMPTY };
    initial.forEach((id) => {
      const p = findProduct(id);
      if (p) next[p.layer] = p;
    });
    setSlots(next);
    setAnnounce(l.lookbookLoaded);
  }, []);
  const picks = layers.map((k) => slots[k]).filter(Boolean);
  const total = lookTotal(picks);
  const harmony = harmonyOf(picks);
  const levelLabel = l.harmonyLevels[harmony.level];
  const sizeOk = picks.length >= 2;

  const place = (product, layer) => {
    const target = layer || product.layer;
    setSlots((prev) => ({
      ...prev,
      [target]: prev[target] && prev[target].id === product.id ? null : product,
    }));
    setAnnounce(name(product));
  };

  const removeSlot = (layer) => setSlots((prev) => ({ ...prev, [layer]: null }));

  const onDrop = (layer) => (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain") || dragId;
    const product = findProduct(id);
    setDragId(null);
    if (!product) return;
    if (product.layer !== layer) {
      setAnnounce(l.wrongLayer);
      return;
    }
    place(product, layer);
  };

  const shuffle = () => {
    const next = { ...EMPTY };
    layers.forEach((k) => {
      const options = byLayer(k);
      if (options.length && Math.random() > 0.25) next[k] = options[Math.floor(Math.random() * options.length)];
    });
    setSlots(next);
    setAnnounce(l.shuffle);
  };

  const pin = () => {
    if (!sizeOk) return;
    setPinned({ picks, total, score: harmony.score, size });
    setAnnounce(l.pin);
  };

  const addLook = () => {
    if (!sizeOk) return;
    const label = picks.map(name).join(" + ");
    bag.addLook(picks, size, label);
    setAnnounce(l.announceAdd.replace("{count}", String(picks.length)));
    bag.setOpen(true);
  };

  const compare = useMemo(() => {
    if (!pinned) return null;
    if (pinned.picks.map((p) => p.id).join() === picks.map((p) => p.id).join()) return { same: true };
    return {
      same: false,
      priceDiff: total - pinned.total,
      scoreDiff: harmony.score - pinned.score,
    };
  }, [pinned, picks, total, harmony.score]);

  return (
    <div className="look">
      <div className="look__rail">
        <h2>{l.railTitle}</h2>
        <p className="look__hint">{l.railHint}</p>
        <ul className="rail" aria-label={l.ariaRail}>
          {products.map((p) => {
            const inBoard = picks.some((x) => x.id === p.id);
            return (
              <li key={p.id}>
                <button
                  type="button"
                  className={"rail__item" + (inBoard ? " is-in" : "")}
                  draggable
                  onDragStart={(e) => { e.dataTransfer.setData("text/plain", p.id); setDragId(p.id); }}
                  onDragEnd={() => setDragId(null)}
                  onClick={() => place(p)}
                  aria-pressed={inBoard}
                  title={name(p)}
                >
                  <span className="rail__art" style={{ "--swatch": p.colors[0] }}>
                    <Icon name={p.art} size={26} />
                  </span>
                  <span className="rail__text">
                    <strong>{name(p)}</strong>
                    <small>{isAr ? p.noteAr : p.noteEn}</small>
                  </span>
                  <span className="rail__price" dir="auto">{money(p.price)} <i>{t.common.currency}</i></span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="look__board" aria-label={l.ariaBoard}>
        <h2>{l.boardTitle}</h2>
        <p className="look__hint">{l.boardHint}</p>

        <div className="slots">
          {layers.map((k) => {
            const item = slots[k];
            const meta = l.layers.find((x) => x.key === k);
            return (
              <div
                key={k}
                className={"slot" + (item ? " is-filled" : "")}
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop(k)}
              >
                <span className="slot__label">{meta.label}</span>
                {item ? (
                  <button type="button" className="slot__filled" onClick={() => removeSlot(k)}>
                    <span className="slot__top">
                      <span className="slot__art" style={{ "--swatch": item.colors[0] }}>
                        <Icon name={item.art} size={24} />
                      </span>
                      <span className="slot__price" dir="auto">{money(item.price)} <i>{t.common.currency}</i></span>
                      <span className="slot__remove" aria-hidden="true"><Icon name="close" size={13} /></span>
                    </span>
                    <span className="slot__name">{name(item)}</span>
                  </button>
                ) : (
                  <span className="slot__empty">{l.slotEmpty}</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="look__stats">
          <div className="look__stat">
            <span>{l.priceLabel}</span>
            <strong dir="auto">{money(total)} <i>{t.common.currency}</i></strong>
          </div>
          <div className="look__stat">
            <span>{l.piecesLabel}</span>
            <strong dir="auto">{l.piecesValue.replace("{count}", String(picks.length))}</strong>
          </div>
          <div className="look__stat look__stat--harmony">
            <span>{l.harmonyLabel}</span>
            <strong>{picks.length < 2 ? l.harmonyPending : <>{levelLabel} <b dir="ltr">{harmony.score}</b></>}</strong>
            <span className="look__meter" aria-hidden="true"><i style={{ width: harmony.score + "%" }} /></span>
            <small>{l.harmonyHint}</small>
          </div>
        </div>

        <div className="look__size">
          <span>{l.sizeTitle}</span>
          <div className="chips">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={"chip" + (size === s ? " is-on" : "")}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
              >
                {s}
              </button>
            ))}
          </div>
          <small>{l.sizeNote}</small>
        </div>

        <div className="look__actions">
          <button type="button" className={"btn btn--primary" + (sizeOk ? "" : " is-off")} onClick={addLook} aria-disabled={!sizeOk}>
            {l.cta}
          </button>
          <button type="button" className="btn btn--ghost" onClick={shuffle}>
            <Icon name="shuffle" size={16} /> {l.shuffle}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => { setSlots(EMPTY); setAnnounce(l.clear); }}>
            {l.clear}
          </button>
          <button type="button" className="btn btn--ghost" onClick={pin}>
            <Icon name="pin" size={16} /> {l.pin}
          </button>
        </div>
        {!sizeOk && <p className="look__cta-hint">{l.ctaHint}</p>}

        <div className="look__compare">
          <h3>{l.compareTitle}</h3>
          {!pinned ? (
            <p className="look__compare-empty">{l.compareEmpty}</p>
          ) : compare?.same ? (
            <p className="look__compare-empty">{l.compareSame}</p>
          ) : (
            <dl className="look__compare-grid">
              <div>
                <dt>{l.comparePrice}</dt>
                <dd dir="auto">{(compare.priceDiff > 0 ? "+" : "") + money(compare.priceDiff)}</dd>
              </div>
              <div>
                <dt>{l.compareHarmony}</dt>
                <dd dir="auto">{(compare.scoreDiff > 0 ? "+" : "") + compare.scoreDiff}</dd>
              </div>
              <div>
                <dt>{l.comparePinned}</dt>
                <dd dir="auto">{money(pinned.total)} · {pinned.score}</dd>
              </div>
            </dl>
          )}
        </div>

        <p className="look__announce" role="status">{announce}</p>
      </div>
    </div>
  );
}
