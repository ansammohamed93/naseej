const BASE = import.meta.env.BASE_URL;
export const img = (name) => `${BASE}img/${name}`;

export const pieces = [
  { id: "piece-1", img: "piece-1.jpg", price: 2400, fabric: "linen", cut: "overshirt" },
  { id: "piece-2", img: "piece-2.jpg", price: 3200, fabric: "wool", cut: "coat" },
  { id: "piece-3", img: "piece-3.jpg", price: 1850, fabric: "cotton", cut: "shirt" },
  { id: "piece-4", img: "piece-4.jpg", price: 2700, fabric: "silk", cut: "dress" },
  { id: "piece-5", img: "piece-5.jpg", price: 2100, fabric: "linen", cut: "trouser" },
  { id: "piece-6", img: "piece-6.jpg", price: 1550, fabric: "cotton", cut: "skirt" },
  { id: "piece-7", img: "piece-7.jpg", price: 2900, fabric: "wool", cut: "jacket" },
  { id: "piece-8", img: "piece-8.jpg", price: 1200, fabric: "silk", cut: "scarf" },
];

export const fabrics = ["linen", "cotton", "wool", "silk"];
export const cuts = ["overshirt", "coat", "shirt", "dress", "trouser", "skirt", "jacket", "scarf"];
