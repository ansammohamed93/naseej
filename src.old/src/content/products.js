// كل قطعة في المتجر. إضافة قطعة = إدخال جديد هنا، والمتجر ولوحة التنسيق والسلة بيقروه.
export const products = [
  {
    id: "tee-cotton",
    layer: "top",
    art: "tee",
    price: 690,
    colors: ["#efe7e6", "#9c1f3f"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "تيشيرت قطن عضوي",
    nameEn: "Organic cotton tee",
    noteAr: "قطن 220 جرام، قصة مستقيمة",
    noteEn: "220gsm cotton, straight cut",
    badge: "new",
  },
  {
    id: "shirt-linen",
    layer: "top",
    art: "shirt",
    price: 1250,
    colors: ["#dbd3d1", "#b3a9a8"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "قميص كتان",
    nameEn: "Linen shirt",
    noteAr: "كتان 100%، أزرار صدف",
    noteEn: "100% linen, shell buttons",
    badge: "new",
  },
  {
    id: "blouse-satin",
    layer: "top",
    art: "blouse",
    price: 1480,
    colors: ["#c07f92"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "بلوزة ساتان",
    nameEn: "Satin blouse",
    noteAr: "ساتان خفيف، أكمام واسعة",
    noteEn: "Light satin, wide sleeves",
  },
  {
    id: "knit-merino",
    layer: "top",
    art: "knit",
    price: 1890,
    colors: ["#7e2038", "#ded2cd"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "بلوفر ميرينو",
    nameEn: "Merino knit",
    noteAr: "صوف ميرينو ناعم، رقبة دائرية",
    noteEn: "Soft merino wool, crew neck",
  },
  {
    id: "trouser-straight",
    layer: "bottom",
    art: "trousers",
    price: 1350,
    colors: ["#2a2429", "#6d3a4a"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "بنطلون مستقيم",
    nameEn: "Straight trousers",
    noteAr: "قطن مخلوط، قصة مستقيمة",
    noteEn: "Cotton blend, straight leg",
  },
  {
    id: "wideleg-linen",
    layer: "bottom",
    art: "wideleg",
    price: 1490,
    colors: ["#b3a9a8"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "بنطلون واسع كتان",
    nameEn: "Wide-leg linen",
    noteAr: "كتان طبيعي، خصر مطاطي",
    noteEn: "Natural linen, elastic waist",
  },
  {
    id: "skirt-pleated",
    layer: "bottom",
    art: "skirt",
    price: 1180,
    colors: ["#2f3f5e"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "جيبة بليسيه",
    nameEn: "Pleated midi skirt",
    noteAr: "بليسيه ميدي، بطانة قطن",
    noteEn: "Midi pleats, cotton lining",
    badge: "sale",
  },
  {
    id: "blazer-wool",
    layer: "outer",
    art: "blazer",
    price: 2450,
    colors: ["#8a7b80"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "بليزر صوف خفيف",
    nameEn: "Light wool blazer",
    noteAr: "صوف خفيف، كتف مبطّن",
    noteEn: "Light wool, padded shoulder",
  },
  {
    id: "coat-long",
    layer: "outer",
    art: "coat",
    price: 3200,
    colors: ["#6d3a4a"],
    sizes: ["S", "M", "L", "XL"],
    nameAr: "معطف جوخ طويل",
    nameEn: "Long wool coat",
    noteAr: "جوخ صوف، حزام قماش",
    noteEn: "Wool cloth, fabric belt",
    badge: "new",
  },
  {
    id: "sneaker-leather",
    layer: "shoes",
    art: "sneakers",
    price: 1650,
    colors: ["#f4f1f1", "#9c1f3f"],
    sizes: ["37", "38", "39", "40", "41"],
    nameAr: "سنيكرز جلد أبيض",
    nameEn: "White leather sneakers",
    noteAr: "جلد طبيعي، نعل مطاطي",
    noteEn: "Full-grain leather, rubber sole",
  },
  {
    id: "loafer-brown",
    layer: "shoes",
    art: "loafers",
    price: 1950,
    colors: ["#4a3a3a"],
    sizes: ["37", "38", "39", "40", "41"],
    nameAr: "لوفر جلد بني",
    nameEn: "Brown leather loafers",
    noteAr: "جلد مصقول، نعل خفيف",
    noteEn: "Polished leather, light sole",
  },
  {
    id: "boot-suede",
    layer: "shoes",
    art: "boots",
    price: 2250,
    colors: ["#3a2f36"],
    sizes: ["37", "38", "39", "40", "41"],
    nameAr: "بوت شامواه",
    nameEn: "Suede boots",
    noteAr: "شامواه، كعب 4 سم",
    noteEn: "Suede, 4cm heel",
    badge: "sale",
  },
];

export const layers = ["top", "bottom", "outer", "shoes"];
export const byLayer = (layer) => products.filter((p) => p.layer === layer);
export const findProduct = (id) => products.find((p) => p.id === id);

// تناسق الألوان: متوسط الفرق بين درجات ألوان القطع المختارة في مساحة HSV.
// كل ما القطع تقرب من بعضها في الدرجة والإشباع، التناسق يطلع أعلى.
const toHsv = (hex) => {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16) / 255;
  const g = parseInt(n.slice(2, 4), 16) / 255;
  const b = parseInt(n.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max };
};

export function harmonyOf(picks) {
  const colors = picks.filter(Boolean).map((p) => toHsv(p.colors[0]));
  if (colors.length < 2) return { score: 0, level: "low" };
  let total = 0, pairs = 0;
  for (let i = 0; i < colors.length; i += 1) {
    for (let j = i + 1; j < colors.length; j += 1) {
      const a = colors[i], b = colors[j];
      let dh = Math.abs(a.h - b.h);
      if (dh > 180) dh = 360 - dh;
      total += (dh / 180) * 0.7 + Math.abs(a.s - b.s) * 0.2 + Math.abs(a.v - b.v) * 0.1;
      pairs += 1;
    }
  }
  const distance = pairs ? total / pairs : 0;
  const score = Math.round((1 - Math.min(1, distance)) * 100);
  const level = score >= 70 ? "high" : score >= 45 ? "mid" : "low";
  return { score, level };
}

export const lookTotal = (picks) => picks.filter(Boolean).reduce((sum, p) => sum + p.price, 0);
