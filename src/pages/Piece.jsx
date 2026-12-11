import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { pieces, img } from "../content/data.js";
import { pieceName } from "../content/names.js";

const NOTES = {
  "piece-1": ["Cut long in the body, with the pocket set low.", "طويل في الجسم، والجيب منخفض."],
  "piece-2": ["Poplin, washed twice, buttons to the collar.", "بوبلين، مغسول مرتين، وأزرار حتى الياقة."],
  "piece-3": ["A box body with a dropped shoulder.", "قصة واسعة بكتف منزل."],
  "piece-4": ["Wool crepe knit, one seam down the back.", "تريكو صوف كريب، بخيط واحد في الظهر."],
  "piece-5": ["High waist, wide leg, stone washed.", "وسط عالٍ، ساق واسعة، مغسول بالحجر."],
  "piece-6": ["Two tones, horn buttons, pockets at the hip.", "لونان، أزرار قرنية، وجيوب عند الورك."],
  "piece-7": ["Two patch pockets, unwashed.", "جيبان، بدون غسيل."],
  "piece-8": ["Heavy canvas, leather handles.", "قماش ثقيل، بمقابض جلد."],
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
          <p className="piecepage__price">{piece.price.toLocaleString("en-US")} {t.pieces.price}</p>
          <ul className="piecepage__sizes">
            {["S", "M", "L"].map((s) => <li key={s}>{s}</li>)}
          </ul>
          <Link className="piecepage__cta" to="/sizes">{t.sizes.cta}</Link>
        </div>
      </div>
    </section>
  );
}
