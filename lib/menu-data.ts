export type Course = {
  numeral: string;
  index: number;
  title: string;
  description: string;
  ingredients: string;
  pairing: { name: string; region: string; vintage?: string };
};

export const courses: Course[] = [
  {
    numeral: "I",
    index: 1,
    title: "First Light",
    description:
      "A single oyster, its liquor reduced to a clear lacquer, dressed with green strawberry and a breath of horseradish snow.",
    ingredients: "Belon oyster · green strawberry · horseradish",
    pairing: { name: "Champagne, Blanc de Blancs", region: "Côte des Blancs", vintage: "2018" },
  },
  {
    numeral: "II",
    index: 2,
    title: "Embers",
    description:
      "Hand-dived scallop, charred over binchōtan, finished with smoked roe and a cold dashi of yesterday's bones.",
    ingredients: "scallop · binchōtan · trout roe · dashi",
    pairing: { name: "Riesling, Trocken", region: "Mosel", vintage: "2021" },
  },
  {
    numeral: "III",
    index: 3,
    title: "Of the Garden",
    description:
      "Heirloom tomato, four ways. Confit, raw, granité, and a clear consommé clarified with its own pulp.",
    ingredients: "tomato · basil oil · borage · sourdough crisp",
    pairing: { name: "Vermentino", region: "Liguria", vintage: "2022" },
  },
  {
    numeral: "IV",
    index: 4,
    title: "The Quiet Course",
    description:
      "A broth of roasted hen, aged forty days. Served alone, in a porcelain bowl, with a single drop of fermented black garlic.",
    ingredients: "aged hen · black garlic · sea salt",
    pairing: { name: "Manzanilla en Rama", region: "Sanlúcar de Barrameda" },
  },
  {
    numeral: "V",
    index: 5,
    title: "Forager's Plate",
    description:
      "Wild mushrooms folded through brown butter, set against a crisp leaf of cured egg yolk and pine.",
    ingredients: "porcini · chanterelle · cured yolk · douglas fir",
    pairing: { name: "Pinot Noir", region: "Sonoma Coast", vintage: "2020" },
  },
  {
    numeral: "VI",
    index: 6,
    title: "From the Cold Water",
    description:
      "Line-caught turbot, poached in seaweed butter, with a sauce of its own bones and aged sake lees.",
    ingredients: "turbot · kombu · sake kasu · brown butter",
    pairing: { name: "Junmai Daiginjo", region: "Yamagata" },
  },
  {
    numeral: "VII",
    index: 7,
    title: "Pause",
    description:
      "A clarified consommé of pickled stem ginger and last year's quince. Cleansing, austere, intentional.",
    ingredients: "quince · ginger · verjus",
    pairing: { name: "Genmaicha", region: "Shizuoka" },
  },
  {
    numeral: "VIII",
    index: 8,
    title: "The Hearth",
    description:
      "Aged duck, lacquered seven times in its own glaze, served beside a single fig and a spoon of bone marrow custard.",
    ingredients: "aged duck · black fig · marrow · sherry",
    pairing: { name: "Syrah", region: "Northern Rhône", vintage: "2017" },
  },
  {
    numeral: "IX",
    index: 9,
    title: "Field & Stone",
    description:
      "Dry-aged ribeye, cooked over vine cuttings, finished with a sauce of red wine, marrow, and burnt onion.",
    ingredients: "ribeye · vine cuttings · cipollini · bordelaise",
    pairing: { name: "Cabernet Franc", region: "Loire Valley", vintage: "2019" },
  },
  {
    numeral: "X",
    index: 10,
    title: "Cellar",
    description:
      "Three farmhouse cheeses, each older than the next. Served with sourdough toasted in beef fat and quince paste.",
    ingredients: "comté 36mo · stichelton · brebirousse",
    pairing: { name: "Vin Jaune", region: "Jura", vintage: "2014" },
  },
  {
    numeral: "XI",
    index: 11,
    title: "Twilight",
    description:
      "Burnt honey ice cream, layered with rye crumb, sea salt, and a single nasturtium leaf for green relief.",
    ingredients: "burnt honey · rye · maldon · nasturtium",
    pairing: { name: "Tokaji Aszú 5 Puttonyos", region: "Hungary", vintage: "2016" },
  },
  {
    numeral: "XII",
    index: 12,
    title: "Goodnight",
    description:
      "A small dark chocolate, filled with smoked olive oil and the last raspberry of the season. Served with coffee.",
    ingredients: "70% chocolate · smoked oil · raspberry",
    pairing: { name: "Single-Estate Espresso", region: "Yirgacheffe" },
  },
];

export type Pillar = {
  title: string;
  body: string;
};

export const pillars: Pillar[] = [
  {
    title: "Provenance",
    body: "Every ingredient travels less than a hundred kilometres before it touches the counter. We know the names of the people who grew it, raised it, dived for it.",
  },
  {
    title: "Restraint",
    body: "A plate is finished when nothing else can be removed. We resist garnish, we resist height, we resist the temptation to perform — and the dish, finally, can speak.",
  },
  {
    title: "Ritual",
    body: "Service is choreographed in twelve movements. Each plate arrives precisely when it must, in silence if silence is correct, and never a second sooner.",
  },
];

export type TimelineEntry = {
  year: string;
  title: string;
  body: string;
};

export const chefTimeline: TimelineEntry[] = [
  {
    year: "2003",
    title: "An apprenticeship in Kyoto",
    body: "Three years under Master Hiroshi Tanaka at a kappō counter that had served the same families for four generations.",
  },
  {
    year: "2008",
    title: "Mas du Soleil — Provence",
    body: "Saucier, then sous-chef. The first Michelin star on her shoulder, the first time she signed her own name on a tasting card.",
  },
  {
    year: "2014",
    title: "Brae — Birregurra, Australia",
    body: "Two seasons working the kitchen garden. She returned with a thesis on what proximity actually tastes like.",
  },
  {
    year: "2019",
    title: "Æther opens",
    body: "Twelve seats, one menu, no à la carte. The first reservation list closed in seven minutes.",
  },
  {
    year: "2024",
    title: "Three stars",
    body: "Awarded the third star in the Guide's spring revision. She closed the kitchen for two days and called every supplier personally.",
  },
];
