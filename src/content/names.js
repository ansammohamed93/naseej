export const NAMES = {
  "piece-1": ["Wall shirt", "قميص الحائط"],
  "piece-2": ["Long coat", "بالطو طويل"],
  "piece-3": ["Box tee", "تي شيرت واسع"],
  "piece-4": ["Bias dress", "فستان مائل"],
  "piece-5": ["Wide trouser", "بنطلون واسع"],
  "piece-6": ["Wrap skirt", "جيبة لف"],
  "piece-7": ["Field jacket", "جاكيت"],
  "piece-8": ["Silk scarf", "وشاح حرير"],
};

export const pieceName = (id, isAr) => (isAr ? NAMES[id][1] : NAMES[id][0]);
