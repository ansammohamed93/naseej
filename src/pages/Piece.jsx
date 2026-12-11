import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { pieces, img } from "../content/data.js";
import { pieceName } from "../content/names.js";

const NOTES = {
  "piece-1": ["Cut long in the body, with the pocket set low.", "طويل في الجسم، والجيب منخفض."],
  "piece-2": ["Wool crepe, unlined, falling straight.", "صوف كريب، بدون بطانة، ينزل مستقيمًا."],
  "piece-3": ["A box body with a dropped shoulder.", "قصة واسعة بكتف منزل."],
  "piece-4": ["Cut on the bias so it moves with you.", "مقصوص بشكل مائل يتحرك معك."],
  "piece-5": ["High waist, wide leg, pressed once.", "وسط عالٍ وساق واسعة، يُكوى مرة."],
  "piece-6": ["Wraps and ties at the side.", "يلتف ويُربط من الجانب."],
  "piece-7": ["Two patch pockets, horn buttons.", "جيبان، وأزرار قرنية."],
  "piece-8": ["Silk noil, hand-rolled edge.", "حرير نويل، بحافة ملفوفة يدويًا."],
};

export default function Piece() {
  const { id } = useParams();
  const { t, isAr } = useLang();
  const piece = pieces.find((p) => p.id === id) || pieces[0];
  const note = NOTES[piece.id];
  return (
    <section className="page page--piece container">
      <Link to="/shop" className="page__back">{t.page.shop.title}</Link>
      <div className="piecepage">
        <figure className="piecepage__fig"><img src={img(piece.img)} alt="" /></figure>
        <div className="piecepage__text">
          <p className="eyebrow">{piece.fabric}</p>
          <h1 className="page__title">{pieceName(piece.id, isAr)}</h1>
          <p className="piecepage__note">{isAr ? note[1] : note[0]}</p>
          <p className="piecepage__price">{piece.price.toLocaleString(isAr ? "ar-EG" : "en-GB")} {t.pieces.price}</p>
          <ul className="piecepage__sizes">
            {["S", "M", "L"].map((s) => <li key={s}>{s}</li>)}
          </ul>
          <Link className="piecepage__cta" to="/sizes">{t.sizes.cta}</Link>
        </div>
      </div>
    </section>
  );
}
