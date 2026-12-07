/* Family Menu 2027 – meal nutrition estimates.
 *
 * Each meal description is matched to its ingredients, and typical values for ONE ADULT PORTION
 * of each ingredient are added up. Values are rounded averages from standard food-composition
 * tables (cooked weights). They are estimates: real amounts depend on portion size and recipe.
 *
 * Per ingredient: k = kcal, p = protein g, c = carbohydrate g, f = fat g, fb = fibre g,
 * fe = iron mg, ca = calcium mg, vc = vitamin C mg, t = notable nutrients (A, O3, B12, FOL, K).
 */
(function (global) {
  const I = (k, p, c, f, fb, fe, ca, vc, t) => ({ k, p, c, f, fb, fe, ca, vc, t: t || [] });

  // ---- Main protein foods (one adult portion) ----
  const PROTEIN = [
    [/\b(salmon|trout|trucha|mackerel|sardine|pilchard|herring|saury|omena|small-fish)(s|es)?\b/, I(250, 26, 0, 15, 0, 1, 40, 0, ["O3", "B12"]), "Oily fish, 120 g"],
    [/\btuna\b/, I(140, 29, 0, 2, 0, 1.3, 15, 0, ["B12", "O3"]), "Tuna, 110 g"],
    [/\b(fish|cod|tilapia|pollock|hake|merluza|haddock|plaice|bream|halibut|catfish|snapper|corvina|barramundi|flathead|hoki|pomfret|ceviche)(es|s)?\b/, I(140, 30, 0, 2, 0, 0.6, 25, 0, ["B12"]), "White fish, 130 g"],
    [/\b(chicken|pollo|doro wat)\b/, I(200, 32, 0, 7, 0, 1.1, 15, 0, ["B12"]), "Chicken, 120 g"],
    [/\bturkey\b/, I(180, 33, 0, 4, 0, 1.3, 15, 0, ["B12"]), "Turkey, 120 g"],
    [/\b(beef|lamb|goat|steak|mince|nyama|carne asada|pot roast|bulgogi|meatballs|meatloaf|suya|souvlaki)\b/, I(230, 28, 0, 12, 0, 2.8, 15, 0, ["B12"]), "Lean red meat, 110 g"],
    [/\b(tofu|mapo)\b/, I(190, 20, 4, 11, 2, 3.5, 350, 0, []), "Tofu, 150 g"],
    [/\bsoya\b/, I(170, 26, 15, 1, 7, 4.5, 140, 0, ["FOL"]), "Soya chunks, 50 g dry"],
    [/\bpaneer\b/, I(290, 18, 4, 22, 0, 0.2, 400, 0, ["B12"]), "Paneer, 100 g"],
    [/\bhalloumi\b/, I(260, 17, 2, 20, 0, 0.2, 560, 0, ["B12"]), "Halloumi, 80 g"],
    [/\b(lentil|dal|dhal|misir|khichdi|khichuri|sambar|mung|moong|ndengu|green-gram|split-pea)\b/, I(230, 18, 40, 1, 15, 6.6, 40, 3, ["FOL", "K"]), "Lentils, 1 cup cooked"],
    [/\b(chickpea|chana|falafel|shiro)\b/, I(270, 15, 45, 4, 12, 4.7, 80, 2, ["FOL", "K"]), "Chickpeas, 1 cup cooked"],
    [/\b(bean|beans|rajma|feijão|githeri|moi moi|akara|ful medames|red-red|porotos|tacu tacu|pigeon-pea|cassoulet|fasolada|fagioli)\b/, I(225, 15, 40, 1, 13, 3.6, 70, 1, ["FOL", "K"]), "Beans, 1 cup cooked"],
    [/\b(egg|eggs|omelette|frittata|shakshuka|tortilla, salad|spanish tortilla|huevos|perico|quiche|bhurji|zucchini slice)\b/, I(145, 12.5, 1, 10, 0, 1.8, 55, 0, ["B12"]), "Eggs, 2"],
    [/groundnut-and-vegetable|pumpkin-and-groundnut|groundnut stew|tofu-and-groundnut/, I(230, 10, 6, 19, 3, 1.2, 35, 0, []), "Groundnuts, 40 g"],
    [/\b(egusi|melon-seed)\b/, I(170, 9, 3, 14, 1, 2.2, 15, 0, []), "Melon seeds, 30 g"],
  ];
  // ---- Starchy foods ----
  const STARCH = [
    [/\b(biryani|pilaf|jollof|fried rice|rice|bibimbap|kimbap|risotto|khichdi|khichuri)\b/, I(205, 4.5, 44, 0.5, 1.5, 0.5, 15, 0, []), "Rice, 1 cup cooked"],
    [/\b(congee|juk)\b/, I(110, 2.5, 24, 0.3, 0.5, 0.3, 10, 0, []), "Rice porridge"],
    [/\b(roti|chapati|paratha|rolex)\b/, I(240, 7, 36, 7, 5, 2, 30, 0, []), "Whole-wheat roti, 2"],
    [/\b(pasta|spaghetti|macaroni|lasagne|cannelloni|shells|noodle|noodles|pho|pad thai)\b/, I(280, 10, 55, 2, 5, 2, 25, 0, []), "Pasta or noodles, 1 cup cooked"],
    [/\b(potato|potatoes|mash|causa|huancaína|cottage pie|fish pie|shepherd's pie|chowder)\b/, I(200, 5, 45, 0.3, 4.5, 1.5, 25, 25, ["K"]), "Potatoes, 250 g"],
    [/\b(sweet potato|sweet-potato|kumara)\b/, I(180, 4, 41, 0.3, 6.5, 1.4, 75, 4, ["A", "K"]), "Sweet potato, 200 g"],
    [/\b(ugali|pap|maize|cornmeal|polenta|githeri)\b/, I(280, 6, 60, 1.5, 4, 1.2, 5, 0, []), "Maize meal, 250 g cooked"],
    [/\binjera\b/, I(200, 7, 40, 1, 4, 3, 50, 0, []), "Injera"],
    [/\barepa|arepas\b/, I(200, 4, 40, 3, 3, 1, 10, 0, []), "Arepa"],
    [/\b(tortilla|taco|burrito|quesadilla|enchilada|fajita|nacho|huevos rancheros)(s|es)?\b/, I(130, 3.5, 26, 2, 3, 1, 50, 0, []), "Tortillas, 2"],
    [/\b(wrap|wraps|pitta)\b/, I(180, 6, 32, 3.5, 4, 1.8, 50, 0, []), "Whole-wheat wrap"],
    [/\b(toast|bread|sandwich|sandwiches|bun|buns|roll|crispbread|rye|cornbread|crumpet|grilled cheese)\b/, I(170, 8, 30, 2.5, 5, 1.8, 60, 0, []), "Whole-grain bread, 2 slices"],
    [/\b(quiche|pastry|empanada|empanadas)\b|(?<!cottage |fish |shepherd's )\bpie\b/, I(220, 4, 20, 14, 1, 1, 20, 0, []), "Pastry"],
    [/\bpizza\b/, I(250, 9, 40, 5, 4, 2, 60, 2, []), "Whole-wheat pizza base"],
    [/\bmuffin\b/, I(180, 4, 30, 6, 4, 2, 40, 0, []), "Bran muffin"],
    [/grain bowl/, I(200, 6, 40, 2, 5, 1.5, 20, 0, []), "Whole grains, 1 cup cooked"],
    [/\b(quinoa)\b/, I(185, 7, 33, 3, 4, 2.3, 25, 0, ["FOL"]), "Quinoa, 1 cup cooked"],
    [/\b(couscous|bulgur)\b/, I(170, 6, 35, 0.5, 5, 1.3, 15, 0, []), "Couscous or bulgur, 1 cup"],
    [/\bbarley\b/, I(190, 3.5, 44, 0.7, 6, 2, 15, 0, []), "Barley, 1 cup cooked"],
    [/\bcassava\b/, I(240, 2, 57, 0.4, 2.7, 0.4, 25, 30, ["K"]), "Cassava, 150 g"],
    [/\bplantain\b/, I(175, 1.2, 47, 0.3, 3.4, 0.9, 3, 15, ["A", "K"]), "Plantain, 150 g"],
    [/\byam\b/, I(175, 2.3, 41, 0.2, 6, 0.8, 20, 18, ["K"]), "Yam, 150 g"],
    [/\btaro\b/, I(210, 0.8, 51, 0.2, 7, 1, 27, 7, ["K"]), "Taro, 150 g"],
    [/\bfufu\b/, I(300, 2, 72, 0.5, 3, 0.8, 30, 10, []), "Fufu, 200 g"],
    [/\b(idli|dosa)\b/, I(220, 6, 42, 3, 2, 1.5, 20, 0, []), "Idli or dosa"],
    [/\b(poha|upma)\b/, I(210, 4, 44, 2, 2, 4, 15, 2, []), "Poha or upma"],
    [/\b(pancake|pancakes|waffle|waffles|crepe|chilla)\b/, I(260, 8, 36, 9, 4, 2, 120, 0, []), "Pancakes, 3 small"],
    [/\b(oat|oats|oatmeal|porridge|muesli|granola|oatcakes|wheat biscuits|cereal|millet|sorghum|buckwheat|avena|smoothie bowl)\b/, I(190, 7, 33, 3.5, 5, 2.5, 25, 0, []), "Oats or whole-grain cereal, 50 g"],
    [/\b(crackers|rice crackers)\b/, I(120, 3, 20, 3, 2, 1, 10, 0, []), "Crackers, 30 g"],
    [/\b(steamed corn|corn on the cob|roasted corn|roasted maize|popcorn)\b/, I(100, 3.5, 22, 1.5, 2.5, 0.5, 2, 6, []), "Corn"],
  ];
  // ---- Dairy ----
  const DAIRY = [
    [/\b(milk|soy milk|avena)\b/, I(120, 8.5, 12, 4.5, 0, 0.1, 300, 0, ["B12"]), "Milk, 250 ml"],
    [/\b(yogurt|yoghurt|raita|skyr|amasi|sour milk|parfait)\b/, I(100, 9, 10, 3, 0, 0.1, 250, 1, ["B12"]), "Plain yogurt, 150 g"],
    [/\b(cottage cheese|quark|ricotta)\b/, I(100, 11, 4, 4.5, 0, 0.1, 85, 0, ["B12"]), "Cottage cheese, 100 g"],
    [/\b(cheese|feta|mozzarella)\b/, I(115, 7, 1, 9, 0, 0.1, 200, 0, ["B12"]), "Cheese, 30 g"],
  ];
  // ---- Vegetables (one cooked portion ~150 g, or a salad) ----
  const VEG_WORDS = /spinach|palak|kale|sukuma|amaranth|chard|silverbeet|greens|cabbage|bok choy|broccoli|cauliflower|carrot|pumpkin|squash|pepper|capsicum|tomato|zucchini|courgette|eggplant|aubergine|okra|green bean|peas\b|mushroom|leek|beetroot|parsnip|celeriac|asparagus|brussels|radish|bean sprouts|cucumber|lettuce|salad|vegetable|veg\b|kimchi|slaw|kachumbari|salsa/;
  const VEG_NUTR = [
    [/spinach|palak|kale|sukuma|amaranth|chard|silverbeet|greens|bok choy/, { fe: 2.5, ca: 120, vc: 25, t: ["A", "FOL", "K"] }],
    [/carrot|pumpkin|squash/, { vc: 6, t: ["A", "K"] }],
    [/pepper|capsicum|broccoli|cabbage|cauliflower|tomato|brussels|kachumbari|salsa|kimchi|slaw/, { vc: 45, t: ["K"] }],
    [/peas\b|green bean|okra|asparagus/, { fe: 1, vc: 12, t: ["FOL"] }],
  ];
  // ---- Extras ----
  const EXTRA = [
    [/\b(peanut-butter|peanut butter|groundnut paste)\b/, I(95, 4, 3, 8, 1, 0.3, 7, 0, []), "Peanut butter, 1 tbsp"],
    [/\b(ground nuts|ground walnuts|ground almonds|ground pecans|ground groundnuts|roasted groundnuts|ground roasted peanuts|ground peanuts|nuts|walnuts|almonds)\b/, I(90, 3, 3, 8, 1.5, 0.5, 30, 0, []), "Nuts, 15 g"],
    [/\b(seeds|flaxseed|sesame|chia)\b/, I(55, 2, 3, 4, 3, 0.6, 30, 0, ["O3"]), "Seeds, 10 g"],
    [/\bhummus\b/, I(100, 5, 9, 6, 4, 1.4, 25, 0, []), "Hummus, 4 tbsp"],
    [/\bavocado\b/, I(120, 1.5, 6, 11, 5, 0.4, 8, 7, ["K", "FOL"]), "Avocado, ½"],
    [/groundnut-chicken|peanut sauce|satay|maafe|peanut-tofu/, I(90, 4, 3, 7.5, 1, 0.3, 10, 0, []), "Groundnut sauce"],
    [/\bcoconut\b/, I(70, 0.7, 2, 7, 0, 0.5, 5, 0, []), "Light coconut milk"],
    [/\bmandazi\b/, I(150, 3, 22, 6, 1, 1, 15, 0, []), "Small mandazi"],
  ];
  // ---- Fruit (one portion) ----
  const FRUIT = [
    [/banana/, I(105, 1.3, 27, 0.4, 3, 0.3, 6, 10, ["K"]), "Banana"],
    [/strawberr/, I(50, 1, 12, 0.5, 3, 0.6, 25, 88, ["FOL"]), "Strawberries, 150 g"],
    [/berr/, I(55, 1, 13, 0.4, 3.5, 0.4, 15, 15, []), "Berries, 100 g"],
    [/mango/, I(90, 1.2, 22, 0.6, 2.5, 0.2, 17, 55, ["A", "FOL"]), "Mango, 150 g"],
    [/watermelon|melon/, I(55, 1, 13, 0.3, 1, 0.4, 12, 25, ["A"]), "Melon, 200 g"],
    [/grapefruit/, I(52, 1, 13, 0.2, 2, 0.1, 27, 38, ["A"]), "Grapefruit, ½"],
    [/mandarin|clementine/, I(90, 1.4, 23, 0.5, 3, 0.3, 65, 52, []), "Mandarins, 2"],
    [/orange/, I(62, 1.2, 15, 0.2, 3, 0.1, 52, 70, ["FOL"]), "Orange"],
    [/kiwi/, I(85, 1.6, 20, 0.7, 4, 0.5, 50, 128, ["K"]), "Kiwi, 2"],
    [/pineapple/, I(75, 0.8, 20, 0.2, 2, 0.4, 20, 72, []), "Pineapple, 150 g"],
    [/papaya|pawpaw/, I(65, 0.7, 16, 0.4, 2.5, 0.4, 30, 90, ["A", "FOL"]), "Papaya, 150 g"],
    [/guava/, I(70, 2.6, 14, 1, 5.4, 0.3, 18, 228, []), "Guava, 2"],
    [/persimmon/, I(120, 1, 31, 0.3, 6, 0.3, 13, 13, ["A"]), "Persimmon"],
    [/peach/, I(60, 1.4, 14, 0.4, 2.3, 0.4, 9, 10, ["A"]), "Peach"],
    [/plum/, I(60, 0.9, 15, 0.4, 1.8, 0.2, 8, 12, []), "Plums, 2"],
    [/grape/, I(70, 0.7, 18, 0.2, 1, 0.4, 10, 3, []), "Grapes, 100 g"],
    [/cherr/, I(63, 1, 16, 0.2, 2, 0.4, 13, 7, []), "Cherries, 100 g"],
    [/pear/, I(100, 0.6, 27, 0.2, 5.5, 0.3, 16, 8, []), "Pear"],
    [/feijoa/, I(50, 0.8, 12, 0.5, 5, 0.1, 15, 30, []), "Feijoas, 2"],
    [/passion/, I(35, 0.8, 8, 0.3, 3.5, 0.6, 4, 11, []), "Passion fruit, 2"],
    [/apple/, I(95, 0.5, 25, 0.3, 4.4, 0.2, 11, 8, []), "Apple"],
  ];
  const OIL = I(55, 0, 0, 6, 0, 0, 0, 0, []);
  const COOKED = /curry|stew|stir-fry|fried|fritter|biryani|pilaf|jollof|masala|tikka|bhurji|sauté|saut|wat\b|tagine|chili|chilli|casserole|goulash|saltado|picadillo|adobo|yassa|maafe|moqueca|sudado|paratha|dosa|omelette|frittata|shakshuka|scrambled|scramble|fajita|patties|cakes|stroganoff|bolognese|kebab|satay|suya|empanada|pie|quiche|lasagne|\bbake\b|roast/;

  function add(a, b, s) {
    for (const k of ["k", "p", "c", "f", "fb", "fe", "ca", "vc"]) a[k] += (b[k] || 0) * s;
    for (const t of b.t || []) a.t.add(t);
  }

  function estimate(text, slot) {
    const s = String(text).toLowerCase();
    const tot = { k: 0, p: 0, c: 0, f: 0, fb: 0, fe: 0, ca: 0, vc: 0, t: new Set() };
    const parts = [];
    const snack = slot === "Snack", bfast = slot === "Breakfast";
    const use = (it, scale, label) => { add(tot, it, scale); parts.push(label + (scale !== 1 ? ` (${scale < 1 ? "smaller" : "larger"} portion)` : "")); };

    // proteins: several can appear ("chicken-and-chickpea stew"); share the plate between them
    const prot = [];
    const sp = s.replace(/green beans?|bean sprouts|black-bean[- ]sauce/g, " ");   // vegetables, not protein beans
    for (const [re, it, label] of PROTEIN) if (re.test(sp) && !prot.some(x => x[2] === label)) prot.push([re, it, label]);
    // "fish" also matches oily fish names; keep only the most specific fish entry
    const fishIdx = prot.findIndex(x => x[2].startsWith("White fish"));
    if (fishIdx >= 0 && prot.some(x => /Oily fish|Tuna/.test(x[2]))) prot.splice(fishIdx, 1);
    if (!prot.length && !snack && !bfast && /cottage-cheese|cottage cheese|ricotta|feta|mozzarella|cheese|greek salad/.test(s))
      prot.push([null, I(260, 18, 3, 20, 0, 0.3, 450, 0, ["B12"]), "Cheese, 80 g (main protein)"]);
    const cheeseMain = prot.some(x => /^Cheese, 80/.test(x[2]));
    const pScale = prot.length >= 2 ? 0.6 : 1;
    for (const [, it, label] of prot) {
      let sc = pScale;
      if (snack) sc *= 0.5;
      if (bfast && /Lentils|Chickpeas|Beans/.test(label)) sc *= 0.5;   // e.g. "poha with chickpeas"
      if (bfast && /Tofu/.test(label)) sc *= 0.7;
      use(it, sc, label);
    }

    // one starch (two if clearly separate, e.g. "rice, beans and plantain")
    const st = [];
    for (const [re, it, label] of STARCH) if (re.test(s) && !st.some(x => x[2] === label)) st.push([re, it, label]);
    // "sweet potato" also contains "potato"
    if (/sweet[ -]potato|kumara/.test(s) && !/potato|mash|causa|cottage pie|fish pie|shepherd/.test(s.replace(/sweet[ -]potato(es)?/g, ""))) { const i = st.findIndex(x => /^Potatoes/.test(x[2])); if (i >= 0) st.splice(i, 1); }
    if (st.some(x => /Rice porridge/.test(x[2]))) { const i = st.findIndex(x => /^Rice,/.test(x[2])); if (i >= 0) st.splice(i, 1); }
    const sTake = st.slice(0, 2), sScale = (sTake.length === 2 ? 0.6 : 1) * (snack ? 0.5 : 1);
    for (const [, it, label] of sTake) use(it, sScale, label);

    for (const [re, it, label] of DAIRY) if (re.test(s) && !(cheeseMain && /Cheese|Cottage/.test(label))) use(it, 1, label);

    for (const [re, it, label] of EXTRA) if (re.test(s)) use(it, 1, label);

    if (VEG_WORDS.test(s)) {
      const v = I(55, 3, 9, 0.5, 4, 1, 50, 10, []);
      for (const [re, extra] of VEG_NUTR) if (re.test(s)) { v.fe += extra.fe || 0; v.ca += extra.ca || 0; v.vc = Math.max(v.vc, extra.vc || 0); v.t.push(...extra.t); }
      const lots = /extra|mixed vegetables|mixed salad|vegetable stew|vegetable soup|minestrone/.test(s);
      use(v, snack ? 0.5 : (lots ? 1.3 : 1), "Vegetables, 150 g");
    }

    for (const [re, it, label] of FRUIT) if (re.test(s)) { use(it, 1, label); break; }

    if (COOKED.test(s) && !snack) use(OIL, 1, "Cooking oil, 1½ tsp");

    const r = x => Math.round(x);
    return {
      kcal: Math.round(tot.k / 10) * 10, protein: r(tot.p), carbs: r(tot.c), fat: r(tot.f), fibre: r(tot.fb),
      iron: Math.round(tot.fe * 10) / 10, calcium: Math.round(tot.ca / 10) * 10, vitc: r(tot.vc),
      tags: [...tot.t], parts
    };
  }

  // Daily reference amounts for an adult (EU/US label reference values)
  const REF = { kcal: 2000, protein: 50, carbs: 260, fat: 70, fibre: 30, iron: 14, calcium: 1000, vitc: 80 };
  const TAG_NAMES = { A: "Vitamin A", O3: "Omega-3", B12: "Vitamin B12", FOL: "Folate", K: "Potassium" };

  // "Good source" labels: at least 20% of the daily reference in this one meal
  function highlights(n) {
    const out = [];
    if (n.protein >= 20) out.push("Protein");
    if (n.fibre >= 6) out.push("Fibre");
    if (n.iron >= 0.2 * REF.iron) out.push("Iron");
    if (n.calcium >= 0.2 * REF.calcium) out.push("Calcium");
    if (n.vitc >= 0.2 * REF.vitc) out.push("Vitamin C");
    for (const t of ["A", "O3", "B12", "FOL", "K"]) if (n.tags.includes(t)) out.push(TAG_NAMES[t]);
    return out;
  }

  const api = { estimate, highlights, REF, TAG_NAMES };
  if (typeof module !== "undefined") module.exports = api; else global.FamilyMenuNutrition = api;
})(this);
