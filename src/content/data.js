const BASE = import.meta.env.BASE_URL;
export const img = (name) => `${BASE}img/${name}`;

export const pieces = [
  { id: "piece-1", img: "piece-1.jpg", price: 2400, fabric: "linen", cut: "shirt" },
  { id: "piece-2", img: "piece-2.jpg", price: 2600, fabric: "cotton", cut: "shirt" },
  { id: "piece-3", img: "piece-3.jpg", price: 1850, fabric: "cotton", cut: "tee" },
  { id: "piece-4", img: "piece-4.jpg", price: 3400, fabric: "wool", cut: "dress" },
  { id: "piece-5", img: "piece-5.jpg", price: 2400, fabric: "cotton", cut: "jean" },
  { id: "piece-6", img: "piece-6.jpg", price: 2800, fabric: "wool", cut: "cardigan" },
  { id: "piece-7", img: "piece-7.jpg", price: 3100, fabric: "cotton", cut: "jacket" },
  { id: "piece-8", img: "piece-8.jpg", price: 1400, fabric: "cotton", cut: "tote" },
];

export const fabrics = ["linen", "cotton", "wool", "silk"];
export const cuts = ["shirt", "tee", "dress", "jean", "cardigan", "jacket", "tote"];
