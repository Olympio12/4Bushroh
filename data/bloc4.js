/* ==========================================================================
   BLOC 4 - Le marché et les déplacements (parties 19 à 24)
   Formats : voir bloc1.js
   ========================================================================== */
window.PARTS = window.PARTS || [];

PARTS.push({
  n: 19, bloc: 4,
  title: { fr: "Demander un prix", en: "Asking the price" },
  goals: [
    { fr: "Demander combien coûte un produit", en: "Ask how much something costs" },
    { fr: "Comprendre un prix en francs CFA", en: "Understand a price in CFA francs" },
    { fr: "Dire que c'est cher ou pas cher", en: "Say it's expensive or not" } ],
  recall: [
    { fr: "Pour demander un prix : « C'est combien ? » ou « Ça fait combien ? ».", en: "To ask a price: \"C'est combien ?\" or \"Ça fait combien ?\"." },
    { fr: "Cent et mille servent pour les prix : cent, deux cents, cinq cents, mille, deux mille.", en: "Cent and mille are used for prices: cent, deux cents, cinq cents, mille, deux mille." },
    { fr: "« Cents » prend un s quand il est seul au bout (cinq cents), mais pas quand un nombre le suit (cinq cent cinquante). « Mille » ne prend jamais de s.", en: "\"Cents\" takes an s when it ends the number (cinq cents), but not when another number follows (cinq cent cinquante). \"Mille\" never takes an s." } ],
  nuance: {
    fr: "En français, on écrit les milliers avec une espace (1 000 francs) et la virgule sert aux décimales (2,5). C'est l'inverse de l'anglais, qui écrit 1,000 et 2.5. À l'oral, « mille » est invariable : deux mille francs, sans s.",
    en: "In French, thousands are written with a space (1 000 francs) and the comma is used for decimals (2,5). It's the opposite of English, which writes 1,000 and 2.5. In speech, \"mille\" never changes: deux mille francs, with no s.",
    ex: [["1,000 francs", "1 000 francs (mille francs)"], ["2,500 francs", "2 500 francs (deux mille cinq cents francs)"], ["How much is it?", "C'est combien ?"]] },
  sounds: ["s-nasales", "s-nombres"],
  numbers: 1000,
  verbs: [],
  phrases: [
    ["C'est combien ?", "How much is it?", "seh kohⁿ-BYAⁿ", "/sɛ kɔ̃bjɛ̃/"],
    ["Ça fait combien ?", "How much does that come to?", "sa feh kohⁿ-BYAⁿ", "/sa fɛ kɔ̃bjɛ̃/"],
    ["Combien pour les tomates ?", "How much for the tomatoes?", "kohⁿ-byaⁿ poor lay to-MAT", "/kɔ̃bjɛ̃ puʁ le tɔmat/"],
    ["C'est cinq cents francs.", "It's five hundred francs.", "seh saⁿ sahⁿ FRAHⁿ", "/sɛ sɛ̃ sɑ̃ fʁɑ̃/", "Devant « cents », le q de « cinq » ne se prononce souvent pas."],
    ["Mille francs.", "One thousand francs.", "meel FRAHⁿ", "/mil fʁɑ̃/"],
    ["Deux mille cinq cents francs.", "Two thousand five hundred francs.", "dur meel saⁿ sahⁿ FRAHⁿ", "/dø mil sɛ̃ sɑ̃ fʁɑ̃/"],
    ["C'est cher !", "That's expensive!", "seh SHEHR", "/sɛ ʃɛʁ/"],
    ["Ce n'est pas cher.", "It's not expensive.", "suh neh pah SHEHR", "/sə nɛ pa ʃɛʁ/"],
    ["Cent, deux cents, trois cents.", "One hundred, two hundred, three hundred.", "sahⁿ dur sahⁿ trwah SAHⁿ", "/sɑ̃ dø sɑ̃ tʁwa sɑ̃/"] ],
  build: {
    frames: [
      { fr: "C'est combien + pour + produit ?", ex: ["C'est combien pour le piment ?", "How much for the chili?"], note: { fr: "Ou plus court : « Combien, le piment ? ».", en: "Or shorter: \"Combien, le piment ?\"." } },
      { fr: "C'est + prix + francs", ex: ["C'est deux cents francs.", "It's two hundred francs."], note: { fr: "« cents » avec s quand il est seul au bout.", en: "\"cents\" with s when it ends the number." } } ],
    tasks: [
      { cue: "Ask the price of the tomatoes.", tiles: ["Combien", "pour", "les tomates", "C'est", "?"], ans: ["Combien pour les tomates ?", "C'est combien pour les tomates ?"], hint: { fr: "« Combien pour » + produit.", en: "\"Combien pour\" + product." } },
      { cue: "Say it's 2,500 francs.", tiles: ["C'est", "deux mille", "cinq cents", "francs", "cent"], ans: ["C'est deux mille cinq cents francs."], hint: { fr: "2 000 + 500.", en: "2,000 + 500." } },
      { cue: "Say it's not expensive.", tiles: ["Ce", "n'est", "est", "pas", "cher"], ans: ["Ce n'est pas cher."], hint: { fr: "« ne » devient « n' » devant « est ».", en: "\"ne\" becomes \"n'\" before \"est\"." } },
      { cue: "Now ask the price of something you want to buy.", free: ["c'est combien *", "combien *", "ça fait combien *"], model: "C'est combien pour les mangues ?" } ] },
  ex: [
    { en: "500 F: five hundred francs.", pre: "cinq ", ans: "cents", post: " francs", h: [{ fr: "Le mot pour « hundred ».", en: "The word for \"hundred\"." }, { fr: "Avec un s, car il est seul au bout.", en: "With an s, because it ends the number." }] },
    { en: "1,000 F: one thousand francs.", pre: "", ans: "mille", post: " francs", h: [{ fr: "Le mot pour « thousand ».", en: "The word for \"thousand\"." }, { fr: "Pas de « un » devant.", en: "No \"un\" in front." }] },
    { en: "2,000 F: two thousand francs.", pre: "deux ", ans: "mille", post: " francs", h: [{ fr: "« thousand » ne change pas au pluriel.", en: "\"thousand\" doesn't change in the plural." }, { fr: "Jamais de s.", en: "Never an s." }] },
    { en: "How much is it?", pre: "C'est ", ans: "combien", post: " ?", h: [{ fr: "Le mot pour « how much ».", en: "The word for \"how much\"." }, { fr: "Il finit par le son nasal « in ».", en: "It ends with the nasal sound \"in\"." }] } ],
  rp: { who: { fr: "Une vendeuse au marché", en: "A market seller" },
    title: { fr: "Demander les prix", en: "Asking the prices" },
    setting: { fr: "Au marché, une vendeuse appelle les clients.", en: "At the market, a seller is calling out to customers." },
    turns: [
      ["p", "Bonjour, madame ! Tomates, oignons, piment !", "Hello, madam! Tomatoes, onions, chili!"],
      ["b", "Greet her and ask how much for the tomatoes.", "Bonjour, madame. Combien...", "Bonjour, madame. Combien pour les tomates ?", "Hello, madam. How much for the tomatoes?", ["bonjour madame combien pour les tomates", "combien pour les tomates", "c'est combien pour les tomates"]],
      ["p", "Cinq cents francs le tas.", "Five hundred francs a pile."],
      ["b", "Ask how much the chili is.", "Et le piment...", "Et le piment, c'est combien ?", "And the chili, how much is it?", ["et le piment c'est combien", "le piment c'est combien", "combien pour le piment"]],
      ["p", "Deux cents francs.", "Two hundred francs."],
      ["b", "Say it's not expensive, and thank her.", "Ce n'est pas...", "Ce n'est pas cher. Merci !", "It's not expensive. Thank you!", ["ce n'est pas cher merci", "ce n'est pas cher"]] ] },
  chal: { title: { fr: "Dix prix", en: "Ten prices" }, sec: 60,
    list: [
      { fr: "Dire cinq prix en centaines (100 à 900)", en: "Say five prices in hundreds (100 to 900)" },
      { fr: "Dire cinq prix en milliers (1 000 à 5 000)", en: "Say five prices in thousands (1,000 to 5,000)" },
      { fr: "Demander un prix avec « C'est combien ? »", en: "Ask a price with \"C'est combien ?\"" } ] },
  mission: { fr: "Demande un prix en français au marché aujourd'hui.", en: "Ask a price in French at the market today." }
});

PARTS.push({
  n: 20, bloc: 4,
  title: { fr: "Négocier et payer", en: "Bargaining and paying" },
  goals: [
    { fr: "Demander une réduction", en: "Ask for a discount" },
    { fr: "Parler de monnaie et de Mobile Money", en: "Talk about change and Mobile Money" },
    { fr: "Demander combien tu dois", en: "Ask how much you owe" } ],
  recall: [
    { fr: "Pour négocier : « Vous pouvez baisser le prix, s'il vous plaît ? », puis proposer un prix : « Quatre cents francs, ça va ? ».", en: "To bargain: \"Vous pouvez baisser le prix, s'il vous plaît ?\", then suggest a price: \"Quatre cents francs, ça va ?\"." },
    { fr: "Prendre : je prends, vous prenez. Donner : je donne, vous donnez. Devoir : je dois, vous devez.", en: "Prendre: je prends, vous prenez. Donner: je donne, vous donnez. Devoir: je dois, vous devez." },
    { fr: "« Je vous dois combien ? » : le « vous » se place avant le verbe.", en: "\"Je vous dois combien ?\": \"vous\" goes before the verb." } ],
  nuance: {
    fr: "Faux ami : « la monnaie » veut dire « change » (les petites pièces qu'on te rend), pas « money ». « Money » se dit « l'argent ». Autre différence : dans « Je vous dois combien ? » ou « Je vous donne mille francs », le « vous » se place avant le verbe, alors que l'anglais le met après (« I owe you », « I give you »).",
    en: "False friend: \"la monnaie\" means \"change\" (the small coins you get back), not \"money\". \"Money\" is \"l'argent\". Another difference: in \"Je vous dois combien ?\" or \"Je vous donne mille francs\", \"vous\" goes before the verb, whereas English puts it after (\"I owe you\", \"I give you\").",
    ex: [["Do you have change?", "Vous avez de la monnaie ?"], ["I don't have any money.", "Je n'ai pas d'argent."], ["How much do I owe you?", "Je vous dois combien ?"]] },
  sounds: ["s-nasales"],
  verbs: ["prendre", "donner", "devoir", "payer"],
  phrases: [
    ["Vous pouvez baisser le prix, s'il vous plaît ?", "Can you lower the price, please?", "voo poo-vay beh-say luh PREE seel voo PLEH", "/vu puve bese lə pʁi sil vu plɛ/"],
    ["C'est trop cher pour moi.", "It's too expensive for me.", "seh troh SHEHR poor MWAH", "/sɛ tʁo ʃɛʁ puʁ mwa/"],
    ["Quatre cents francs, ça va ?", "Four hundred francs, is that OK?", "ka-truh sahⁿ FRAHⁿ sa VA", "/katʁə sɑ̃ fʁɑ̃ sa va/"],
    ["Vous avez de la monnaie ?", "Do you have change?", "voo-za-vay duh la mo-NEH", "/vuz‿ave də la mɔnɛ/"],
    ["Je n'ai pas de monnaie.", "I don't have any change.", "zhuh nay pah duh mo-NEH", "/ʒə ne pa də mɔnɛ/"],
    ["Je peux payer par Mobile Money ?", "Can I pay by Mobile Money?", "zhuh pur pay-YAY par mo-bile MO-nee", "/ʒə pø peje paʁ mɔbajl mɔni/", "« Mobile Money » se dit souvent à l'anglaise."],
    ["Je vous dois combien ?", "How much do I owe you?", "zhuh voo dwah kohⁿ-BYAⁿ", "/ʒə vu dwa kɔ̃bjɛ̃/"],
    ["Je vous donne mille francs.", "I'm giving you one thousand francs.", "zhuh voo dawn meel FRAHⁿ", "/ʒə vu dɔn mil fʁɑ̃/"],
    ["Je paie maintenant.", "I'm paying now.", "zhuh peh maⁿt-NAHⁿ", "/ʒə pɛ mɛ̃tnɑ̃/"],
    ["Gardez la monnaie.", "Keep the change.", "gar-day la mo-NEH", "/ɡaʁde la mɔnɛ/"] ],
  build: {
    frames: [
      { fr: "Vous pouvez baisser le prix ? / prix + , ça va ?", ex: ["Trois cents francs, ça va ?", "Three hundred francs, is that OK?"], note: { fr: "Propose un prix avec « ça va ? ».", en: "Suggest a price with \"ça va ?\"." } },
      { fr: "Je vous donne + somme", ex: ["Je vous donne deux mille francs.", "I'm giving you two thousand francs."], note: { fr: "« vous » avant le verbe.", en: "\"vous\" before the verb." } },
      { fr: "Je peux payer + par Mobile Money / en espèces ?", ex: ["Je peux payer en espèces ?", "Can I pay in cash?"], note: { fr: "« en espèces » = in cash.", en: "\"en espèces\" = in cash." } } ],
    tasks: [
      { cue: "Ask her to lower the price.", tiles: ["Vous", "pouvez", "baisser", "le prix", "s'il vous plaît", "?"], ans: ["Vous pouvez baisser le prix, s'il vous plaît ?"], hint: { fr: "Vous pouvez + infinitif.", en: "Vous pouvez + infinitive." } },
      { cue: "Say you have no change.", tiles: ["Je", "n'ai", "pas", "de", "la", "monnaie"], ans: ["Je n'ai pas de monnaie."], hint: { fr: "Après « pas », « de la » devient « de ».", en: "After \"pas\", \"de la\" becomes \"de\"." } },
      { cue: "Ask how much you owe.", tiles: ["Je", "vous", "dois", "donne", "combien", "?"], ans: ["Je vous dois combien ?"], hint: { fr: "« to owe » = devoir.", en: "\"to owe\" = devoir." } },
      { cue: "Now suggest a price for something.", free: ["* ça va", "vous pouvez baisser *", "je vous donne *"], model: "Trois cents francs, ça va ?" } ] },
  ex: [
    { en: "How much do I owe you?", pre: "Je vous ", ans: "dois", post: " combien ?", verb: "devoir", h: [{ fr: "« devoir » avec « je ».", en: "\"devoir\" with \"je\"." }, { fr: "d + ois.", en: "d + ois." }] },
    { en: "I'm giving you a thousand francs.", pre: "Je vous ", ans: "donne", post: " mille francs.", verb: "donner", h: [{ fr: "« donner » avec « je ».", en: "\"donner\" with \"je\"." }, { fr: "Radical « donn- », terminaison « -e ».", en: "Stem \"donn-\", ending \"-e\"." }] },
    { en: "Do you have change?", pre: "Vous ", ans: "avez", post: " de la monnaie ?", verb: "avoir", h: [{ fr: "« avoir » avec « vous ».", en: "\"avoir\" with \"vous\"." }, { fr: "Terminaison « -ez ».", en: "Ending \"-ez\"." }] },
    { en: "Can I pay by Mobile Money?", pre: "Je ", ans: "peux", post: " payer par Mobile Money ?", verb: "pouvoir", h: [{ fr: "« pouvoir » avec « je ».", en: "\"pouvoir\" with \"je\"." }, { fr: "Forme courte qui finit par x.", en: "Short form ending in x." }] },
    { en: "I'm taking two mangoes.", pre: "Je ", ans: "prends", post: " deux mangues.", verb: "prendre", h: [{ fr: "« prendre » avec « je ».", en: "\"prendre\" with \"je\"." }, { fr: "Elle finit par « -ds ».", en: "It ends in \"-ds\"." }] } ],
  rp: { who: { fr: "La commerçante", en: "The market woman" },
    title: { fr: "Négocier les mangues", en: "Bargaining for mangoes" },
    setting: { fr: "Au marché, tu veux des mangues. Négocie le prix et paie.", en: "At the market, you want mangoes. Bargain for the price and pay." },
    turns: [
      ["p", "Bonjour, madame ! Vous voulez des mangues ?", "Hello, madam! Do you want some mangoes?"],
      ["b", "Say yes please, and ask how much.", "Oui, s'il vous plaît. C'est...", "Oui, s'il vous plaît. C'est combien ?", "Yes, please. How much is it?", ["oui s'il vous plaît c'est combien", "c'est combien"]],
      ["p", "Cinq cents francs.", "Five hundred francs."],
      ["b", "Ask her to lower the price.", "Vous pouvez baisser...", "Vous pouvez baisser le prix, s'il vous plaît ?", "Can you lower the price, please?", ["vous pouvez baisser le prix s'il vous plaît", "vous pouvez baisser le prix"]],
      ["p", "D'accord. Quatre cents francs pour vous.", "OK. Four hundred francs for you."],
      ["b", "Say you'll take two mangoes.", "Je prends...", "Je prends deux mangues.", "I'll take two mangoes.", ["je prends deux mangues", "d'accord je prends deux mangues"]],
      ["p", "Voilà ! Vous me devez huit cents francs.", "Here you are! You owe me eight hundred francs."],
      ["b", "Say you have no change and ask if you can pay by Mobile Money.", "Je n'ai pas de monnaie. Je peux...", "Je n'ai pas de monnaie. Je peux payer par Mobile Money ?", "I have no change. Can I pay by Mobile Money?", ["je n'ai pas de monnaie je peux payer par mobile money", "je peux payer par mobile money"]],
      ["p", "Oui, pas de problème.", "Yes, no problem."],
      ["b", "Thank her very much.", "Merci...", "Merci beaucoup !", "Thank you very much!", ["merci beaucoup", "merci"]] ] },
  chal: { title: { fr: "Obtenir une réduction", en: "Getting a discount" }, sec: 60,
    list: [
      { fr: "Demander le prix", en: "Ask the price" }, { fr: "Demander de baisser le prix", en: "Ask to lower the price" },
      { fr: "Proposer un prix", en: "Suggest a price" }, { fr: "Demander combien tu dois", en: "Ask how much you owe" },
      { fr: "Parler de monnaie ou de Mobile Money", en: "Talk about change or Mobile Money" } ] },
  mission: { fr: "Négocie un prix au marché, même de cinquante francs.", en: "Bargain for a price at the market, even by fifty francs." }
});

PARTS.push({
  n: 21, bloc: 4,
  title: { fr: "Choisir des produits", en: "Choosing products" },
  goals: [
    { fr: "Dire la quantité que tu veux", en: "Say the quantity you want" },
    { fr: "Demander si un produit est disponible", en: "Ask if a product is available" },
    { fr: "Dire que tu achètes quelque chose", en: "Say you are buying something" } ],
  recall: [
    { fr: "Pour une quantité : un kilo de, un tas de, une bouteille de, ou un nombre : deux mangues.", en: "For a quantity: un kilo de, un tas de, une bouteille de, or a number: deux mangues." },
    { fr: "Voir : je vois, vous voyez. Acheter : j'achète, vous achetez (accent grave avec « je »).", en: "Voir: je vois, vous voyez. Acheter: j'achète, vous achetez (grave accent with \"je\")." },
    { fr: "« Je prends » veut dire « I'll take » : c'est la phrase de la décision.", en: "\"Je prends\" means \"I'll take\": it's the sentence for deciding." } ],
  nuance: {
    fr: "Le français met souvent un petit mot devant une chose qu'on ne compte pas : « Je prends du pain », « Vous avez de l'eau ? », « Je vois des ananas ». En anglais, on dit « some », ou rien du tout : « I'll take bread ». Et « je prends » se dit au présent là où l'anglais dit « I'll take ».",
    en: "French often puts a small word in front of things you don't count: \"Je prends du pain\", \"Vous avez de l'eau ?\", \"Je vois des ananas\". In English you say \"some\", or nothing at all: \"I'll take bread\". And \"je prends\" is in the present where English says \"I'll take\".",
    ex: [["I'll take bread.", "Je prends du pain."], ["Do you have (some) onions?", "Vous avez des oignons ?"], ["I'm buying fish.", "J'achète du poisson."]] },
  sounds: ["s-oi", "s-liaison"],
  verbs: ["voir", "acheter", "prendre"],
  phrases: [
    ["Je prends deux mangues.", "I'll take two mangoes.", "zhuh prahⁿ dur MAHⁿG", "/ʒə pʁɑ̃ dø mɑ̃ɡ/"],
    ["Je voudrais un kilo de tomates.", "I would like a kilo of tomatoes.", "zhuh voo-dreh aⁿ kee-loh duh to-MAT", "/ʒə vudʁɛ ɛ̃ kilo də tɔmat/"],
    ["Un tas de piment, s'il vous plaît.", "A pile of chili, please.", "aⁿ tah duh pee-MAHⁿ seel voo PLEH", "/ɛ̃ ta də pimɑ̃ sil vu plɛ/"],
    ["Je vois des ananas.", "I see some pineapples.", "zhuh vwah day-za-na-NAH", "/ʒə vwa dez‿anana/"],
    ["Vous avez des oignons ?", "Do you have any onions?", "voo-za-vay day-zo-NYOHⁿ", "/vuz‿ave dez‿ɔɲɔ̃/"],
    ["J'achète du poisson.", "I'm buying fish.", "zha-shet dew pwa-SOHⁿ", "/ʒaʃɛt dy pwasɔ̃/"],
    ["Ils sont frais ?", "Are they fresh?", "eel sohⁿ FREH", "/il sɔ̃ fʁɛ/"],
    ["Je prends celui-là.", "I'll take that one.", "zhuh prahⁿ suh-lwee-LA", "/ʒə pʁɑ̃ səlɥila/"],
    ["Ça suffit, merci.", "That's enough, thank you.", "sa sew-FEE mehr-SEE", "/sa syfi mɛʁsi/"] ],
  build: {
    frames: [
      { fr: "Je prends + quantité + (de) + produit", ex: ["Je prends un tas de tomates.", "I'll take a pile of tomatoes."], note: { fr: "un kilo de, un tas de, une bouteille de : « de » sans article.", en: "un kilo de, un tas de, une bouteille de: \"de\" with no article." } },
      { fr: "Vous avez + du / de la / des + produit ?", ex: ["Vous avez du piment ?", "Do you have chili?"], note: { fr: "du (masculin), de la (féminin), des (pluriel).", en: "du (masculine), de la (feminine), des (plural)." } } ],
    tasks: [
      { cue: "Say you'll take two mangoes.", tiles: ["Je", "prends", "prend", "deux", "mangues"], ans: ["Je prends deux mangues."], hint: { fr: "Avec « je » : prends.", en: "With \"je\": prends." } },
      { cue: "Ask if she has onions.", tiles: ["Vous", "avez", "des", "de", "oignons", "?"], ans: ["Vous avez des oignons ?"], hint: { fr: "Pluriel : « des ».", en: "Plural: \"des\"." } },
      { cue: "Say you are buying fish.", tiles: ["J'achète", "du", "de la", "poisson"], ans: ["J'achète du poisson."], hint: { fr: "Poisson est masculin : « du ».", en: "Poisson is masculine: \"du\"." } },
      { cue: "Now say what you buy at the market.", free: ["je prends *", "j'achète *", "je voudrais *"], model: "Je prends un kilo de tomates." } ] },
  ex: [
    { en: "I'll take two mangoes.", pre: "Je ", ans: "prends", post: " deux mangues.", verb: "prendre", h: [{ fr: "« prendre » avec « je ».", en: "\"prendre\" with \"je\"." }, { fr: "Elle finit par « -ds ».", en: "It ends in \"-ds\"." }] },
    { en: "I see some pineapples.", pre: "Je ", ans: "vois", post: " des ananas.", verb: "voir", h: [{ fr: "« voir » avec « je ».", en: "\"voir\" with \"je\"." }, { fr: "v + ois.", en: "v + ois." }] },
    { en: "I'm buying fish.", pre: "J'", ans: "achète", post: " du poisson.", h: [{ fr: "« acheter » avec « je ».", en: "\"acheter\" with \"je\"." }, { fr: "Un accent grave sur le deuxième e.", en: "A grave accent on the second e." }] },
    { en: "Do you see the tomatoes? (polite)", pre: "Vous ", ans: "voyez", post: " les tomates ?", verb: "voir", h: [{ fr: "« voir » avec « vous ».", en: "\"voir\" with \"vous\"." }, { fr: "Le i devient y : voy + ez.", en: "The i becomes y: voy + ez." }] } ],
  rp: { who: { fr: "Une vendeuse au marché", en: "A market seller" },
    title: { fr: "Faire ses courses", en: "Doing the shopping" },
    setting: { fr: "Au marché, une vendeuse te montre ses produits.", en: "At the market, a seller shows you her products." },
    turns: [
      ["p", "Bonjour, madame ! Vous voyez les ananas ? Ils sont très bons.", "Hello, madam! Do you see the pineapples? They are very good."],
      ["b", "Say yes, you see them, and you'll take two pineapples.", "Oui, je vois... Je prends...", "Oui, je vois les ananas. Je prends deux ananas.", "Yes, I see the pineapples. I'll take two pineapples.", ["oui je vois les ananas je prends deux ananas", "je prends deux ananas"]],
      ["p", "Et avec ça ?", "Anything else?"],
      ["b", "Ask for a pile of chili, please.", "Un tas de...", "Un tas de piment, s'il vous plaît.", "A pile of chili, please.", ["un tas de piment s'il vous plaît", "je voudrais un tas de piment"]],
      ["p", "Voilà. Autre chose ?", "Here you are. Anything else?"],
      ["b", "Ask if she has onions.", "Vous avez...", "Vous avez des oignons ?", "Do you have any onions?", ["vous avez des oignons"]],
      ["p", "Non, pas aujourd'hui.", "No, not today."],
      ["b", "Say OK, that's enough, thank you.", "D'accord. Ça suffit...", "D'accord. Ça suffit, merci.", "OK. That's enough, thank you.", ["d'accord ça suffit merci", "ça suffit merci"]] ] },
  chal: { title: { fr: "Acheter trois produits", en: "Buy three products" }, sec: 60,
    list: [
      { fr: "Un produit avec un nombre (deux mangues)", en: "A product with a number (two mangoes)" },
      { fr: "Un produit avec une quantité (un kilo de, un tas de)", en: "A product with a quantity (a kilo of, a pile of)" },
      { fr: "Demander si un produit est disponible", en: "Ask if a product is available" } ] },
  mission: { fr: "Achète au moins un produit au marché en parlant seulement français.", en: "Buy at least one product at the market speaking only French." }
});

PARTS.push({
  n: 22, bloc: 4,
  title: { fr: "Zemidjan et taxi", en: "Zemidjan and taxi" },
  goals: [
    { fr: "Dire où tu vas", en: "Say where you are going" },
    { fr: "Demander le prix d'un trajet", en: "Ask the price of a ride" },
    { fr: "Demander d'attendre ou d'aller doucement", en: "Ask the driver to wait or go slowly" } ],
  recall: [
    { fr: "Aller : je vais, tu vas, il va, nous allons, vous allez, ils vont.", en: "Aller: je vais, tu vas, il va, nous allons, vous allez, ils vont." },
    { fr: "« Je vais » + à (ville, lieu sans article), au (masculin), à la (féminin), aux (pluriel) : je vais à Ganhi, au marché, à la gare, aux Halles.", en: "\"Je vais\" + à (city, place without article), au (masculine), à la (feminine), aux (plural): je vais à Ganhi, au marché, à la gare, aux Halles." },
    { fr: "Attendre : j'attends, vous attendez.", en: "Attendre: j'attends, vous attendez." } ],
  nuance: {
    fr: "Faux ami : « attendre » veut dire « to wait », pas « to attend ». « J'attends le taxi » = « I'm waiting for the taxi » : pas de « for » en français. « Prendre un taxi » se dit comme en anglais (« take a taxi »).",
    en: "False friend: \"attendre\" means \"to wait\", not \"to attend\". \"J'attends le taxi\" = \"I'm waiting for the taxi\": no \"for\" in French. \"Prendre un taxi\" works like English (\"take a taxi\").",
    ex: [["I'm waiting for the taxi.", "J'attends le taxi."], ["Can you wait five minutes?", "Vous pouvez attendre cinq minutes ?"], ["I'm taking a zemidjan.", "Je prends un zemidjan."]] },
  sounds: ["s-liaison", "s-oi"],
  verbs: ["aller", "attendre", "prendre"],
  phrases: [
    ["Je vais au marché.", "I'm going to the market.", "zhuh veh-zoh mar-SHAY", "/ʒə vɛz‿o maʁʃe/"],
    ["Vous allez où ?", "Where are you going?", "voo-za-lay OO", "/vuz‿ale u/"],
    ["C'est combien pour aller à Ganhi ?", "How much to go to Ganhi?", "seh kohⁿ-byaⁿ poor a-lay a gan-YEE", "/sɛ kɔ̃bjɛ̃ puʁ ale a ɡaɲi/"],
    ["Je vais à la gare routière.", "I'm going to the bus station.", "zhuh veh a la gar roo-TYEHR", "/ʒə vɛ a la ɡaʁ ʁutjɛʁ/"],
    ["Je prends un zemidjan.", "I'm taking a zemidjan.", "zhuh prahⁿ aⁿ zay-mee-DJAHⁿ", "/ʒə pʁɑ̃ ɛ̃ zemidʒɑ̃/"],
    ["J'attends le taxi.", "I'm waiting for the taxi.", "zha-tahⁿ luh tak-SEE", "/ʒatɑ̃ lə taksi/"],
    ["Vous pouvez attendre cinq minutes ?", "Can you wait five minutes?", "voo poo-vay-za-tahⁿdr saⁿ mee-NEWT", "/vu puvez‿atɑ̃dʁ sɛ̃ minyt/"],
    ["On y va ?", "Shall we go?", "ohⁿ-nee VA", "/ɔ̃n‿i va/"],
    ["Doucement, s'il vous plaît.", "Slowly, please.", "doos-MAHⁿ seel voo PLEH", "/dusmɑ̃ sil vu plɛ/"] ],
  build: {
    frames: [
      { fr: "Je vais + à / au / à la / aux + lieu", ex: ["Je vais à la pharmacie.", "I'm going to the pharmacy."], note: { fr: "à + le = au ; à + les = aux.", en: "à + le = au; à + les = aux." } },
      { fr: "C'est combien pour aller + à + lieu ?", ex: ["C'est combien pour aller au marché ?", "How much to go to the market?"], note: { fr: "La question type avant de monter.", en: "The standard question before getting on." } } ],
    tasks: [
      { cue: "Say you're going to the market.", tiles: ["Je", "vais", "va", "au", "à la", "marché"], ans: ["Je vais au marché."], hint: { fr: "Marché est masculin : « au ».", en: "Marché is masculine: \"au\"." } },
      { cue: "Ask the price to go to Ganhi.", tiles: ["C'est combien", "pour aller", "à", "au", "Ganhi", "?"], ans: ["C'est combien pour aller à Ganhi ?"], hint: { fr: "Un nom de quartier, sans article : « à ».", en: "A neighbourhood name, no article: \"à\"." } },
      { cue: "Say you're waiting for the taxi.", tiles: ["J'attends", "pour", "le", "taxi"], ans: ["J'attends le taxi."], hint: { fr: "Pas de « pour » après « attendre ».", en: "No \"pour\" after \"attendre\"." } },
      { cue: "Now tell the driver where you are going.", free: ["je vais *"], model: "Je vais à la gare routière." } ] },
  ex: [
    { en: "I'm going to the market.", pre: "Je ", ans: "vais", post: " au marché.", verb: "aller", h: [{ fr: "« aller » avec « je » : forme irrégulière.", en: "\"aller\" with \"je\": irregular form." }, { fr: "v + ais.", en: "v + ais." }] },
    { en: "Where are you going? (polite)", pre: "Vous ", ans: "allez", post: " où ?", verb: "aller", h: [{ fr: "« aller » avec « vous ».", en: "\"aller\" with \"vous\"." }, { fr: "Radical « all- », terminaison « -ez ».", en: "Stem \"all-\", ending \"-ez\"." }] },
    { en: "I'm waiting for the taxi.", pre: "J'", ans: "attends", post: " le taxi.", h: [{ fr: "« attendre » avec « je ».", en: "\"attendre\" with \"je\"." }, { fr: "Elle finit par « -ds ».", en: "It ends in \"-ds\"." }] },
    { en: "Shall we go?", pre: "On y ", ans: "va", post: " ?", verb: "aller", h: [{ fr: "« aller » avec « on » (comme « il »).", en: "\"aller\" with \"on\" (like \"il\")." }, { fr: "Deux lettres.", en: "Two letters." }] } ],
  rp: { who: { fr: "Le chauffeur de zemidjan", en: "The zemidjan driver" },
    title: { fr: "Prendre un zemidjan", en: "Taking a zemidjan" },
    setting: { fr: "Un chauffeur de zemidjan s'arrête devant toi.", en: "A zemidjan driver stops in front of you." },
    turns: [
      ["p", "Bonjour ! Vous allez où ?", "Hello! Where are you going?"],
      ["b", "Say where you are going (any place).", "Je vais à...", "Je vais à la gare routière.", "I'm going to the bus station.", ["je vais à *", "je vais au *", "je vais aux *"]],
      ["p", "C'est cinq cents francs.", "It's five hundred francs."],
      ["b", "Ask him to lower the price.", "Vous pouvez baisser...", "Vous pouvez baisser le prix, s'il vous plaît ?", "Can you lower the price, please?", ["vous pouvez baisser le prix s'il vous plaît", "vous pouvez baisser le prix"]],
      ["p", "Quatre cents. On y va ?", "Four hundred. Shall we go?"],
      ["b", "Say yes, let's go, and ask him to go slowly.", "Oui, on y va. Doucement...", "Oui, on y va. Doucement, s'il vous plaît.", "Yes, let's go. Slowly, please.", ["oui on y va doucement s'il vous plaît", "on y va doucement s'il vous plaît", "oui on y va"]],
      ["p", "Pas de problème !", "No problem!"] ] },
  chal: { title: { fr: "Fixer un prix avec un chauffeur", en: "Agree a price with a driver" }, sec: 60,
    list: [
      { fr: "Saluer le chauffeur", en: "Greet the driver" }, { fr: "Dire où tu vas", en: "Say where you are going" },
      { fr: "Demander le prix", en: "Ask the price" }, { fr: "Négocier", en: "Bargain" },
      { fr: "Demander d'aller doucement", en: "Ask him to go slowly" } ] },
  mission: { fr: "Prends un zemidjan et dis ta destination en français.", en: "Take a zemidjan and say your destination in French." }
});

PARTS.push({
  n: 23, bloc: 4,
  title: { fr: "Le chemin", en: "Directions" },
  goals: [
    { fr: "Demander où se trouve un lieu", en: "Ask where a place is" },
    { fr: "Guider un chauffeur : droite, gauche, tout droit", en: "Guide a driver: right, left, straight on" },
    { fr: "Demander de s'arrêter", en: "Ask the driver to stop" } ],
  recall: [
    { fr: "Pour guider : « Tournez à droite », « Tournez à gauche », « Allez tout droit ».", en: "To guide: \"Tournez à droite\", \"Tournez à gauche\", \"Allez tout droit\"." },
    { fr: "Pour situer : près, loin, juste après, à côté de, en face de.", en: "To locate: près, loin, juste après, à côté de, en face de." },
    { fr: "Pour s'arrêter : « Arrêtez-vous ici, s'il vous plaît » ou, plus doux, « Vous pouvez vous arrêter ici ? ».", en: "To stop: \"Arrêtez-vous ici, s'il vous plaît\" or, softer, \"Vous pouvez vous arrêter ici ?\"." } ],
  nuance: {
    fr: "Le piège classique des directions : « à droite » veut dire « right », mais « tout droit » veut dire « straight on ». Les deux se ressemblent, il faut bien écouter le « tout ». Et l'impératif français n'a pas de sujet, comme en anglais : « Tournez ! » = « Turn! ».",
    en: "The classic directions trap: \"à droite\" means \"right\", but \"tout droit\" means \"straight on\". They sound alike, so listen for \"tout\". And the French imperative has no subject, like English: \"Tournez !\" = \"Turn!\".",
    ex: [["Turn right.", "Tournez à droite."], ["Go straight on.", "Allez tout droit."], ["Stop here.", "Arrêtez-vous ici."]] },
  sounds: ["s-r", "s-oi"],
  verbs: ["aller"],
  phrases: [
    ["Pardon, où est la banque ?", "Excuse me, where is the bank?", "par-dohⁿ oo eh la BAHⁿK", "/paʁdɔ̃ u ɛ la bɑ̃k/"],
    ["C'est loin d'ici ?", "Is it far from here?", "seh lwaⁿ dee-SEE", "/sɛ lwɛ̃ disi/"],
    ["C'est tout près.", "It's very close.", "seh too PREH", "/sɛ tu pʁɛ/"],
    ["Allez tout droit.", "Go straight on.", "a-lay too DRWAH", "/ale tu dʁwa/"],
    ["Tournez à droite.", "Turn right.", "toor-nay a DRWAHT", "/tuʁne a dʁwat/"],
    ["Tournez à gauche.", "Turn left.", "toor-nay a GOHSH", "/tuʁne a ɡoʃ/"],
    ["Juste après la pharmacie.", "Just after the pharmacy.", "zhewst a-preh la far-ma-SEE", "/ʒyst apʁɛ la faʁmasi/"],
    ["Arrêtez-vous ici, s'il vous plaît.", "Stop here, please.", "a-reh-tay-voo-zee-SEE seel voo PLEH", "/aʁɛte vuz‿isi sil vu plɛ/"],
    ["Vous pouvez vous arrêter ici, s'il vous plaît ?", "Can you stop here, please?", "voo poo-vay voo-za-reh-tay ee-SEE seel voo PLEH", "/vu puve vuz‿aʁɛte isi sil vu plɛ/"] ],
  build: {
    frames: [
      { fr: "Tournez à + droite / gauche", ex: ["Tournez à gauche.", "Turn left."], note: { fr: "droite = right, gauche = left.", en: "droite = right, gauche = left." } },
      { fr: "Allez + tout droit", ex: ["Allez tout droit.", "Go straight on."], note: { fr: "tout droit = straight on.", en: "tout droit = straight on." } },
      { fr: "C'est + près / loin / juste après + lieu", ex: ["C'est juste après la banque.", "It's just after the bank."], note: { fr: "Pour situer un lieu.", en: "To locate a place." } } ],
    tasks: [
      { cue: "Tell the driver to turn left.", tiles: ["Tournez", "à", "gauche", "droite"], ans: ["Tournez à gauche."], hint: { fr: "Left = gauche.", en: "Left = gauche." } },
      { cue: "Tell the driver to go straight on.", tiles: ["Allez", "tout droit", "à droite"], ans: ["Allez tout droit."], hint: { fr: "Straight on = tout droit.", en: "Straight on = tout droit." } },
      { cue: "Ask the driver to stop here.", tiles: ["Arrêtez-vous", "ici", "s'il vous plaît", "là-bas"], ans: ["Arrêtez-vous ici, s'il vous plaît."], hint: { fr: "Here = ici.", en: "Here = ici." } },
      { cue: "Now give directions to a place you know.", free: ["tournez *", "allez *", "c'est *"], model: "Allez tout droit, puis tournez à droite." } ] },
  ex: [
    { en: "Turn right.", pre: "Tournez à ", ans: "droite", post: ".", h: [{ fr: "Le mot pour « right ».", en: "The word for \"right\"." }, { fr: "Il finit par un e : droit + e.", en: "It ends with an e: droit + e." }] },
    { en: "Go straight on.", pre: "Allez tout ", ans: "droit", post: ".", h: [{ fr: "« Straight on » = tout + ...", en: "\"Straight on\" = tout + ..." }, { fr: "Sans e final.", en: "No final e." }] },
    { en: "Is it far from here?", pre: "C'est ", ans: "loin", post: " d'ici ?", h: [{ fr: "Le contraire de « près ».", en: "The opposite of \"près\"." }, { fr: "Il finit par le son nasal « in ».", en: "It ends with the nasal sound \"in\"." }] },
    { en: "Stop here, please.", pre: "", ans: "Arrêtez", post: "-vous ici, s'il vous plaît.", h: [{ fr: "Le verbe « arrêter » à l'impératif, avec « vous ».", en: "The verb \"arrêter\" in the imperative, with \"vous\"." }, { fr: "Terminaison « -ez ».", en: "Ending \"-ez\"." }] } ],
  rp: { who: { fr: "Le chauffeur de zemidjan", en: "The zemidjan driver" },
    title: { fr: "Guider le chauffeur", en: "Guiding the driver" },
    setting: { fr: "Le chauffeur ne connaît pas l'adresse. Guide-le jusqu'à destination.", en: "The driver doesn't know the address. Guide him to your destination." },
    turns: [
      ["p", "On tourne où, madame ?", "Where do we turn, madam?"],
      ["b", "Tell him to turn right.", "Tournez à...", "Tournez à droite.", "Turn right.", ["tournez à droite"]],
      ["p", "Et après ?", "And then?"],
      ["b", "Tell him to go straight on.", "Allez tout...", "Allez tout droit.", "Go straight on.", ["allez tout droit"]],
      ["p", "C'est loin ?", "Is it far?"],
      ["b", "Say it's very close, just after the pharmacy.", "C'est tout près, juste...", "C'est tout près, juste après la pharmacie.", "It's very close, just after the pharmacy.", ["c'est tout près juste après la pharmacie", "c'est tout près", "juste après la pharmacie"]],
      ["p", "D'accord. Ici ?", "OK. Here?"],
      ["b", "Ask him to stop here, please.", "Oui. Arrêtez-vous...", "Oui. Arrêtez-vous ici, s'il vous plaît.", "Yes. Stop here, please.", ["oui arrêtez vous ici s'il vous plaît", "arrêtez vous ici s'il vous plaît", "vous pouvez vous arrêter ici s'il vous plaît"]] ] },
  chal: { title: { fr: "Guider un chauffeur de A à B", en: "Guide a driver from A to B" }, sec: 60,
    list: [
      { fr: "Tourner à droite", en: "Turn right" }, { fr: "Tourner à gauche", en: "Turn left" },
      { fr: "Aller tout droit", en: "Go straight on" }, { fr: "Situer le lieu (juste après, à côté de)", en: "Locate the place (just after, next to)" },
      { fr: "Demander de s'arrêter", en: "Ask to stop" } ] },
  mission: { fr: "Guide un chauffeur au moins une fois en français jusqu'à chez toi ou ton travail.", en: "Guide a driver at least once in French to your home or workplace." }
});

PARTS.push({
  n: 24, bloc: 4, bilan: true,
  title: { fr: "Bilan oral 4", en: "Speaking review 4" },
  goals: [
    { fr: "Faire tes courses du début à la fin en français", en: "Do your shopping from start to finish in French" },
    { fr: "Rentrer en zemidjan en guidant le chauffeur", en: "Ride home by zemidjan, guiding the driver" } ],
  recall: [
    { fr: "Pas de contenu nouveau : tu reprends tout le bloc 4 à l'oral.", en: "No new content: you go over all of block 4 out loud." },
    { fr: "Retiens : la monnaie = change ; attendre = to wait ; à droite = right, tout droit = straight on.", en: "Remember: la monnaie = change; attendre = to wait; à droite = right, tout droit = straight on." } ],
  quiz: [
    { q: { fr: "« Vous avez de la monnaie ? » veut dire :", en: "\"Vous avez de la monnaie ?\" means:" }, opts: ["Do you have money?", "Do you have change?"], a: 1, why: { fr: "La monnaie = change. Money = l'argent.", en: "La monnaie = change. Money = l'argent." } },
    { q: { fr: "« I'm waiting for the taxi » :", en: "\"I'm waiting for the taxi\":" }, opts: ["J'attends pour le taxi.", "J'attends le taxi."], a: 1, why: { fr: "Pas de « pour » après « attendre ».", en: "No \"pour\" after \"attendre\"." } },
    { q: { fr: "« Go straight on » :", en: "\"Go straight on\":" }, opts: ["Allez à droite.", "Allez tout droit."], a: 1, why: { fr: "Tout droit = straight on ; à droite = right.", en: "Tout droit = straight on; à droite = right." } },
    { q: { fr: "« I'll take bread » :", en: "\"I'll take bread\":" }, opts: ["Je prends pain.", "Je prends du pain."], a: 1, why: { fr: "Le français met « du » devant une chose qu'on ne compte pas.", en: "French puts \"du\" in front of things you don't count." } },
    { q: { fr: "« How much do I owe you? » :", en: "\"How much do I owe you?\":" }, opts: ["Je dois vous combien ?", "Je vous dois combien ?"], a: 1, why: { fr: "« vous » avant le verbe.", en: "\"vous\" before the verb." } } ],
  rp: { who: { fr: "La commerçante, puis le chauffeur", en: "The market woman, then the driver" },
    title: { fr: "Le marché, puis le retour en zemidjan", en: "The market, then home by zemidjan" },
    setting: { fr: "Tu achètes des mangues, puis tu rentres en zemidjan.", en: "You buy mangoes, then you go home by zemidjan." },
    turns: [
      ["p", "Bonjour, madame ! Vous voulez des mangues ?", "Hello, madam! Do you want some mangoes?"],
      ["b", "Greet her, say yes please and ask how much.", "Bonjour ! Oui, s'il vous plaît...", "Bonjour ! Oui, s'il vous plaît. C'est combien ?", "Hello! Yes, please. How much is it?", ["bonjour oui s'il vous plaît c'est combien", "oui s'il vous plaît c'est combien", "c'est combien"]],
      ["p", "Cinq cents francs.", "Five hundred francs."],
      ["b", "Ask her to lower the price.", "Vous pouvez baisser...", "Vous pouvez baisser le prix, s'il vous plaît ?", "Can you lower the price, please?", ["vous pouvez baisser le prix s'il vous plaît", "vous pouvez baisser le prix"]],
      ["p", "D'accord. Quatre cents francs pour vous.", "OK. Four hundred francs for you."],
      ["b", "Thank her; say you have no change and ask if she has some.", "Merci ! Je n'ai pas de monnaie...", "Merci ! Je n'ai pas de monnaie. Vous avez de la monnaie ?", "Thank you! I don't have change. Do you have change?", ["merci je n'ai pas de monnaie vous avez de la monnaie", "je n'ai pas de monnaie vous avez de la monnaie"]],
      ["p", "Oui, pas de problème. Voilà !", "Yes, no problem. Here you are!"],
      ["b", "Thank her and say goodbye.", "Merci beaucoup...", "Merci beaucoup. Au revoir !", "Thank you very much. Goodbye!", ["merci beaucoup au revoir", "merci au revoir"]],
      ["p", "Bonjour ! Vous allez où ?", "Hello! Where are you going? (the driver)"],
      ["b", "Tell the driver where you are going.", "Je vais à...", "Je vais à Ganhi.", "I'm going to Ganhi.", ["je vais à *", "je vais au *", "je vais aux *"]],
      ["p", "Trois cents francs. On y va ?", "Three hundred francs. Shall we go?"],
      ["b", "Say yes, let's go.", "Oui, on y...", "Oui, on y va.", "Yes, let's go.", ["oui on y va", "d'accord on y va"]],
      ["p", "On tourne où ?", "Where do we turn?"],
      ["b", "Tell him to turn left, then stop just after the pharmacy.", "Tournez à gauche...", "Tournez à gauche. Arrêtez-vous juste après la pharmacie.", "Turn left. Stop just after the pharmacy.", ["tournez à gauche arrêtez vous juste après la pharmacie", "tournez à gauche"]] ] },
  chal: { title: { fr: "Courses et retour", en: "Shopping and the ride home" }, sec: 60,
    list: [
      { fr: "Demander un prix et négocier", en: "Ask a price and bargain" }, { fr: "Choisir une quantité", en: "Choose a quantity" },
      { fr: "Payer et parler de monnaie", en: "Pay and talk about change" }, { fr: "Dire ta destination au chauffeur", en: "Tell the driver your destination" },
      { fr: "Guider et demander de s'arrêter", en: "Guide and ask to stop" } ] },
  mission: { fr: "Fais une sortie complète en français : marché, puis retour en zemidjan.", en: "Do a full outing in French: market, then home by zemidjan." }
});
