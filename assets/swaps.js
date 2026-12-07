/* Family Menu 2027 – Swap helper.
 *
 * A small built-in chat that suggests replacements for a food you can't get, from the same food
 * group, ranked by how close their nutrition is and whether they are common in your region.
 * Runs entirely in the browser (no AI service, works offline).
 *
 * Nutrition per typical adult portion, cooked weights, rounded from standard food-composition
 * tables, matching assets/nutrition.js:
 *   k kcal, p protein g, c carbs g, f fat g, fb fibre g, fe iron mg, ca calcium mg, vc vitamin C mg
 */
(function (global) {
  const N = (k, p, c, f, fb, fe, ca, vc, t) => ({ k, p, c, f, fb, fe, ca, vc, t: t || [] });
  const ALLR = ["global", "asia", "africa", "europe", "namerica", "samerica", "oceania"];
  // flags: m = meat, f = fish, e = egg, d = dairy, g = contains gluten, $ = usually cheap
  const F = (id, name, group, words, portion, n, regions, flags, tip) =>
    ({ id, name, group, re: new RegExp("\\b(?:" + words + ")\\b", "gi"), portion, n, regions: regions === "all" ? ALLR : regions.split(" "), flags: flags || "", tip: tip || "" });

  const FOODS = [
    // ---------- Starchy foods ----------
    F("roti", "Whole-wheat roti / chapati", "starch", "roti|rotis|chapati|chapatis|chapatti|paratha|phulka", "2 pieces", N(240, 7, 36, 7, 5, 2, 30, 0), "global asia africa", "g$", "Made with whole-wheat flour, so it has more fibre than white rice."),
    F("rice", "Rice (white)", "starch", "rice|white rice", "1 cup cooked", N(205, 4.5, 44, 0.5, 1.5, 0.5, 15, 0), "all", "$", "White rice has less fibre and protein than whole grains. Add beans or extra vegetables to make up the fibre."),
    F("brownrice", "Brown rice", "starch", "brown rice|red rice|wild rice", "1 cup cooked", N(220, 5, 46, 1.8, 3.5, 1, 20, 0), "all", "", "Keeps the bran, so about twice the fibre of white rice."),
    F("bread", "Whole-grain bread", "starch", "bread|toast|brown bread|wholemeal bread|rye bread|sandwich", "2 slices", N(170, 8, 30, 2.5, 5, 1.8, 60, 0), "all", "g$", "Choose wholemeal or rye; white bread has about half the fibre."),
    F("pasta", "Pasta or noodles", "starch", "pasta|spaghetti|macaroni|noodles?|udon|soba", "1 cup cooked", N(280, 10, 55, 2, 5, 2, 25, 0), "all", "g", "Whole-wheat pasta has the most fibre."),
    F("potato", "Potatoes", "starch", "potato|potatoes|irish potatoes|mash|mashed potato", "250 g (2 medium)", N(200, 5, 45, 0.3, 4.5, 1.5, 25, 25, ["K"]), "all", "$", "Boil or bake with the skin on to keep the fibre and vitamin C."),
    F("sweetpotato", "Sweet potato", "starch", "sweet potato|sweet potatoes|sweet-potato|kumara", "200 g (1 medium)", N(180, 4, 41, 0.3, 6.5, 1.4, 75, 4, ["A", "K"]), "all", "$", "Orange sweet potato is rich in vitamin A."),
    F("maize", "Maize meal (ugali, posho, pap, polenta)", "starch", "ugali|posho|pap|nshima|nsima|sadza|polenta|maize meal|maize flour|cornmeal|banku|kenkey", "250 g cooked", N(280, 6, 60, 1.5, 4, 1.2, 5, 0), "africa samerica europe namerica", "$", "Whole (unrefined) maize meal keeps more fibre than sifted white flour."),
    F("matoke", "Matoke (green cooking banana)", "starch", "matoke|matooke|green banana|green bananas|cooking banana|cooking bananas|ibitoke", "200 g", N(180, 2.5, 46, 0.4, 4, 1, 6, 20, ["K"]), "africa", "$", "Rich in potassium. Pair with beans or groundnut sauce for protein."),
    F("cassava", "Cassava", "starch", "cassava|manioc|yuca|mandioca|tapioca", "150 g", N(240, 2, 57, 0.4, 2.7, 0.4, 25, 30, ["K"]), "africa samerica oceania asia", "$", "Very low in protein, so serve with beans, fish or meat. Always cook cassava fully."),
    F("plantain", "Plantain", "starch", "plantain|plantains", "150 g", N(175, 1.2, 47, 0.3, 3.4, 0.9, 3, 15, ["A", "K"]), "africa samerica", "", "Boiled or roasted is lighter than fried."),
    F("yam", "Yam", "starch", "yam|yams", "150 g", N(175, 2.3, 41, 0.2, 6, 0.8, 20, 18, ["K"]), "africa oceania asia", "", ""),
    F("taro", "Taro / cocoyam", "starch", "taro|cocoyam|dasheen|eddoe", "150 g", N(210, 0.8, 51, 0.2, 7, 1, 27, 7, ["K"]), "oceania asia africa", "", "High in fibre, low in protein."),
    F("millet", "Millet or sorghum", "starch", "millet|sorghum|bulo|kalo|ragi|finger millet|teff", "1 cup cooked", N(200, 6, 41, 1.7, 2.5, 1.5, 10, 0), "africa asia", "$", "Finger millet (ragi/kalo) is unusually rich in calcium."),
    F("oats", "Oats", "starch", "oats|oatmeal|porridge oats|rolled oats", "50 g dry", N(190, 7, 33, 3.5, 5, 2.5, 25, 0), "all", "$", ""),
    F("injera", "Injera", "starch", "injera", "1 piece", N(200, 7, 40, 1, 4, 3, 50, 0), "africa", "", "Made from teff, a good source of iron."),
    F("tortilla", "Corn tortillas", "starch", "tortilla|tortillas|corn tortillas", "2", N(130, 3.5, 26, 2, 3, 1, 50, 0), "namerica samerica", "$", ""),
    F("wrap", "Whole-wheat wrap or pitta", "starch", "wrap|wraps|pitta|pita|flatbread|naan", "1", N(180, 6, 32, 3.5, 4, 1.8, 50, 0), "all", "g", ""),
    F("arepa", "Arepa", "starch", "arepa|arepas", "1", N(200, 4, 40, 3, 3, 1, 10, 0), "samerica", "", ""),
    F("quinoa", "Quinoa", "starch", "quinoa", "1 cup cooked", N(185, 7, 33, 3, 4, 2.3, 25, 0, ["FOL"]), "samerica namerica europe oceania", "", "Higher in protein than most grains."),
    F("couscous", "Couscous or bulgur", "starch", "couscous|bulgur|bulghur|freekeh", "1 cup cooked", N(170, 6, 35, 0.5, 5, 1.3, 15, 0), "africa europe", "g", ""),
    F("barley", "Barley", "starch", "barley|pearl barley", "1 cup cooked", N(190, 3.5, 44, 0.7, 6, 2, 15, 0), "europe namerica", "g", ""),
    F("corn", "Corn on the cob", "starch", "corn on the cob|sweetcorn|sweet corn|roasted maize|roasted corn", "1 cob", N(100, 3.5, 22, 1.5, 2.5, 0.5, 2, 6), "all", "$", ""),

    // ---------- Protein foods ----------
    F("chicken", "Chicken", "protein", "chicken", "120 g", N(200, 32, 0, 7, 0, 1.1, 15, 0, ["B12"]), "all", "m", "Skinless thighs are often cheaper than breast."),
    F("turkey", "Turkey", "protein", "turkey", "120 g", N(180, 33, 0, 4, 0, 1.3, 15, 0, ["B12"]), "namerica europe oceania", "m", ""),
    F("redmeat", "Lean beef, lamb or goat", "protein", "beef|lamb|goat|mutton|mince|minced meat|steak|meat", "110 g", N(230, 28, 0, 12, 0, 2.8, 15, 0, ["B12"]), "all", "m", "Red meat is the richest source of easily absorbed iron."),
    F("pork", "Lean pork", "protein", "pork|ham", "110 g", N(210, 29, 0, 10, 0, 1, 10, 0, ["B12"]), "asia europe namerica samerica oceania", "m", ""),
    F("oilyfish", "Oily fish (salmon, sardines, mackerel)", "protein", "salmon|sardines?|mackerel|herring|trout|pilchards?", "120 g", N(250, 26, 0, 15, 0, 1, 40, 0, ["O3", "B12"]), "all", "f", "Tinned sardines and mackerel are cheap and keep well."),
    F("whitefish", "White fish (tilapia, cod, hake)", "protein", "fish|tilapia|cod|hake|nile perch|catfish|pollock|haddock|snapper", "130 g", N(140, 30, 0, 2, 0, 0.6, 25, 0, ["B12"]), "all", "f", ""),
    F("tuna", "Tinned tuna", "protein", "tuna", "1 small tin (110 g)", N(140, 29, 0, 2, 0, 1.3, 15, 0, ["B12", "O3"]), "all", "f", ""),
    F("smallfish", "Small dried fish (silverfish, mukene, omena, kapenta, anchovies)", "protein", "silverfish|mukene|omena|dagaa|kapenta|anchovy|anchovies|dried fish|small fish|ikan bilis", "40 g dried", N(130, 24, 0, 3, 0, 2, 600, 0, ["O3", "B12"]), "africa asia", "f$", "Eaten whole with the bones, so very rich in calcium."),
    F("eggs", "Eggs", "protein", "eggs?|omelette|omelet", "2", N(145, 12.5, 1, 10, 0, 1.8, 55, 0, ["B12"]), "all", "e$", ""),
    F("tofu", "Tofu", "protein", "tofu|bean curd", "150 g", N(190, 20, 4, 11, 2, 3.5, 350, 0), "all", "", "Calcium-set tofu is also a good source of calcium."),
    F("lentils", "Lentils", "protein", "lentils?|dal|dhal|daal|masoor|moong|mung beans?|green gram|ndengu|split peas?", "1 cup cooked", N(230, 18, 40, 1, 15, 6.6, 40, 3, ["FOL", "K"]), "all", "$", "Add a squeeze of lemon or a vitamin C fruit to absorb more of the iron."),
    F("chickpeas", "Chickpeas", "protein", "chickpeas?|chana|garbanzo|garbanzos", "1 cup cooked", N(270, 15, 45, 4, 12, 4.7, 80, 2, ["FOL", "K"]), "all", "$", ""),
    F("beans", "Beans (kidney, black, cowpeas)", "protein", "beans|bean|kidney beans|black beans|rajma|cowpeas?|black-eyed peas?|pinto beans|butter beans|nambale", "1 cup cooked", N(225, 15, 40, 1, 13, 3.6, 70, 1, ["FOL", "K"]), "all", "$", "Dry beans are the cheapest; soak overnight to cook faster."),
    F("groundnuts", "Groundnuts / peanuts (or g-nut sauce)", "protein", "groundnuts?|g-nuts?|gnuts?|peanuts?|peanut butter|groundnut sauce|binyebwa|ebinyebwa", "40 g (a small handful, or 3 tbsp sauce)", N(230, 10, 6, 19, 3, 1.2, 35, 0), "africa asia samerica namerica", "$", "Energy-dense: great for growing children, small portions for weight loss."),
    F("soya", "Soya chunks", "protein", "soya|soy chunks|soya chunks|textured vegetable protein|tvp", "50 g dry", N(170, 26, 15, 1, 7, 4.5, 140, 0, ["FOL"]), "asia africa", "$", ""),
    F("paneer", "Paneer", "protein", "paneer", "100 g", N(290, 18, 4, 22, 0, 0.2, 400, 0, ["B12"]), "asia", "d", ""),

    // ---------- Milk and dairy ----------
    F("milk", "Milk", "dairy", "milk|cow's milk|cows milk", "250 ml (1 glass)", N(120, 8.5, 12, 4.5, 0, 0.1, 300, 0, ["B12"]), "all", "d", ""),
    F("soymilk", "Soy milk (calcium-fortified)", "dairy", "soy milk|soya milk|plant milk|oat milk|almond milk", "250 ml", N(100, 7, 8, 4, 1, 1, 300, 0, ["B12"]), "all", "", "Choose one with added calcium. Oat and almond milks are much lower in protein."),
    F("yogurt", "Plain yogurt", "dairy", "yogurt|yoghurt|curd|sour milk|amasi|mursik|bongo|kefir", "150 g", N(100, 9, 10, 3, 0, 0.1, 250, 1, ["B12"]), "all", "d", ""),
    F("cheese", "Cheese", "dairy", "cheese|cheddar|feta|mozzarella", "30 g", N(115, 7, 1, 9, 0, 0.1, 200, 0, ["B12"]), "europe namerica samerica oceania global asia", "d", ""),

    // ---------- Vegetables (about 150 g cooked) ----------
    F("greens", "Dark leafy greens (spinach, kale, sukuma, dodo, nakati)", "veg", "spinach|kale|sukuma|sukuma wiki|collards?|collard greens|amaranth|dodo|nakati|chard|greens|cassava leaves|pumpkin leaves|bok choy|pak choi|palak|moringa", "150 g cooked", N(35, 4, 5, 0.5, 3.5, 3.5, 200, 25, ["A", "FOL", "K"]), "all", "$", ""),
    F("cabbage", "Cabbage", "veg", "cabbage|kimchi|sauerkraut|coleslaw", "150 g", N(35, 2, 8, 0.2, 3, 0.5, 60, 45, ["K"]), "all", "$", "One of the cheapest sources of vitamin C."),
    F("broccoli", "Broccoli", "veg", "broccoli", "150 g", N(50, 4, 10, 0.6, 5, 1, 60, 90, ["FOL", "K"]), "all", "", ""),
    F("cauliflower", "Cauliflower", "veg", "cauliflower", "150 g", N(35, 3, 7, 0.4, 3.5, 0.5, 25, 65, ["FOL"]), "all", "", ""),
    F("carrots", "Carrots", "veg", "carrots?", "150 g", N(55, 1.2, 12, 0.3, 4, 0.5, 45, 5, ["A", "K"]), "all", "$", ""),
    F("pumpkin", "Pumpkin or squash", "veg", "pumpkin|squash|butternut", "150 g", N(40, 1.5, 10, 0.2, 3, 1, 40, 10, ["A", "K"]), "all", "$", ""),
    F("tomatoes", "Tomatoes", "veg", "tomato|tomatoes", "150 g", N(30, 1.5, 6, 0.3, 2, 0.4, 15, 25, ["K"]), "all", "$", ""),
    F("greenbeans", "Green beans", "veg", "green beans|french beans|string beans", "150 g", N(50, 2.5, 10, 0.3, 4, 1, 55, 15, ["FOL"]), "all", "", ""),
    F("peas", "Green peas", "veg", "peas|green peas|garden peas", "150 g", N(120, 8, 21, 0.6, 8, 2.3, 40, 20, ["FOL"]), "all", "", "Higher in protein than most vegetables."),
    F("okra", "Okra", "veg", "okra|bamia|bhindi|lady's fingers", "150 g", N(35, 3, 7, 0.3, 4, 0.4, 120, 25, ["FOL"]), "africa asia namerica", "$", ""),
    F("eggplant", "Eggplant / aubergine (garden eggs)", "veg", "eggplant|aubergine|brinjal|garden eggs?|biringanya", "150 g", N(50, 1.2, 13, 0.3, 3.7, 0.4, 10, 2), "all", "", ""),
    F("peppers", "Sweet peppers", "veg", "peppers?|capsicum|bell peppers?|green pepper|red pepper", "150 g", N(40, 1.5, 9, 0.3, 3, 0.6, 10, 150, ["A"]), "all", "", "Red peppers have more vitamin C than oranges."),
    F("mushrooms", "Mushrooms", "veg", "mushrooms?", "150 g", N(40, 3.5, 6, 0.5, 3, 1.7, 10, 5), "all", "", ""),
    F("zucchini", "Zucchini / courgette", "veg", "zucchini|courgettes?", "150 g", N(25, 2, 5, 0.4, 1.5, 0.5, 25, 25, ["K"]), "europe namerica oceania samerica", "", ""),

    // ---------- Fruit ----------
    F("banana", "Banana", "fruit", "bananas?|sweet banana|ndizi|bogoya|ndizi", "1 medium", N(105, 1.3, 27, 0.4, 3, 0.3, 6, 10, ["K"]), "all", "$", ""),
    F("orange", "Orange", "fruit", "oranges?", "1", N(62, 1.2, 15, 0.2, 3, 0.1, 52, 70, ["FOL"]), "all", "$", ""),
    F("mandarin", "Mandarins / tangerines", "fruit", "mandarins?|tangerines?|clementines?", "2", N(90, 1.4, 23, 0.5, 3, 0.3, 65, 52), "all", "", ""),
    F("mango", "Mango", "fruit", "mangoe?s?", "150 g", N(90, 1.2, 22, 0.6, 2.5, 0.2, 17, 55, ["A", "FOL"]), "africa asia samerica namerica oceania global", "$", ""),
    F("pineapple", "Pineapple", "fruit", "pineapples?", "150 g", N(75, 0.8, 20, 0.2, 2, 0.4, 20, 72), "all", "", ""),
    F("papaya", "Papaya / pawpaw", "fruit", "papayas?|pawpaws?", "150 g", N(65, 0.7, 16, 0.4, 2.5, 0.4, 30, 90, ["A", "FOL"]), "africa asia samerica oceania", "$", ""),
    F("guava", "Guava", "fruit", "guavas?", "2", N(70, 2.6, 14, 1, 5.4, 0.3, 18, 228), "africa asia samerica", "$", "Exceptionally rich in vitamin C."),
    F("watermelon", "Watermelon", "fruit", "watermelons?|melons?", "200 g", N(55, 1, 13, 0.3, 1, 0.4, 12, 25, ["A"]), "all", "$", ""),
    F("apple", "Apple", "fruit", "apples?", "1", N(95, 0.5, 25, 0.3, 4.4, 0.2, 11, 8), "all", "", ""),
    F("pear", "Pear", "fruit", "pears?", "1", N(100, 0.6, 27, 0.2, 5.5, 0.3, 16, 8), "europe namerica asia oceania samerica", "", ""),
    F("berries", "Berries", "fruit", "berries|strawberries|blueberries|raspberries", "100–150 g", N(55, 1, 13, 0.4, 3.5, 0.5, 20, 50), "europe namerica oceania samerica", "", ""),
    F("kiwi", "Kiwifruit", "fruit", "kiwis?|kiwifruit", "2", N(85, 1.6, 20, 0.7, 4, 0.5, 50, 128, ["K"]), "oceania europe asia", "", ""),
    F("passion", "Passion fruit", "fruit", "passion fruits?|passionfruit|maracuya", "2", N(35, 0.8, 8, 0.3, 3.5, 0.6, 4, 11), "africa samerica oceania asia", "$", ""),
    F("jackfruit", "Jackfruit", "fruit", "jackfruit|fene", "150 g", N(145, 2.6, 35, 1, 2.3, 0.4, 36, 20, ["K"]), "africa asia", "$", ""),
    F("avocado", "Avocado", "fruit", "avocados?", "½", N(120, 1.5, 6, 11, 5, 0.4, 8, 7, ["K", "FOL"]), "all", "", "Mostly healthy fat rather than sugar."),
  ];
  const BY = Object.fromEntries(FOODS.map(f => [f.id, f]));
  // kind of starchy food, so flatbreads are offered for flatbreads and roots for roots first
  const KIND = { roti: "bread", bread: "bread", wrap: "bread", tortilla: "bread", arepa: "bread", injera: "bread",
    rice: "grain", brownrice: "grain", pasta: "grain", maize: "grain", millet: "grain", quinoa: "grain", couscous: "grain", barley: "grain",
    potato: "root", sweetpotato: "root", matoke: "root", cassava: "root", plantain: "root", yam: "root", taro: "root" };
  const BREAKFASTY = ["oats", "corn"];
  const GROUP = { starch: "starchy food", protein: "protein food", dairy: "milk or dairy food", veg: "vegetable", fruit: "fruit" };
  const TAGN = { A: "vitamin A", O3: "omega-3", B12: "vitamin B12", FOL: "folate", K: "potassium" };
  const RN = { global: "worldwide", asia: "Asia", africa: "Africa", europe: "Europe", namerica: "North America", samerica: "South America", oceania: "Oceania" };

  // ---------- Finding foods in text ----------
  function findFoods(text) {
    const s = " " + String(text).toLowerCase().replace(/[’']/g, "'") + " ";
    const hits = [];
    for (const f of FOODS) { f.re.lastIndex = 0; let m; while ((m = f.re.exec(s))) { hits.push({ f, a: m.index, b: m.index + m[0].length }); if (!m[0].length) f.re.lastIndex++; } }
    // keep the longest match where matches overlap ("sweet potato" over "potato", "soy milk" over "milk")
    hits.sort((x, y) => (y.b - y.a) - (x.b - x.a));
    const kept = [];
    for (const h of hits) if (!kept.some(k => h.a < k.b && k.a < h.b)) kept.push(h);
    kept.sort((x, y) => x.a - y.a);
    const out = [];
    for (const k of kept) if (!out.includes(k.f)) out.push(k.f);
    return out;
  }

  // ---------- Ranking ----------
  const DIST = {
    starch: (a, b) => Math.abs(a.k - b.k) / 150 + Math.abs(a.fb - b.fb) / 6 + Math.abs(a.p - b.p) / 10,
    protein: (a, b) => Math.abs(a.p - b.p) / 8 + Math.abs(a.k - b.k) / 200 + Math.abs(a.fe - b.fe) / 4,
    dairy: (a, b) => Math.abs(a.ca - b.ca) / 120 + Math.abs(a.p - b.p) / 5,
    veg: (a, b) => Math.abs(a.vc - b.vc) / 50 + Math.abs(a.fe - b.fe) / 2 + Math.abs(a.ca - b.ca) / 120 + Math.abs(a.k - b.k) / 60,
    fruit: (a, b) => Math.abs(a.vc - b.vc) / 50 + Math.abs(a.k - b.k) / 60 + Math.abs(a.fb - b.fb) / 3,
  };
  function prefsFrom(text, ctx) {
    const s = String(text).toLowerCase();
    return {
      vegan: /\bvegan\b|no animal|plant[- ]based/.test(s),
      veg: !!ctx.veg || /vegetarian|veggie|no meat|without meat|don'?t eat meat/.test(s),
      noFish: /no fish|without fish|allergic to fish|fish allergy/.test(s),
      noDairy: /no dairy|dairy[- ]free|lactose|no milk|without milk/.test(s),
      noEgg: /no eggs?|egg allergy|allergic to eggs?/.test(s),
      gluten: /gluten|coeliac|celiac|no wheat|wheat[- ]free/.test(s),
      cheap: /cheap|budget|afford|less money|low cost|inexpensive|price/.test(s),
      lowcarb: ctx.diet === "db" || /diabet|blood sugar|low[- ]carb|sugar/.test(s),
      light: ctx.diet === "wl" || /weight|lose|fewer calories|less calories|lighter|low[- ]cal/.test(s),
      protein: /more protein|high[- ]protein|protein/.test(s),
      heart: ctx.diet === "hh",
    };
  }
  function allowed(f, P) {
    if ((P.veg || P.vegan) && /[mf]/.test(f.flags)) return false;
    if (P.vegan && /[ed]/.test(f.flags)) return false;
    if (P.noFish && f.flags.includes("f")) return false;
    if (P.noDairy && f.flags.includes("d")) return false;
    if (P.noEgg && f.flags.includes("e")) return false;
    if (P.gluten && f.flags.includes("g")) return false;
    return true;
  }
  function alternatives(food, ctx, P, n = 4) {
    const a = food.n, region = ctx.region || "global";
    const pool = FOODS.filter(f => f.group === food.group && f !== food && allowed(f, P));
    // a protein you can't get can also be replaced across animal/plant lines, but the dairy
    // group also benefits from calcium-rich non-dairy foods
    if (food.group === "dairy") for (const id of ["tofu", "smallfish", "greens", "millet"]) if (allowed(BY[id], P)) pool.push(BY[id]);
    const scored = pool.map(f => {
      const b = f.n;
      let d = DIST[food.group](a, b);
      if (food.group === "starch") { if (KIND[f.id] && KIND[f.id] === KIND[food.id]) d -= 0.25; if (BREAKFASTY.includes(f.id) && !BREAKFASTY.includes(food.id)) d += 0.8; }
      if (f.regions.includes(region)) d -= 0.8; else if (region !== "global") d += 0.6;
      if (P.cheap) d += f.flags.includes("$") ? -0.8 : 0.4;
      if (P.lowcarb) d += (b.c - a.c) / 30 - (b.fb - a.fb) / 4;
      if (P.light) d += (b.k - a.k) / 120;
      if (P.protein) d -= (b.p - a.p) / 6;
      if (P.heart && food.group === "protein") d += (b.f - a.f) / 10 - (b.t.includes("O3") ? 0.5 : 0);
      if (food.group === "veg" && a.t.length) d -= 0.3 * b.t.filter(t => a.t.includes(t)).length;
      // a different shape of protein (fish vs bean vs meat) is fine; avoid suggesting near-identical names
      return { f, d };
    }).sort((x, y) => x.d - y.d);
    return scored.slice(0, n).map(x => x.f);
  }

  // ---------- Words for comparisons ----------
  const KEY = { starch: ["fb", "p"], protein: ["p", "fe"], dairy: ["ca", "p"], veg: ["vc", "fe", "ca"], fruit: ["vc", "fb"] };
  const LBL = { k: ["energy", "kcal"], p: ["protein", "g"], c: ["carbs", "g"], f: ["fat", "g"], fb: ["fibre", "g"], fe: ["iron", "mg"], ca: ["calcium", "mg"], vc: ["vitamin C", "mg"] };
  const fmt = (v, key) => (key === "fe" || ((key === "p" || key === "fb" || key === "f") && v < 10)) ? (Math.round(v * 10) / 10) : Math.round(v);
  function verdict(orig, alt) {
    const a = orig.n, b = alt.n, bits = [];
    const kr = b.k / a.k;
    if (alt.group === orig.group) bits.push(kr > 1.15 ? "more energy" : kr < 0.85 ? "less energy" : "similar energy");
    for (const key of KEY[orig.group]) {
      const x = a[key], y = b[key], [name] = LBL[key];
      const big = Math.max(x, y), diff = y - x;
      if (big === 0) continue;
      if (Math.abs(diff) / big < 0.2 || Math.abs(diff) < (key === "ca" ? 30 : key === "vc" ? 8 : key === "fe" ? 0.5 : 1.5)) bits.push(`similar ${name}`);
      else bits.push(`${diff > 0 ? "more" : "less"} ${name}`);
    }
    const extra = b.t.filter(t => !a.t.includes(t)).map(t => TAGN[t]);
    if (extra.length) bits.push(`adds ${extra.join(" and ")}`);
    let s = bits.join(", ");
    s = s.charAt(0).toUpperCase() + s.slice(1) + ".";
    if (orig.group === "starch" && alt.group === "starch" && (kr < 0.8 || kr > 1.25)) {
      const r = Math.round((a.k / b.k) * 4) / 4;
      if (r >= 0.5 && r <= 2.5 && r !== 1) s += ` To match the energy, use about ${r}× this portion.`;
    }
    return s;
  }

  // ---------- Building replies ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function factsRow(f, keys) {
    return `<span>${Math.round(f.n.k)} kcal</span>` + keys.map(k => `<span>${fmt(f.n[k], k)} ${LBL[k][1]} ${LBL[k][0]}</span>`).join("");
  }
  function prefNote(P) {
    const t = [];
    if (P.vegan) t.push("vegan"); else if (P.veg) t.push("vegetarian");
    if (P.noFish) t.push("no fish"); if (P.noDairy) t.push("no dairy"); if (P.noEgg) t.push("no eggs");
    if (P.gluten) t.push("gluten-free"); if (P.cheap) t.push("budget-friendly");
    if (P.lowcarb) t.push("diabetes-friendly"); if (P.light) t.push("lighter"); if (P.protein) t.push("higher protein");
    if (P.heart) t.push("heart-healthy");
    return t.length ? ` <em>(${t.join(", ")})</em>` : "";
  }
  function swapReply(food, ctx, P) {
    const keys = ["p", ...KEY[food.group].filter(k => k !== "p")];
    const alts = alternatives(food, ctx, P, 5);
    if (!alts.length) return { html: `I couldn't find a ${GROUP[food.group]} that fits those limits. Try asking without one of them.`, chips: [] };
    const region = ctx.region || "global";
    const local = f => f.regions.includes(region) && region !== "global" ? `<i class="sw-local">common in ${RN[region]}</i>` : "";
    const html = `<p>Instead of <b>${esc(food.name.toLowerCase())}</b>${prefNote(P)}, try:</p>
      <div class="sw-ref"><b>${esc(food.name)}</b> · ${esc(food.portion)}<div class="sw-facts">${factsRow(food, keys)}</div></div>
      <ol class="sw-list">${alts.map(f => `<li><div class="sw-name"><b>${esc(f.name)}</b> · ${esc(f.portion)} ${local(f)}</div>
        <div class="sw-facts">${factsRow(f, keys)}</div>
        <div class="sw-verdict">${esc(verdict(food, f))}${f.tip ? ` <span class="sw-tip">${esc(f.tip)}</span>` : ""}</div></li>`).join("")}</ol>
      ${food.tip ? `<p class="sw-small">About ${esc(food.name.toLowerCase())}: ${esc(food.tip)}</p>` : ""}`;
    const chips = [];
    if (!P.cheap) chips.push(`Cheaper swap for ${shortName(food)}`);
    if (!P.veg && food.group === "protein" && /[mf]/.test(food.flags)) chips.push(`Vegetarian swap for ${shortName(food)}`);
    if (!P.lowcarb && food.group === "starch") chips.push(`Diabetes-friendly swap for ${shortName(food)}`);
    if (alts[0]) chips.push(`Compare ${shortName(food)} and ${shortName(alts[0])}`);
    return { html, chips };
  }
  const shortName = f => ({ roti: "roti", rice: "rice", brownrice: "brown rice", redmeat: "beef", oilyfish: "salmon", whitefish: "tilapia", smallfish: "silverfish", maize: "ugali", greens: "spinach", soymilk: "soy milk", sweetpotato: "sweet potato", greenbeans: "green beans", groundnuts: "groundnuts", tuna: "tuna", soya: "soya chunks", wrap: "wrap", millet: "millet", taro: "taro", corn: "corn" })[f.id] || f.name.split(/[ (/]/)[0].toLowerCase();

  function compareReply(foods) {
    const keys = ["k", "p", "c", "fb", "f", "fe", "ca", "vc"];
    const head = foods.map(f => `<th>${esc(shortName(f))}<small>${esc(f.portion)}</small></th>`).join("");
    const rows = keys.map(k => {
      const vals = foods.map(f => f.n[k]), max = Math.max(...vals);
      const good = ["p", "fb", "fe", "ca", "vc"].includes(k);
      return `<tr><th>${LBL[k][0]}</th>${vals.map(v => `<td${good && v === max && max > 0 && vals.filter(x => x === max).length === 1 ? ' class="sw-hi"' : ""}>${fmt(v, k)} ${LBL[k][1]}</td>`).join("")}</tr>`;
    }).join("");
    const a = foods[0], b = foods[1];
    let sum = "";
    if (a.group === b.group && foods.length === 2) sum = `<p class="sw-small">${esc(shortName(b).replace(/^./, c => c.toUpperCase()))} vs ${esc(shortName(a))}: ${esc(verdict(a, b).toLowerCase())}</p>`;
    else if (foods.length === 2) sum = `<p class="sw-small">These are different food groups (${GROUP[a.group]} and ${GROUP[b.group]}), so they do different jobs on the plate rather than replacing each other.</p>`;
    return { html: `<p>Per typical adult portion (green = more of a nutrient you want):</p><div class="sw-tablewrap"><table class="sw-cmp"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>${sum}`, chips: foods.slice(0, 2).map(f => `No ${shortName(f)}`) };
  }

  const INTRO = `Hi! I'm the swap helper. Tell me a food you can't get and I'll suggest replacements with similar nutrition, starting with foods common in your region.`;
  function helpChips(ctx) {
    const r = ctx.region || "global";
    const ex = { africa: ["No matoke", "Instead of beans?", "Compare posho and rice"], asia: ["No tofu", "Instead of roti?", "Compare roti and rice"], europe: ["No salmon", "Instead of potatoes?", "Compare pasta and rice"], namerica: ["No turkey", "Instead of tortillas?", "Compare quinoa and rice"], samerica: ["No arepas", "Instead of quinoa?", "Compare cassava and potato"], oceania: ["No kumara", "Instead of lamb?", "Compare taro and potato"] }[r] || ["Instead of roti?", "No fish", "Compare roti and rice"];
    return ["What can I swap in today's lunch?", ...ex];
  }

  // ---------- Conversation ----------
  function reply(text, ctx, state) {
    const s = String(text).toLowerCase().trim();
    const P = prefsFrom(s, ctx);
    let foods = findFoods(s);
    // "today's lunch" style questions → list the foods in that meal
    const slot = /breakfast/.test(s) ? "Breakfast" : /lunch/.test(s) ? "Lunch" : /dinner|supper/.test(s) ? "Dinner" : /snack/.test(s) ? "Snack" : null;
    if (slot && ctx.meal && /swap|today|change|replace|instead|can'?t|don'?t have|no /.test(s) && !(/compare| vs |versus/.test(s) && foods.length >= 2)) {
      const meal = ctx.meal(slot) || "";
      const inMeal = findFoods(meal);
      state.last = null;
      if (!inMeal.length) return { html: `Today's ${slot.toLowerCase()} is <b>${esc(meal)}</b>. Which ingredient can't you get? Type its name.`, chips: [] };
      return { html: `Today's ${slot.toLowerCase()} is <b>${esc(meal)}</b>. Which part can't you get?`, chips: inMeal.map(f => `No ${shortName(f)}`) };
    }
    if (!foods.length && state.last && /cheap|budget|vegetarian|vegan|gluten|diabet|sugar|weight|lighter|protein|fish|dairy|milk|egg|other|more|else|another/.test(s)) foods = [state.last];
    if (/\b(hi|hello|hey|help|what can you do|how does this work)\b/.test(s) && !foods.length) return { html: INTRO, chips: helpChips(ctx) };
    if (foods.length >= 2 && /compare|\bvs\b|versus|\bor\b|better|same|difference|similar/.test(s)) {
      state.last = foods[0];
      return compareReply(foods.slice(0, 3));
    }
    if (foods.length >= 1) {
      const food = foods[0];
      state.last = food;
      const r = swapReply(food, ctx, P);
      if (foods.length > 1) r.chips = [`No ${shortName(foods[1])}`, ...r.chips].slice(0, 4);
      return r;
    }
    return { html: `I don't know that food yet. I know common staples, proteins, dairy, vegetables and fruit, for example roti, rice, posho, matoke, beans, chicken, tilapia, eggs, milk, spinach and mango. Try one of these:`, chips: helpChips(ctx) };
  }

  // ---------- Chat UI ----------
  const IC = {
    chat: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v10H9l-4 3.5v-3.5H4z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg>',
  };
  function mount(ctx) {
    const state = { last: null, started: false };
    const fab = document.createElement("button");
    fab.className = "sw-fab"; fab.type = "button"; fab.setAttribute("aria-haspopup", "dialog");
    fab.innerHTML = IC.chat + "<span>Swap helper</span>";
    const panel = document.createElement("section");
    panel.className = "sw-panel"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Swap helper");
    panel.innerHTML = `<header class="sw-head"><div><b>Swap helper</b><small>Can't get something? Find a replacement with similar nutrition</small></div>
      <button type="button" class="sw-x" aria-label="Close swap helper">${IC.close}</button></header>
      <div class="sw-log" aria-live="polite"></div>
      <div class="sw-chips"></div>
      <form class="sw-form"><input type="text" maxlength="160" placeholder="e.g. no roti, or instead of tilapia?" aria-label="Ask the swap helper" autocomplete="off">
      <button type="submit" aria-label="Send">${IC.send}</button></form>
      <p class="sw-foot">Built-in helper, works offline. Nutrition values are estimates per adult portion.</p>`;
    document.body.append(fab, panel);
    const log = panel.querySelector(".sw-log"), chipsEl = panel.querySelector(".sw-chips"), form = panel.querySelector("form"), input = form.querySelector("input");
    const ctxNow = () => ({ region: ctx.getRegion(), veg: ctx.getVeg(), diet: ctx.getDiet(), meal: ctx.getMeal });
    const add = (who, html) => { const d = document.createElement("div"); d.className = "sw-msg sw-" + who; d.innerHTML = html; log.append(d); log.scrollTop = log.scrollHeight; return d; };
    const setChips = list => { chipsEl.innerHTML = (list || []).map(c => `<button type="button">${esc(c)}</button>`).join(""); };
    const ask = text => {
      text = String(text).trim(); if (!text) return;
      add("me", esc(text));
      const r = reply(text, ctxNow(), state);
      const d = add("bot", r.html);
      setChips(r.chips);
      log.scrollTop = Math.max(0, d.offsetTop - log.offsetTop - 60);
    };
    const open = (prompt) => {
      panel.hidden = false; fab.setAttribute("aria-expanded", "true"); document.body.classList.add("sw-open");
      if (!state.started) { state.started = true; add("bot", INTRO); setChips(helpChips(ctxNow())); }
      if (prompt) ask(prompt);
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    };
    const close = () => { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); document.body.classList.remove("sw-open"); fab.focus(); };
    fab.onclick = () => panel.hidden ? open() : close();
    panel.querySelector(".sw-x").onclick = close;
    panel.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    chipsEl.onclick = e => { const b = e.target.closest("button"); if (b) ask(b.textContent); };
    form.onsubmit = e => { e.preventDefault(); const t = input.value; input.value = ""; ask(t); };
    // meal cards: "Can't get something?" buttons
    document.addEventListener("click", e => { const b = e.target.closest("[data-swapask]"); if (b) open(`Swap something in today's ${b.dataset.swapask.toLowerCase()}`); });
    return { open, close, ask };
  }

  const api = { FOODS, findFoods, alternatives, reply, mount, prefsFrom };
  if (typeof module !== "undefined") module.exports = api; else global.FamilyMenuSwaps = api;
})(this);
