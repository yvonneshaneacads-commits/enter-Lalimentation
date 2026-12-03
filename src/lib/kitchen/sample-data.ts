// Sample kitchen used for the design preview. Once the shared kitchen is
// connected these records are replaced by the household's real data.

import type {
  FridgeCategory,
  FridgeItem,
  HouseholdMember,
  Ingredient,
  JournalEntry,
  PlanEntry,
  Recipe,
} from "./types";

type L = { en: string; fr: string };

type SampleRecipe = {
  id: string;
  title: L;
  description: L;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  tags: string[];
  ingredients: Array<{ amount?: number; unit?: string; name: L }>;
  steps: L[];
  notes?: L;
  addedBy: string;
  sourceUrl?: string;
  sourceLabel?: string;
  cover: Recipe["cover"];
  accent: Recipe["accent"];
  lastCooked?: string;
};

type SampleFridge = {
  id: string;
  name: L;
  amount?: number;
  unit?: string;
  category: FridgeCategory;
  expiresOn?: string;
  addedBy?: string;
};

type SampleJournal = {
  id: string;
  date: string;
  kind: JournalEntry["kind"];
  title: L;
  body?: L;
  url?: string;
  platform?: JournalEntry["platform"];
  recipeId?: string;
  author: string;
};

const recipes: SampleRecipe[] = [
  {
    id: "ratatouille",
    title: { en: "Maman's slow ratatouille", fr: "La ratatouille de Maman" },
    description: {
      en: "The one that tastes like a Sunday afternoon. Every vegetable gets its own turn in the pan before they meet.",
      fr: "Celle qui a le goût d'un dimanche après-midi. Chaque légume passe seul dans la poêle avant les retrouvailles.",
    },
    servings: 4,
    prepMinutes: 20,
    cookMinutes: 45,
    tags: ["dinner", "vegetarian", "one pot"],
    addedBy: "Maman",
    lastCooked: "2026-11-29",
    notes: {
      en: "Maman says: do not rush the aubergine, and a pinch of sugar at the end.",
      fr: "Maman dit : ne bouscule pas l'aubergine, et une pincée de sucre à la fin.",
    },
    cover: "bake",
    accent: "terracotta",
    ingredients: [
      { amount: 2, name: { en: "aubergines", fr: "aubergines" } },
      { amount: 3, name: { en: "courgettes", fr: "courgettes" } },
      { amount: 2, name: { en: "red peppers", fr: "poivrons rouges" } },
      { amount: 5, name: { en: "tomatoes", fr: "tomates" } },
      { amount: 1, name: { en: "onion", fr: "oignon" } },
      { amount: 3, unit: "cloves", name: { en: "garlic", fr: "ail" } },
      { amount: 4, unit: "tbsp", name: { en: "olive oil", fr: "huile d'olive" } },
      { amount: 1, unit: "tsp", name: { en: "thyme", fr: "thym" } },
    ],
    steps: [
      {
        en: "Dice the aubergine and salt it for ten minutes while you chop the rest.",
        fr: "Coupe l'aubergine en dés, sale-la dix minutes pendant que tu prépares le reste.",
      },
      {
        en: "Brown the aubergine in olive oil until it slumps, then move it to a plate.",
        fr: "Fais dorer l'aubergine à l'huile d'olive jusqu'à ce qu'elle s'affaisse, puis réserve-la.",
      },
      {
        en: "Soften the onion, then the peppers, then the courgettes, one at a time.",
        fr: "Fais fondre l'oignon, puis les poivrons, puis les courgettes, un par un.",
      },
      {
        en: "Add the tomatoes, garlic and thyme. Let everything simmer gently for 25 minutes.",
        fr: "Ajoute les tomates, l'ail et le thym. Laisse mijoter doucement 25 minutes.",
      },
      {
        en: "Fold the aubergine back in, taste, and give it a pinch of sugar if it needs it.",
        fr: "Remets l'aubergine, goûte, et ajoute une pincée de sucre si besoin.",
      },
    ],
  },
  {
    id: "lemon-chicken",
    title: { en: "Lemon and thyme roast chicken", fr: "Poulet rôti au citron et au thym" },
    description: {
      en: "Crisp skin, lemons tucked underneath, and a pan of golden potatoes soaking up everything.",
      fr: "Une peau croustillante, des citrons glissés dessous, et des pommes de terre dorées qui boivent tout le jus.",
    },
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 75,
    tags: ["dinner", "sunday"],
    addedBy: "You",
    cover: "bake",
    accent: "butter",
    ingredients: [
      { amount: 1, name: { en: "whole chicken", fr: "poulet entier" } },
      { amount: 2, name: { en: "lemons", fr: "citrons" } },
      { amount: 6, unit: "sprigs", name: { en: "thyme", fr: "thym" } },
      { amount: 800, unit: "g", name: { en: "potatoes", fr: "pommes de terre" } },
      { amount: 3, unit: "tbsp", name: { en: "olive oil", fr: "huile d'olive" } },
      { amount: 4, unit: "cloves", name: { en: "garlic", fr: "ail" } },
    ],
    steps: [
      {
        en: "Heat the oven to 200°C and halve the potatoes.",
        fr: "Préchauffe le four à 200 °C et coupe les pommes de terre en deux.",
      },
      {
        en: "Rub the chicken with olive oil, salt and pepper, and tuck the lemon halves and thyme inside.",
        fr: "Masse le poulet avec l'huile, le sel et le poivre, et glisse les demi-citrons et le thym à l'intérieur.",
      },
      {
        en: "Scatter potatoes and garlic in the tin and sit the chicken on top.",
        fr: "Répartis pommes de terre et ail dans le plat et pose le poulet par-dessus.",
      },
      {
        en: "Roast for 70–75 minutes, spooning the juices over the potatoes twice.",
        fr: "Rôtis 70 à 75 minutes, en arrosant les pommes de terre de jus deux fois.",
      },
      {
        en: "Rest for ten minutes before carving, then squeeze the roasted lemon over everything.",
        fr: "Laisse reposer dix minutes, puis presse le citron rôti sur l'ensemble.",
      },
    ],
  },
  {
    id: "mushroom-risotto",
    title: { en: "Mushroom risotto for two", fr: "Risotto aux champignons pour deux" },
    description: {
      en: "A quiet weeknight dinner: creamy rice, a heap of mushrooms, and a last-minute knob of butter.",
      fr: "Un dîner tranquille en semaine : du riz crémeux, une montagne de champignons, et une noix de beurre à la fin.",
    },
    servings: 2,
    prepMinutes: 10,
    cookMinutes: 30,
    tags: ["dinner", "quick"],
    addedBy: "You",
    lastCooked: "2026-12-01",
    cover: "bowl",
    accent: "sage",
    ingredients: [
      { amount: 200, unit: "g", name: { en: "risotto rice", fr: "riz à risotto" } },
      { amount: 300, unit: "g", name: { en: "mushrooms", fr: "champignons" } },
      { amount: 1, name: { en: "shallot", fr: "échalote" } },
      { amount: 1, unit: "l", name: { en: "vegetable stock", fr: "bouillon de légumes" } },
      { amount: 40, unit: "g", name: { en: "parmesan", fr: "parmesan" } },
      { amount: 30, unit: "g", name: { en: "butter", fr: "beurre" } },
    ],
    steps: [
      {
        en: "Sear the mushrooms in a wide pan until deeply golden, then set aside.",
        fr: "Fais revenir les champignons dans une grande poêle jusqu'à ce qu'ils soient bien dorés, puis réserve.",
      },
      {
        en: "Soften the shallot, add the rice and toast it for a minute.",
        fr: "Fais fondre l'échalote, ajoute le riz et torréfie-le une minute.",
      },
      {
        en: "Add the stock a ladle at a time, stirring, for about 18 minutes.",
        fr: "Ajoute le bouillon louche par louche en remuant, pendant environ 18 minutes.",
      },
      {
        en: "Fold in the mushrooms, butter and parmesan off the heat.",
        fr: "Hors du feu, incorpore les champignons, le beurre et le parmesan.",
      },
      {
        en: "Rest for two minutes, then serve with plenty of black pepper.",
        fr: "Laisse reposer deux minutes et sers avec beaucoup de poivre noir.",
      },
    ],
  },
  {
    id: "lentil-soup",
    title: { en: "Green lentil soup with lemon", fr: "Soupe de lentilles vertes au citron" },
    description: {
      en: "The fridge-clearing soup: lentils, a tired carrot, whatever greens are left, and lemon at the end.",
      fr: "La soupe qui vide le frigo : lentilles, une carotte fatiguée, les légumes verts restants, et du citron à la fin.",
    },
    servings: 6,
    prepMinutes: 10,
    cookMinutes: 35,
    tags: ["lunch", "freezer friendly", "vegetarian"],
    addedBy: "Maman",
    cover: "soup",
    accent: "sage",
    ingredients: [
      { amount: 300, unit: "g", name: { en: "green lentils", fr: "lentilles vertes" } },
      { amount: 2, name: { en: "carrots", fr: "carottes" } },
      { amount: 1, name: { en: "onion", fr: "oignon" } },
      { amount: 2, unit: "cloves", name: { en: "garlic", fr: "ail" } },
      { amount: 150, unit: "g", name: { en: "spinach", fr: "épinards" } },
      { amount: 1, name: { en: "lemon", fr: "citron" } },
      { amount: 1.2, unit: "l", name: { en: "stock", fr: "bouillon" } },
    ],
    steps: [
      {
        en: "Sweat the onion and carrot in olive oil for eight minutes.",
        fr: "Fais suer l'oignon et la carotte dans l'huile d'olive huit minutes.",
      },
      {
        en: "Add garlic, lentils and stock. Simmer for 25 minutes until the lentils are soft.",
        fr: "Ajoute l'ail, les lentilles et le bouillon. Mijote 25 minutes jusqu'à ce que les lentilles soient tendres.",
      },
      {
        en: "Stir in the spinach and let it wilt.",
        fr: "Incorpore les épinards et laisse-les tomber.",
      },
      {
        en: "Finish with lemon juice, salt and a swirl of olive oil.",
        fr: "Termine avec le jus de citron, du sel et un filet d'huile d'olive.",
      },
    ],
  },
  {
    id: "tomato-tart",
    title: { en: "Tomato tart with mustard", fr: "Tarte à la tomate et à la moutarde" },
    description: {
      en: "Puff pastry, a thin coat of mustard, tomatoes with their faces up. Fifteen minutes of work, mostly oven time.",
      fr: "Une pâte feuilletée, une fine couche de moutarde, des tomates bien rangées. Quinze minutes de travail, le reste au four.",
    },
    servings: 6,
    prepMinutes: 15,
    cookMinutes: 35,
    tags: ["lunch", "vegetarian", "to share"],
    addedBy: "You",
    cover: "tart",
    accent: "blush",
    ingredients: [
      { amount: 1, name: { en: "puff pastry sheet", fr: "pâte feuilletée" } },
      { amount: 2, unit: "tbsp", name: { en: "Dijon mustard", fr: "moutarde de Dijon" } },
      { amount: 700, unit: "g", name: { en: "tomatoes", fr: "tomates" } },
      { amount: 100, unit: "g", name: { en: "gruyère", fr: "gruyère" } },
      { amount: 1, unit: "tbsp", name: { en: "olive oil", fr: "huile d'olive" } },
      { amount: 1, unit: "tsp", name: { en: "dried oregano", fr: "origan séché" } },
    ],
    steps: [
      {
        en: "Heat the oven to 200°C. Roll the pastry onto a lined tray and score a border.",
        fr: "Préchauffe le four à 200 °C. Pose la pâte sur une plaque chemisée et marque une bordure.",
      },
      {
        en: "Spread the mustard inside the border, then scatter the cheese.",
        fr: "Étale la moutarde à l'intérieur de la bordure, puis répartis le fromage.",
      },
      {
        en: "Arrange the tomato slices, season, and drizzle with oil and oregano.",
        fr: "Dispose les tranches de tomates, assaisonne, et arrose d'huile et d'origan.",
      },
      {
        en: "Bake for 30–35 minutes until the edges are deep gold. Eat warm or at room temperature.",
        fr: "Enfourne 30 à 35 minutes jusqu'à ce que les bords soient bien dorés. Sers tiède ou à température ambiante.",
      },
    ],
  },
  {
    id: "lemon-pots",
    title: { en: "Little lemon pots", fr: "Petits pots au citron" },
    description: {
      en: "Four ingredients, six small glasses, and a spoon of cream on top. The easiest thing to bring to a table.",
      fr: "Quatre ingrédients, six petits verres, et une cuillère de crème dessus. Le dessert le plus simple à poser sur la table.",
    },
    servings: 6,
    prepMinutes: 15,
    cookMinutes: 10,
    tags: ["dessert", "make ahead"],
    addedBy: "Maman",
    cover: "jar",
    accent: "butter",
    ingredients: [
      { amount: 4, name: { en: "lemons", fr: "citrons" } },
      { amount: 150, unit: "g", name: { en: "sugar", fr: "sucre" } },
      { amount: 4, name: { en: "eggs", fr: "œufs" } },
      { amount: 150, unit: "g", name: { en: "butter", fr: "beurre" } },
      { amount: 200, unit: "ml", name: { en: "double cream", fr: "crème entière" } },
    ],
    steps: [
      {
        en: "Whisk the lemon zest, juice, sugar and eggs in a bowl over simmering water.",
        fr: "Fouette les zestes, le jus, le sucre et les œufs dans un bol posé sur de l'eau frémissante.",
      },
      {
        en: "Keep whisking for eight minutes until it thickens, then take it off the heat.",
        fr: "Continue de fouetter huit minutes jusqu'à ce que le mélange épaississe, puis retire du feu.",
      },
      {
        en: "Stir in the butter piece by piece until glossy.",
        fr: "Incorpore le beurre morceau par morceau jusqu'à ce que ce soit brillant.",
      },
      {
        en: "Pour into small glasses and chill for at least three hours.",
        fr: "Verse dans de petits verres et laisse prendre au frais au moins trois heures.",
      },
      {
        en: "Whip the cream and spoon it on just before serving.",
        fr: "Monte la crème et pose-la à la cuillère juste avant de servir.",
      },
    ],
  },
  {
    id: "brioche",
    title: { en: "Sunday brioche", fr: "La brioche du dimanche" },
    description: {
      en: "A soft, buttery loaf for breakfast. Start it the night before and let the fridge do the slow work.",
      fr: "Une brioche moelleuse et beurrée pour le petit déjeuner. Commence la veille et laisse le frigo faire le travail.",
    },
    servings: 8,
    prepMinutes: 25,
    cookMinutes: 30,
    tags: ["breakfast", "baking", "weekend"],
    addedBy: "Maman",
    cover: "bread",
    accent: "terracotta",
    ingredients: [
      { amount: 500, unit: "g", name: { en: "strong flour", fr: "farine à brioche" } },
      { amount: 10, unit: "g", name: { en: "dried yeast", fr: "levure sèche" } },
      { amount: 60, unit: "g", name: { en: "sugar", fr: "sucre" } },
      { amount: 4, name: { en: "eggs", fr: "œufs" } },
      { amount: 200, unit: "g", name: { en: "butter", fr: "beurre" } },
      { amount: 8, unit: "g", name: { en: "salt", fr: "sel" } },
      { amount: 80, unit: "ml", name: { en: "milk", fr: "lait" } },
    ],
    steps: [
      {
        en: "Mix the flour, yeast, sugar and salt, then add the eggs and milk.",
        fr: "Mélange la farine, la levure, le sucre et le sel, puis ajoute les œufs et le lait.",
      },
      {
        en: "Knead for ten minutes, then work in the soft butter a little at a time.",
        fr: "Pétris dix minutes, puis incorpore le beurre mou petit à petit.",
      },
      { en: "Cover and leave in the fridge overnight.", fr: "Couvre et laisse au frigo toute la nuit." },
      {
        en: "Shape into a loaf, prove for two hours, and brush with beaten egg.",
        fr: "Façonne une brioche, laisse lever deux heures, et dore à l'œuf battu.",
      },
      {
        en: "Bake at 180°C for 30 minutes until deep brown. Cool before slicing.",
        fr: "Enfourne à 180 °C 30 minutes jusqu'à ce qu'elle soit bien dorée. Laisse refroidir avant de trancher.",
      },
    ],
  },
  {
    id: "oat-jars",
    title: { en: "Overnight oat jars", fr: "Bocaux de flocons d'avoine" },
    description: {
      en: "Two jars for a slow morning: oats, yogurt, grated apple, and a spoon of jam at the bottom.",
      fr: "Deux bocaux pour un matin tranquille : avoine, yaourt, pomme râpée et une cuillère de confiture au fond.",
    },
    servings: 2,
    prepMinutes: 10,
    cookMinutes: 0,
    tags: ["breakfast", "make ahead", "no cook"],
    addedBy: "You",
    cover: "jar",
    accent: "blush",
    ingredients: [
      { amount: 100, unit: "g", name: { en: "oats", fr: "flocons d'avoine" } },
      { amount: 250, unit: "g", name: { en: "yogurt", fr: "yaourt" } },
      { amount: 1, name: { en: "apple", fr: "pomme" } },
      { amount: 2, unit: "tbsp", name: { en: "jam", fr: "confiture" } },
      { amount: 1, unit: "tbsp", name: { en: "honey", fr: "miel" } },
      { amount: 20, unit: "g", name: { en: "almonds", fr: "amandes" } },
    ],
    steps: [
      { en: "Spoon the jam into the bottom of two jars.", fr: "Dépose une cuillère de confiture au fond de deux bocaux." },
      {
        en: "Stir the oats, yogurt, grated apple and honey together and divide between the jars.",
        fr: "Mélange l'avoine, le yaourt, la pomme râpée et le miel, puis répartis dans les bocaux.",
      },
      {
        en: "Top with almonds, cover, and chill overnight.",
        fr: "Ajoute les amandes, couvre, et laisse au frais toute la nuit.",
      },
    ],
  },
];

const fridge: SampleFridge[] = [
  { id: "f1", name: { en: "aubergines", fr: "aubergines" }, amount: 2, category: "fridge", addedBy: "Maman" },
  { id: "f2", name: { en: "courgettes", fr: "courgettes" }, amount: 3, category: "fridge", addedBy: "Maman" },
  { id: "f3", name: { en: "tomatoes", fr: "tomates" }, amount: 6, category: "fridge", expiresOn: "2026-12-05" },
  { id: "f4", name: { en: "mushrooms", fr: "champignons" }, amount: 300, unit: "g", category: "fridge", expiresOn: "2026-12-04" },
  { id: "f5", name: { en: "gruyère", fr: "gruyère" }, amount: 120, unit: "g", category: "fridge" },
  { id: "f6", name: { en: "butter", fr: "beurre" }, amount: 250, unit: "g", category: "fridge" },
  { id: "f7", name: { en: "eggs", fr: "œufs" }, amount: 8, category: "fridge" },
  { id: "f8", name: { en: "yogurt", fr: "yaourt" }, amount: 500, unit: "g", category: "fridge", expiresOn: "2026-12-08" },
  { id: "f9", name: { en: "lemons", fr: "citrons" }, amount: 3, category: "fridge" },
  { id: "f10", name: { en: "parmesan", fr: "parmesan" }, amount: 80, unit: "g", category: "fridge" },
  { id: "f11", name: { en: "spinach", fr: "épinards" }, amount: 150, unit: "g", category: "freezer" },
  { id: "f12", name: { en: "peas", fr: "petits pois" }, amount: 500, unit: "g", category: "freezer" },
  { id: "f13", name: { en: "green lentils", fr: "lentilles vertes" }, amount: 500, unit: "g", category: "pantry" },
  { id: "f14", name: { en: "risotto rice", fr: "riz à risotto" }, amount: 400, unit: "g", category: "pantry" },
  { id: "f15", name: { en: "strong flour", fr: "farine" }, amount: 1, unit: "kg", category: "pantry" },
  { id: "f16", name: { en: "oats", fr: "flocons d'avoine" }, amount: 500, unit: "g", category: "pantry" },
  { id: "f17", name: { en: "olive oil", fr: "huile d'olive" }, amount: 1, unit: "bottle", category: "pantry" },
  { id: "f18", name: { en: "garlic", fr: "ail" }, amount: 1, unit: "head", category: "pantry" },
];

const journal: SampleJournal[] = [
  {
    id: "j1",
    date: "2026-12-03",
    kind: "note",
    title: { en: "Ratatouille again, and better", fr: "Encore la ratatouille, en mieux" },
    body: {
      en: "Doubled the aubergine and let it go ten minutes longer. Maman was right about the sugar.",
      fr: "J'ai doublé l'aubergine et laissé mijoter dix minutes de plus. Maman avait raison pour le sucre.",
    },
    author: "You",
  },
  {
    id: "j2",
    date: "2026-12-03",
    kind: "link",
    title: { en: "Apple galette for Sunday", fr: "Galette aux pommes pour dimanche" },
    body: {
      en: "The one with the rough edges and the almond cream. Save it for the weekend.",
      fr: "Celle aux bords irréguliers et à la crème d'amande. À garder pour le week-end.",
    },
    url: "https://www.youtube.com/results?search_query=apple+galette+recipe",
    platform: "youtube",
    author: "Maman",
  },
  {
    id: "j3",
    date: "2026-12-01",
    kind: "cooked",
    title: { en: "Mushroom risotto for two", fr: "Risotto aux champignons pour deux" },
    recipeId: "mushroom-risotto",
    body: {
      en: "A splash of white wine instead of the first ladle of stock. Worth repeating.",
      fr: "Un trait de vin blanc à la place de la première louche de bouillon. À refaire.",
    },
    author: "You",
  },
  {
    id: "j4",
    date: "2026-11-29",
    kind: "link",
    title: { en: "Christmas biscuits to make together", fr: "Biscuits de Noël à faire à deux" },
    body: { en: "Found a whole board of them. Pick three.", fr: "Tout un tableau de biscuits. Choisis-en trois." },
    url: "https://www.pinterest.com/search/pins/?q=christmas%20biscuits",
    platform: "pinterest",
    author: "Maman",
  },
  {
    id: "j5",
    date: "2026-11-27",
    kind: "note",
    title: { en: "Freezer inventory", fr: "Inventaire du congélateur" },
    body: {
      en: "Two tubs of lentil soup, one bag of spinach, peas. Eat the soup before the new year.",
      fr: "Deux boîtes de soupe de lentilles, un sachet d'épinards, des petits pois. Manger la soupe avant le nouvel an.",
    },
    author: "Maman",
  },
];

const plan: PlanEntry[] = [
  { id: "p1", date: "2026-11-30", slot: "dinner", recipeId: "lentil-soup", servings: 4 },
  { id: "p2", date: "2026-12-01", slot: "dinner", recipeId: "mushroom-risotto", servings: 2 },
  { id: "p3", date: "2026-12-02", slot: "lunch", recipeId: "tomato-tart", servings: 4 },
  { id: "p4", date: "2026-12-03", slot: "breakfast", recipeId: "oat-jars", servings: 2 },
  { id: "p5", date: "2026-12-03", slot: "dinner", recipeId: "lemon-chicken", servings: 4 },
  { id: "p6", date: "2026-12-04", slot: "dinner", recipeId: "ratatouille", servings: 4 },
  { id: "p7", date: "2026-12-05", slot: "lunch", recipeId: "tomato-tart", servings: 6 },
  { id: "p8", date: "2026-12-06", slot: "breakfast", recipeId: "brioche", servings: 8 },
  { id: "p9", date: "2026-12-06", slot: "dinner", recipeId: "lemon-pots", servings: 6 },
];

export const sampleMembers: HouseholdMember[] = [
  { id: "maman", name: "Maman", role: "Keeper of the ratatouille" },
  { id: "you", name: "You", role: "Chief taster" },
];

export function sampleRecipes(lang: string): Recipe[] {
  const pick = (value: L) => (lang === "fr" ? value.fr : value.en);
  return recipes.map((recipe) => ({
    ...recipe,
    title: pick(recipe.title),
    description: pick(recipe.description),
    notes: recipe.notes ? pick(recipe.notes) : undefined,
    ingredients: recipe.ingredients.map(
      (ingredient): Ingredient => ({
        amount: ingredient.amount,
        unit: ingredient.unit,
        name: pick(ingredient.name),
      }),
    ),
    steps: recipe.steps.map(pick),
  }));
}

export function sampleFridge(lang: string): FridgeItem[] {
  return fridge.map((item) => ({ ...item, name: lang === "fr" ? item.name.fr : item.name.en }));
}

export function sampleJournal(lang: string): JournalEntry[] {
  return journal.map((entry) => ({
    ...entry,
    title: lang === "fr" ? entry.title.fr : entry.title.en,
    body: entry.body ? (lang === "fr" ? entry.body.fr : entry.body.en) : undefined,
    author: entry.author === "You" && lang === "fr" ? "Toi" : entry.author,
  }));
}

export function samplePlan(): PlanEntry[] {
  return plan;
}
