export const NAMES = {
  "piece-1": ["Long shirt", "قميص طويل"],
  "piece-2": ["Collar shirt", "قميص بياقة"],
  "piece-3": ["Box tee", "تي شيرت واسع"],
  "piece-4": ["Knit dress", "فستان تريكو"],
  "piece-5": ["Wide jean", "بنطلون واسع"],
  "piece-6": ["Two-tone cardigan", "كارديجان بلونين"],
  "piece-7": ["Denim jacket", "جاكيت جينز"],
  "piece-8": ["Canvas tote", "شنطة قماش"],
};

export const pieceName = (id, isAr) => (isAr ? NAMES[id][1] : NAMES[id][0]);
