/* ==========================================================================
   BLOC 5 - Raconter, prévoir, vivre ensemble (parties 25 à 30)
   Formats : voir bloc1.js
   ========================================================================== */
window.PARTS = window.PARTS || [];

PARTS.push({
  n: 25, bloc: 5,
  title: { fr: "Raconter hier avec « avoir »", en: "Telling about yesterday with \"avoir\"" },
  goals: [
    { fr: "Dire ce que tu as fait hier", en: "Say what you did yesterday" },
    { fr: "Dire ce que tu n'as pas fait", en: "Say what you didn't do" },
    { fr: "Demander à quelqu'un sa journée d'hier", en: "Ask someone about their day yesterday" } ],
  recall: [
    { fr: "Le passé composé = avoir au présent + participe passé : j'ai mangé, tu as pris, il a fait.", en: "The passé composé = avoir in the present + past participle: j'ai mangé, tu as pris, il a fait." },
    { fr: "Les verbes en -er donnent un participe en -é (mangé, acheté, travaillé). Les autres sont à apprendre : pris, fait, vu, eu, dit, bu.", en: "-er verbs give a participle in -é (mangé, acheté, travaillé). The others must be learned: pris, fait, vu, eu, dit, bu." },
    { fr: "À la négation, « ne » et « pas » entourent l'auxiliaire : je n'ai pas mangé.", en: "In the negative, \"ne\" and \"pas\" go around the auxiliary: je n'ai pas mangé." } ],
  nuance: {
    fr: "Le passé composé couvre deux temps anglais : « J'ai mangé » veut dire « I ate » (hier, à un moment précis) ou « I have eaten » (déjà, jusqu'à maintenant). Le contexte et les marqueurs (hier, déjà) font la différence.",
    en: "The passé composé covers two English tenses: \"J'ai mangé\" means \"I ate\" (yesterday, at a set time) or \"I have eaten\" (already, up to now). Context and markers (hier, déjà) make the difference.",
    ex: [["Yesterday I ate rice.", "Hier, j'ai mangé du riz."], ["I have already eaten.", "J'ai déjà mangé."], ["I didn't eat.", "Je n'ai pas mangé."]] },
  sounds: ["s-participe"],
  verbs: ["manger", "acheter", "prendre", "faire", "voir", "travailler"],
  phrases: [
    ["Hier, j'ai acheté du poisson.", "Yesterday I bought fish.", "yehr zhay ash-tay dew pwa-SOHⁿ", "/jɛʁ ʒe aʃte dy pwasɔ̃/"],
    ["Hier, j'ai mangé du riz.", "Yesterday I ate rice.", "yehr zhay mahⁿ-zhay dew REE", "/jɛʁ ʒe mɑ̃ʒe dy ʁi/"],
    ["Hier, j'ai travaillé toute la journée.", "Yesterday I worked all day.", "yehr zhay tra-va-yay toot la zhoor-NAY", "/jɛʁ ʒe tʁavaje tut la ʒuʁne/"],
    ["Avant-hier, j'ai pris un zemidjan.", "The day before yesterday I took a zemidjan.", "a-vahⁿ-tyehr zhay pree aⁿ zay-mee-DJAHⁿ", "/avɑ̃tjɛʁ ʒe pʁi ɛ̃ zemidʒɑ̃/"],
    ["J'ai fait une vidéo pour une marque.", "I made a video for a brand.", "zhay feh ewn vee-day-OH poor ewn MARK", "/ʒe fɛ yn video puʁ yn maʁk/"],
    ["J'ai vu Mariam au marché.", "I saw Mariam at the market.", "zhay vew mar-yam oh mar-SHAY", "/ʒe vy maʁjam o maʁʃe/"],
    ["Je n'ai pas mangé.", "I didn't eat.", "zhuh nay pah mahⁿ-ZHAY", "/ʒə ne pa mɑ̃ʒe/"],
    ["J'ai déjà mangé.", "I have already eaten.", "zhay day-zha mahⁿ-ZHAY", "/ʒe deʒa mɑ̃ʒe/"],
    ["Qu'est-ce que tu as fait hier ?", "What did you do yesterday?", "kes-kuh tew a feh YEHR", "/kɛskə ty a fɛ jɛʁ/"] ],
  build: {
    frames: [
      { fr: "Hier + j'ai + participe passé + complément", ex: ["Hier, j'ai acheté des mangues.", "Yesterday I bought mangoes."], note: { fr: "acheté, mangé, travaillé, pris, fait, vu.", en: "acheté, mangé, travaillé, pris, fait, vu." } },
      { fr: "Je n'ai pas + participe passé", ex: ["Je n'ai pas travaillé.", "I didn't work."], note: { fr: "« ne » et « pas » autour de « ai ».", en: "\"ne\" and \"pas\" around \"ai\"." } },
      { fr: "Qu'est-ce que tu as / vous avez + fait + hier ?", ex: ["Qu'est-ce que vous avez fait hier ?", "What did you do yesterday?"], note: { fr: "La question pour faire raconter.", en: "The question to get someone to tell their story." } } ],
    tasks: [
      { cue: "Say that yesterday you ate rice.", tiles: ["Hier", "j'ai", "mangé", "manger", "du riz"], ans: ["Hier, j'ai mangé du riz."], hint: { fr: "Le participe passé : mangé.", en: "The past participle: mangé." } },
      { cue: "Say you didn't eat.", tiles: ["Je", "n'ai", "ai", "pas", "mangé"], ans: ["Je n'ai pas mangé."], hint: { fr: "« n' » et « pas » autour de « ai ».", en: "\"n'\" and \"pas\" around \"ai\"." } },
      { cue: "Ask a friend what she did yesterday.", tiles: ["Qu'est-ce que", "tu", "as", "fait", "fais", "hier", "?"], ans: ["Qu'est-ce que tu as fait hier ?"], hint: { fr: "Passé composé : as fait.", en: "Passé composé: as fait." } },
      { cue: "Now say two things you did yesterday.", free: ["hier j'ai *", "j'ai *"], model: "Hier, j'ai travaillé. J'ai acheté du poisson." } ] },
  ex: [
    { en: "Yesterday I bought fish.", pre: "Hier, j'ai ", ans: "acheté", post: " du poisson.", h: [{ fr: "Participe passé d'un verbe en -er.", en: "Past participle of an -er verb." }, { fr: "achet + é.", en: "achet + é." }] },
    { en: "Yesterday I worked all day.", pre: "Hier, j'", ans: "ai travaillé", post: " toute la journée.", h: [{ fr: "« hier » = passé composé : avoir + participe.", en: "\"hier\" = passé composé: avoir + participle." }, { fr: "Auxiliaire : « ai ».", en: "Auxiliary: \"ai\"." }] },
    { en: "I didn't eat.", pre: "Je n'ai pas ", ans: "mangé", post: ".", h: [{ fr: "Le participe passé ne change pas à la négation.", en: "The past participle doesn't change in the negative." }, { fr: "mang + é.", en: "mang + é." }] },
    { en: "I saw Mariam at the market.", pre: "J'ai ", ans: "vu", post: " Mariam au marché.", h: [{ fr: "Participe passé irrégulier de « voir ».", en: "Irregular past participle of \"voir\"." }, { fr: "Deux lettres.", en: "Two letters." }] } ],
  rp: { who: { fr: "Grâce, ton amie", en: "Grâce, your friend" },
    title: { fr: "Ta journée d'hier", en: "Your day yesterday" },
    setting: { fr: "Grâce te demande ce que tu as fait hier. Elle te tutoie.", en: "Grâce asks what you did yesterday. She uses \"tu\"." },
    turns: [
      ["p", "Salut ! Qu'est-ce que tu as fait hier ?", "Hi! What did you do yesterday?"],
      ["b", "Say that yesterday you worked all day.", "Hier, j'ai...", "Hier, j'ai travaillé toute la journée.", "Yesterday I worked all day.", ["hier j'ai travaillé toute la journée", "j'ai travaillé toute la journée", "hier j'ai travaillé"]],
      ["p", "Et le soir ?", "And in the evening?"],
      ["b", "Say you bought fish and ate rice.", "J'ai acheté...", "J'ai acheté du poisson. J'ai mangé du riz.", "I bought fish. I ate rice.", ["j'ai acheté du poisson j'ai mangé du riz", "j'ai acheté du poisson et j'ai mangé du riz", "j'ai mangé du riz"]],
      ["p", "Tu as vu Mariam ?", "Did you see Mariam?"],
      ["b", "Say yes, you saw Mariam at the market.", "Oui, j'ai vu...", "Oui, j'ai vu Mariam au marché.", "Yes, I saw Mariam at the market.", ["oui j'ai vu mariam au marché", "j'ai vu mariam au marché"]] ] },
  chal: { title: { fr: "Trois actions d'hier", en: "Three things from yesterday" }, sec: 60,
    list: [
      { fr: "Une phrase avec « hier »", en: "One sentence with \"hier\"" },
      { fr: "Trois verbes différents au passé composé", en: "Three different verbs in the passé composé" },
      { fr: "Une phrase négative au passé", en: "One negative sentence in the past" } ] },
  mission: { fr: "Raconte à quelqu'un une chose que tu as faite hier, en français.", en: "Tell someone one thing you did yesterday, in French." }
});

PARTS.push({
  n: 26, bloc: 5,
  title: { fr: "Raconter hier avec « être »", en: "Telling about yesterday with \"être\"" },
  goals: [
    { fr: "Dire où tu es allée et d'où tu es venue", en: "Say where you went and where you came from" },
    { fr: "Accorder le participe au féminin", en: "Make the participle feminine" },
    { fr: "Reconnaître l'imparfait à l'écoute", en: "Recognise the imparfait by ear" } ],
  recall: [
    { fr: "Quelques verbes de mouvement font leur passé composé avec « être » : aller, venir, rentrer, arriver.", en: "A few movement verbs form their passé composé with \"être\": aller, venir, rentrer, arriver." },
    { fr: "Avec « être », le participe s'accorde avec le sujet. Tu es une femme : je suis allée, je suis venue, je suis rentrée.", en: "With \"être\", the participle agrees with the subject. You are a woman: je suis allée, je suis venue, je suis rentrée." },
    { fr: "L'imparfait (je mangeais, il dormait) décrit une habitude ou une situation du passé. Tu l'écoutes pour le reconnaître, tu ne l'utilises pas encore.", en: "The imparfait (je mangeais, il dormait) describes a past habit or situation. You listen to recognise it, you don't use it yet." } ],
  nuance: {
    fr: "« Je suis allée » se construit avec « être » et s'accorde au féminin : rien de tel en anglais, où « I went » ne change pas. Quant à l'imparfait, il correspond souvent à « was ...ing » (il dormait = he was sleeping) ou à « used to » (avant, je mangeais du riz tous les jours = I used to eat rice every day).",
    en: "\"Je suis allée\" is built with \"être\" and takes a feminine ending: nothing like this in English, where \"I went\" never changes. As for the imparfait, it often matches \"was ...ing\" (il dormait = he was sleeping) or \"used to\" (avant, je mangeais du riz tous les jours = I used to eat rice every day).",
    ex: [["I went to the market.", "Je suis allée au marché."], ["He went to the market.", "Il est allé au marché."], ["He was sleeping. (listen only)", "Il dormait."]] },
  sounds: ["s-liaison"],
  verbs: ["aller", "venir", "rentrer", "arriver"],
  imparfait: [
    ["Hier, j'ai mangé du riz.", "Avant, je mangeais du riz tous les jours.", "Yesterday I ate rice. / I used to eat rice every day."],
    ["J'ai déjà mangé.", "Il était fatigué.", "I have already eaten. / He was tired."],
    ["Il a dormi toute la nuit.", "Il dormait quand tu as appelé.", "He slept all night. / He was sleeping when you called."] ],
  phrases: [
    ["Je suis allée au marché.", "I went to the market.", "zhuh swee-za-lay oh mar-SHAY", "/ʒə sɥiz‿ale o maʁʃe/", "Tu es une femme : allée, avec un e muet."],
    ["Je suis venue en zemidjan.", "I came by zemidjan.", "zhuh swee vuh-new ahⁿ zay-mee-DJAHⁿ", "/ʒə sɥi vəny ɑ̃ zemidʒɑ̃/"],
    ["Je suis rentrée tard.", "I came home late.", "zhuh swee rahⁿ-tray TAR", "/ʒə sɥi ʁɑ̃tʁe taʁ/"],
    ["Je suis arrivée à huit heures.", "I arrived at eight o'clock.", "zhuh swee-za-ree-vay a wee-TUR", "/ʒə sɥiz‿aʁive a ɥit‿œʁ/"],
    ["Mariam est venue chez moi.", "Mariam came to my place.", "mar-yam eh vuh-new shay MWAH", "/maʁjam ɛ vəny ʃe mwa/"],
    ["Mes amis sont allés à Ouidah.", "My friends went to Ouidah.", "may-za-mee sohⁿ-ta-lay a wee-DAH", "/mez‿ami sɔ̃t‿ale a wida/"],
    ["Je ne suis pas allée au travail.", "I didn't go to work.", "zhuhn swee pa-za-lay oh tra-VYE", "/ʒən sɥi paz‿ale o tʁavaj/"],
    ["Tu es allée où ?", "Where did you go? (to a woman)", "tew eh-za-lay OO", "/ty ɛz‿ale u/"] ],
  build: {
    frames: [
      { fr: "Je suis + allée / venue / rentrée / arrivée + lieu ou heure", ex: ["Je suis rentrée à vingt heures.", "I came home at 8 p.m."], note: { fr: "Avec « être », le participe s'accorde : un e pour une femme.", en: "With \"être\", the participle agrees: an e for a woman." } },
      { fr: "Je ne suis pas + allée / venue", ex: ["Je ne suis pas venue hier.", "I didn't come yesterday."], note: { fr: "« ne » et « pas » autour de « suis ».", en: "\"ne\" and \"pas\" around \"suis\"." } } ],
    tasks: [
      { cue: "Say you went to the market.", tiles: ["Je", "suis", "ai", "allée", "allé", "au marché"], ans: ["Je suis allée au marché."], hint: { fr: "Aller : avec « être » et « allée » au féminin.", en: "Aller: with \"être\", and \"allée\" in the feminine." } },
      { cue: "Say you came home late.", tiles: ["Je", "suis", "rentrée", "rentré", "tard"], ans: ["Je suis rentrée tard."], hint: { fr: "Rentrer : avec « être », accord au féminin.", en: "Rentrer: with \"être\", feminine agreement." } },
      { cue: "Say you didn't go to work.", tiles: ["Je", "ne", "suis", "pas", "allée", "au travail"], ans: ["Je ne suis pas allée au travail."], hint: { fr: "« ne » et « pas » autour de « suis ».", en: "\"ne\" and \"pas\" around \"suis\"." } },
      { cue: "Now say where you went yesterday.", free: ["je suis allée *", "hier je suis allée *", "je suis venue *", "je suis rentrée *"], model: "Hier, je suis allée au marché. Je suis rentrée tard." } ] },
  ex: [
    { en: "I went to the market.", pre: "Je ", ans: "suis allée", post: " au marché.", h: [{ fr: "Aller fait son passé composé avec « être ».", en: "Aller forms its passé composé with \"être\"." }, { fr: "suis + participe au féminin.", en: "suis + feminine participle." }] },
    { en: "I came home late.", pre: "Je suis ", ans: "rentrée", post: " tard.", h: [{ fr: "Participe de « rentrer », accordé.", en: "Participle of \"rentrer\", with agreement." }, { fr: "rentr + é + e.", en: "rentr + é + e." }] },
    { en: "Mariam came to my place.", pre: "Mariam ", ans: "est venue", post: " chez moi.", h: [{ fr: "Venir : « être » au présent + participe.", en: "Venir: \"être\" in the present + participle." }, { fr: "Mariam est une femme : venue.", en: "Mariam is a woman: venue." }] },
    { en: "I arrived at eight o'clock.", pre: "Je suis ", ans: "arrivée", post: " à huit heures.", h: [{ fr: "Participe de « arriver », accordé.", en: "Participle of \"arriver\", with agreement." }, { fr: "arriv + é + e.", en: "arriv + é + e." }] } ],
  rp: { who: { fr: "Mariam, ta voisine", en: "Mariam, your neighbour" },
    title: { fr: "Où es-tu allée ?", en: "Where did you go?" },
    setting: { fr: "Le soir, Mariam te demande ta journée. Vous vous tutoyez maintenant.", en: "In the evening, Mariam asks about your day. You now use \"tu\" with each other." },
    turns: [
      ["p", "Bonsoir ! Tu es allée où aujourd'hui ?", "Good evening! Where did you go today?"],
      ["b", "Say you went to the market.", "Je suis allée...", "Je suis allée au marché.", "I went to the market.", ["je suis allée au marché", "je suis allée *"]],
      ["p", "Tu es venue à pied ?", "Did you come on foot?"],
      ["b", "Say no, you came by zemidjan.", "Non, je suis venue...", "Non, je suis venue en zemidjan.", "No, I came by zemidjan.", ["non je suis venue en zemidjan", "je suis venue en zemidjan"]],
      ["p", "Tu es rentrée tard ?", "Did you come home late?"],
      ["b", "Say yes, you came home at eight o'clock.", "Oui, je suis rentrée...", "Oui, je suis rentrée à huit heures.", "Yes, I came home at eight o'clock.", ["oui je suis rentrée à huit heures", "je suis rentrée à huit heures", "oui je suis rentrée tard"]] ] },
  chal: { title: { fr: "Raconter ta journée d'hier", en: "Tell about your day yesterday" }, sec: 60, analysis: true,
    list: [
      { fr: "Le marqueur « hier »", en: "The marker \"hier\"" },
      { fr: "Un verbe avec « être » (je suis allée, venue, rentrée)", en: "A verb with \"être\" (je suis allée, venue, rentrée)" },
      { fr: "Un verbe avec « avoir » (j'ai mangé, pris)", en: "A verb with \"avoir\" (j'ai mangé, pris)" },
      { fr: "Une phrase négative", en: "One negative sentence" } ] },
  mission: { fr: "Raconte à une amie où tu es allée hier, en français.", en: "Tell a friend where you went yesterday, in French." }
});

PARTS.push({
  n: 27, bloc: 5,
  title: { fr: "Au restaurant", en: "At the restaurant" },
  goals: [
    { fr: "Demander ce qu'il y a à manger", en: "Ask what there is to eat" },
    { fr: "Commander un plat et une boisson", en: "Order a dish and a drink" },
    { fr: "Demander l'addition", en: "Ask for the bill" } ],
  recall: [
    { fr: "Manger : je mange, nous mangeons (avec un e pour garder le son « j »), vous mangez.", en: "Manger: je mange, nous mangeons (with an e to keep the soft \"j\" sound), vous mangez." },
    { fr: "Boire : je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent.", en: "Boire: je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent." },
    { fr: "Pour commander : « Je voudrais » + plat. Pour la boisson : « Comme boisson, je voudrais... ».", en: "To order: \"Je voudrais\" + dish. For the drink: \"Comme boisson, je voudrais...\"." } ],
  nuance: {
    fr: "Faux ami : « l'addition » veut dire « the bill », pas « addition ». « Bon appétit ! » se dit avant de manger et n'a pas d'équivalent courant en anglais. « Comme boisson » veut dire « as a drink » : c'est la question du serveur pour la boisson.",
    en: "False friend: \"l'addition\" means \"the bill\", not \"addition\". \"Bon appétit !\" is said before eating and has no common English equivalent. \"Comme boisson\" means \"as a drink\": it's the waiter's question about drinks.",
    ex: [["The bill, please.", "L'addition, s'il vous plaît."], ["Enjoy your meal!", "Bon appétit !"], ["To drink, I'd like water.", "Comme boisson, je voudrais de l'eau."]] },
  sounds: ["s-nasales"],
  verbs: ["manger", "boire"],
  phrases: [
    ["Qu'est-ce que vous avez à manger ?", "What do you have to eat?", "kes-kuh voo-za-vay a mahⁿ-ZHAY", "/kɛskə vuz‿ave a mɑ̃ʒe/"],
    ["Je voudrais du poisson grillé, s'il vous plaît.", "I would like grilled fish, please.", "zhuh voo-dreh dew pwa-sohⁿ gree-YAY seel voo PLEH", "/ʒə vudʁɛ dy pwasɔ̃ ɡʁije sil vu plɛ/"],
    ["Comme boisson, je voudrais de l'eau.", "To drink, I'd like water.", "kawm bwa-SOHⁿ zhuh voo-dreh duh LOH", "/kɔm bwasɔ̃ ʒə vudʁɛ də lo/"],
    ["C'est trop épicé ?", "Is it too spicy?", "seh troh-pay-pee-SAY", "/sɛ tʁo epise/"],
    ["Je mange ici.", "I'm eating here.", "zhuh mahⁿzh ee-SEE", "/ʒə mɑ̃ʒ isi/"],
    ["À emporter, s'il vous plaît.", "To take away, please.", "a ahⁿ-por-TAY seel voo PLEH", "/a ɑ̃pɔʁte sil vu plɛ/"],
    ["Nous mangeons ensemble ?", "Shall we eat together?", "noo mahⁿ-zhohⁿ ahⁿ-SAHⁿBL", "/nu mɑ̃ʒɔ̃ ɑ̃sɑ̃bl/"],
    ["Vous buvez quoi ?", "What are you drinking?", "voo bew-vay KWAH", "/vu byve kwa/"],
    ["C'est très bon !", "It's very good!", "seh treh BOHⁿ", "/sɛ tʁɛ bɔ̃/"],
    ["L'addition, s'il vous plaît.", "The bill, please.", "la-dee-SYOHⁿ seel voo PLEH", "/ladisjɔ̃ sil vu plɛ/"],
    ["Bon appétit !", "Enjoy your meal!", "bo-na-pay-TEE", "/bɔn‿apeti/", "Liaison : bon‿appétit, le n se prononce."] ],
  build: {
    frames: [
      { fr: "Je voudrais + du / de la / des + plat + s'il vous plaît", ex: ["Je voudrais du riz avec du poulet.", "I'd like rice with chicken."], note: { fr: "« avec » pour l'accompagnement.", en: "\"avec\" for the side dish." } },
      { fr: "Comme boisson, je voudrais + boisson", ex: ["Comme boisson, je voudrais un jus.", "To drink, I'd like a juice."], note: { fr: "La réponse type au serveur.", en: "The standard answer to the waiter." } },
      { fr: "L'addition, s'il vous plaît.", ex: ["L'addition, s'il vous plaît.", "The bill, please."], note: { fr: "À la fin du repas.", en: "At the end of the meal." } } ],
    tasks: [
      { cue: "Order grilled fish.", tiles: ["Je", "voudrais", "du", "de la", "poisson grillé", "s'il vous plaît"], ans: ["Je voudrais du poisson grillé, s'il vous plaît."], hint: { fr: "Poisson est masculin : « du ».", en: "Poisson is masculine: \"du\"." } },
      { cue: "Ask for the bill.", tiles: ["L'addition", "Le billet", "s'il vous plaît"], ans: ["L'addition, s'il vous plaît."], hint: { fr: "The bill = l'addition.", en: "The bill = l'addition." } },
      { cue: "Ask what they have to eat.", tiles: ["Qu'est-ce que", "vous", "avez", "à manger", "mangez", "?"], ans: ["Qu'est-ce que vous avez à manger ?"], hint: { fr: "« avoir à manger » = to have to eat.", en: "\"avoir à manger\" = to have to eat." } },
      { cue: "Now order a dish and a drink of your choice.", free: ["je voudrais *", "comme boisson *"], model: "Je voudrais du riz avec du poulet. Comme boisson, je voudrais un jus." } ] },
  ex: [
    { en: "I'm eating fish.", pre: "Je ", ans: "mange", post: " du poisson.", verb: "manger", h: [{ fr: "« manger » avec « je ».", en: "\"manger\" with \"je\"." }, { fr: "Radical « mang- », terminaison « -e ».", en: "Stem \"mang-\", ending \"-e\"." }] },
    { en: "We are eating together.", pre: "Nous ", ans: "mangeons", post: " ensemble.", verb: "manger", h: [{ fr: "« manger » avec « nous ».", en: "\"manger\" with \"nous\"." }, { fr: "On garde un e devant « -ons ».", en: "Keep an e before \"-ons\"." }] },
    { en: "They are drinking juice.", pre: "Ils ", ans: "boivent", post: " du jus.", verb: "boire", h: [{ fr: "« boire » avec « ils » : forme irrégulière.", en: "\"boire\" with \"ils\": irregular form." }, { fr: "boiv + ent.", en: "boiv + ent." }] },
    { en: "What are you drinking? (polite)", pre: "Vous ", ans: "buvez", post: " quoi ?", verb: "boire", h: [{ fr: "« boire » avec « vous » : le radical change.", en: "\"boire\" with \"vous\": the stem changes." }, { fr: "buv + ez.", en: "buv + ez." }] } ],
  rp: { who: { fr: "Le serveur", en: "The waiter" },
    title: { fr: "Au restaurant", en: "At the restaurant" },
    setting: { fr: "Le soir, tu dînes dans un restaurant du quartier.", en: "In the evening, you have dinner at a local restaurant." },
    turns: [
      ["p", "Bonsoir ! Qu'est-ce que vous voulez manger ?", "Good evening! What would you like to eat?"],
      ["b", "Order grilled fish, please.", "Je voudrais...", "Je voudrais du poisson grillé, s'il vous plaît.", "I would like grilled fish, please.", ["je voudrais du poisson grillé s'il vous plaît", "bonsoir je voudrais du poisson grillé s'il vous plaît", "je voudrais du poisson grillé"]],
      ["p", "Et comme boisson ?", "And to drink?"],
      ["b", "Say you'd like water, please.", "Je voudrais de...", "Je voudrais de l'eau, s'il vous plaît.", "I would like some water, please.", ["je voudrais de l'eau s'il vous plaît", "comme boisson je voudrais de l'eau", "de l'eau s'il vous plaît"]],
      ["p", "Très bien. Avec du piment ?", "Very good. With chili?"],
      ["b", "Ask if it is too spicy.", "C'est trop...", "C'est trop épicé ?", "Is it too spicy?", ["c'est trop épicé"]],
      ["p", "Non, un peu seulement. Bon appétit !", "No, only a little. Enjoy your meal!"],
      ["b", "Thank him. Later, ask for the bill.", "Merci ! L'addition...", "Merci ! L'addition, s'il vous plaît.", "Thank you! The bill, please.", ["merci l'addition s'il vous plaît", "l'addition s'il vous plaît"]] ] },
  chal: { title: { fr: "Commander un repas complet", en: "Order a full meal" }, sec: 60,
    list: [
      { fr: "Demander ce qu'il y a à manger", en: "Ask what there is to eat" }, { fr: "Commander un plat", en: "Order a dish" },
      { fr: "Commander une boisson", en: "Order a drink" }, { fr: "Poser une question sur le plat", en: "Ask a question about the dish" },
      { fr: "Demander l'addition", en: "Ask for the bill" } ] },
  mission: { fr: "Au restaurant ou au maquis, commande et demande l'addition en français.", en: "At a restaurant or maquis, order and ask for the bill in French." }
});

PARTS.push({
  n: 28, bloc: 5,
  title: { fr: "Parler de demain", en: "Talking about tomorrow" },
  goals: [
    { fr: "Dire ce que tu vas faire avec « je vais + verbe »", en: "Say what you are going to do with \"je vais + verb\"" },
    { fr: "Utiliser le futur simple pour une promesse ou un projet", en: "Use the future tense for a promise or a plan" },
    { fr: "Demander à quelqu'un ses projets", en: "Ask someone about their plans" } ],
  recall: [
    { fr: "Le futur proche = aller au présent + infinitif : je vais travailler, tu vas manger. C'est la forme la plus courante à l'oral.", en: "The near future = aller in the present + infinitive: je vais travailler, tu vas manger. It's the most common form in speech." },
    { fr: "Le futur simple = infinitif + ai, as, a, ons, ez, ont : je mangerai, nous parlerons. Les verbes en -re perdent le e : je prendrai.", en: "The future tense = infinitive + ai, as, a, ons, ez, ont: je mangerai, nous parlerons. -re verbs drop the e: je prendrai." },
    { fr: "Dix verbes ont un radical irrégulier au futur : serai, aurai, ferai, irai, viendrai, voudrai, pourrai, devrai, saurai, verrai.", en: "Ten verbs have an irregular future stem: serai, aurai, ferai, irai, viendrai, voudrai, pourrai, devrai, saurai, verrai." } ],
  nuance: {
    fr: "« Je vais manger » se construit exactement comme « I'm going to eat ». « Je mangerai » correspond à « I will eat », mais le français n'a pas de mot à part pour « will » : c'est la terminaison (-ai) qui porte le futur.",
    en: "\"Je vais manger\" is built exactly like \"I'm going to eat\". \"Je mangerai\" matches \"I will eat\", but French has no separate word for \"will\": the ending (-ai) carries the future.",
    ex: [["I'm going to work tomorrow.", "Demain, je vais travailler."], ["I will eat here.", "Je mangerai ici."], ["We will go to the market.", "Nous irons au marché."]] },
  sounds: ["s-r-futur"],
  verbs: ["aller", "manger", "venir", "dormir", "parler"],
  phrases: [
    ["Demain, je vais travailler.", "Tomorrow I'm going to work.", "duh-maⁿ zhuh veh tra-va-YAY", "/dəmɛ̃ ʒə vɛ tʁavaje/"],
    ["Ce soir, je vais dormir tôt.", "Tonight I'm going to sleep early.", "suh swahr zhuh veh dor-meer TOH", "/sə swaʁ ʒə vɛ dɔʁmiʁ to/"],
    ["Tu vas faire quoi demain ?", "What are you going to do tomorrow?", "tew va fehr kwa duh-MAⁿ", "/ty va fɛʁ kwa dəmɛ̃/"],
    ["Je ne vais pas sortir.", "I'm not going to go out.", "zhuhn veh pah sor-TEER", "/ʒən vɛ pa sɔʁtiʁ/"],
    ["Demain, je mangerai ici.", "Tomorrow I will eat here.", "duh-maⁿ zhuh mahⁿzh-ray ee-SEE", "/dəmɛ̃ ʒə mɑ̃ʒʁe isi/"],
    ["Je viendrai avec ma voisine.", "I will come with my neighbour.", "zhuh vyaⁿ-dray a-vek ma vwa-ZEEN", "/ʒə vjɛ̃dʁe avɛk ma vwazin/"],
    ["Nous irons au marché samedi.", "We will go to the market on Saturday.", "noo-zee-rohⁿ oh mar-shay sam-DEE", "/nuz‿iʁɔ̃ o maʁʃe samdi/"],
    ["Je dormirai bien.", "I will sleep well.", "zhuh dor-mee-ray BYAⁿ", "/ʒə dɔʁmiʁe bjɛ̃/"],
    ["Bientôt, je parlerai bien français.", "Soon I will speak French well.", "byaⁿ-toh zhuh parl-ray byaⁿ frahⁿ-SEH", "/bjɛ̃to ʒə paʁləʁe bjɛ̃ fʁɑ̃sɛ/"] ],
  build: {
    frames: [
      { fr: "Demain + je vais + verbe à l'infinitif", ex: ["Demain, je vais aller au marché.", "Tomorrow I'm going to go to the market."], note: { fr: "La forme la plus simple pour parler de demain.", en: "The simplest form to talk about tomorrow." } },
      { fr: "Demain / Bientôt + je + verbe au futur simple", ex: ["Demain, je viendrai.", "Tomorrow I will come."], note: { fr: "Pour une promesse ou un projet.", en: "For a promise or a plan." } } ],
    tasks: [
      { cue: "Say that tomorrow you are going to work.", tiles: ["Demain", "je", "vais", "travailler", "travaille"], ans: ["Demain, je vais travailler."], hint: { fr: "Je vais + infinitif.", en: "Je vais + infinitive." } },
      { cue: "Say that soon you will speak French well.", tiles: ["Bientôt", "je", "parlerai", "parle", "bien", "français"], ans: ["Bientôt, je parlerai bien français."], hint: { fr: "Futur simple : parler + ai.", en: "Future tense: parler + ai." } },
      { cue: "Ask a friend what she is going to do tomorrow.", tiles: ["Tu", "vas", "faire", "fais", "quoi", "demain", "?"], ans: ["Tu vas faire quoi demain ?"], hint: { fr: "Tu vas + infinitif.", en: "Tu vas + infinitive." } },
      { cue: "Now say what you are going to do tomorrow.", free: ["demain je vais *", "demain je *", "je vais *"], model: "Demain, je vais travailler. Le soir, je vais dormir tôt." } ] },
  ex: [
    { en: "Tomorrow I'm going to work.", pre: "Demain, je ", ans: "vais", post: " travailler.", verb: "aller", h: [{ fr: "Futur proche : aller au présent + infinitif.", en: "Near future: aller in the present + infinitive." }, { fr: "« aller » avec « je ».", en: "\"aller\" with \"je\"." }] },
    { en: "Tomorrow I will eat here.", pre: "Demain, je ", ans: "mangerai", post: " ici.", verb: "manger", t: "FU", h: [{ fr: "« demain » + futur simple.", en: "\"demain\" + future tense." }, { fr: "Radical « manger- », terminaison « -ai ».", en: "Stem \"manger-\", ending \"-ai\"." }] },
    { en: "I will come with my neighbour.", pre: "Je ", ans: "viendrai", post: " avec ma voisine.", verb: "venir", t: "FU", h: [{ fr: "Futur simple de « venir » : radical irrégulier.", en: "Future of \"venir\": irregular stem." }, { fr: "Radical « viendr- ».", en: "Stem \"viendr-\"." }] },
    { en: "We will go to the market on Saturday.", pre: "Nous ", ans: "irons", post: " au marché samedi.", verb: "aller", t: "FU", h: [{ fr: "Futur simple de « aller » : radical irrégulier.", en: "Future of \"aller\": irregular stem." }, { fr: "Radical « ir- », terminaison « -ons ».", en: "Stem \"ir-\", ending \"-ons\"." }] } ],
  rp: { who: { fr: "Le serveur, puis Grâce", en: "The waiter, then Grâce" },
    title: { fr: "Et demain ?", en: "And tomorrow?" },
    setting: { fr: "Au restaurant, le serveur te parle de demain. Puis Grâce te demande tes projets.", en: "At the restaurant, the waiter talks about tomorrow. Then Grâce asks about your plans." },
    turns: [
      ["p", "Demain, vous mangerez ici ?", "Will you eat here tomorrow?"],
      ["b", "Say yes, tomorrow you will eat here (or no, you won't).", "Oui, demain je...", "Oui, demain, je mangerai ici.", "Yes, tomorrow I will eat here.", ["oui demain je mangerai ici", "non demain je ne mangerai pas ici", "demain je mangerai ici"]],
      ["p", "Très bien. Ce soir, vous dormirez bien !", "Very good. Tonight you'll sleep well!"],
      ["b", "Say yes, you will sleep well, and thank him.", "Oui, je dormirai...", "Oui, je dormirai bien. Merci !", "Yes, I will sleep well. Thank you!", ["oui je dormirai bien merci", "je dormirai bien merci", "oui je dormirai bien"]],
      ["p", "Salut ! Tu vas faire quoi demain ?", "Hi! What are you going to do tomorrow? (Grâce)"],
      ["b", "Say tomorrow you are going to work, and in the evening you are not going to go out.", "Demain, je vais travailler...", "Demain, je vais travailler. Le soir, je ne vais pas sortir.", "Tomorrow I'm going to work. In the evening I'm not going to go out.", ["demain je vais travailler le soir je ne vais pas sortir", "demain je vais travailler"]],
      ["p", "Et samedi ?", "And on Saturday?"],
      ["b", "Say you will go to the market with your neighbour.", "J'irai au marché...", "J'irai au marché avec ma voisine.", "I will go to the market with my neighbour.", ["j'irai au marché avec ma voisine", "je vais aller au marché avec ma voisine", "j'irai au marché"]] ] },
  chal: { title: { fr: "Ta journée de demain", en: "Your day tomorrow" }, sec: 60, analysis: true,
    list: [
      { fr: "Le marqueur « demain »", en: "The marker \"demain\"" },
      { fr: "Deux phrases avec « je vais + verbe »", en: "Two sentences with \"je vais + verb\"" },
      { fr: "Une phrase au futur simple", en: "One sentence in the future tense" },
      { fr: "Une phrase négative", en: "One negative sentence" } ] },
  mission: { fr: "Dis à quelqu'un ce que tu vas faire ce week-end, en français.", en: "Tell someone what you are going to do this weekend, in French." }
});

PARTS.push({
  n: 29, bloc: 5,
  title: { fr: "Le travail, le téléphone et les imprévus", en: "Work, phone calls and the unexpected" },
  goals: [
    { fr: "Appeler pour fixer un rendez-vous", en: "Call to set up a meeting" },
    { fr: "Prévenir d'un retard ou d'un imprévu", en: "Warn about a delay or a problem" },
    { fr: "Utiliser les modaux : je peux, je dois, tu devrais, vous pourriez", en: "Use modals: je peux, je dois, tu devrais, vous pourriez" } ],
  recall: [
    { fr: "Appeler : j'appelle, vous appelez. « Je vous appelle pour... » donne la raison de l'appel.", en: "Appeler: j'appelle, vous appelez. \"Je vous appelle pour...\" gives the reason for the call." },
    { fr: "Pouvoir et devoir + infinitif : je peux venir, je dois partir.", en: "Pouvoir and devoir + infinitive: je peux venir, je dois partir." },
    { fr: "« Tu devrais », « vous pourriez », « je voudrais » sont des formes polies du conditionnel, à retenir comme expressions.", en: "\"Tu devrais\", \"vous pourriez\", \"je voudrais\" are polite conditional forms, to learn as set expressions." } ],
  nuance: {
    fr: "Faux amis du travail : « actuellement » veut dire « currently » (pas « actually ») ; « éventuellement » veut dire « possibly » (pas « eventually »). « Allô » ne s'emploie qu'au téléphone. Et les modaux anglais passent souvent par un conditionnel : « you should » = « tu devrais », « you could » = « vous pourriez », « I would like » = « je voudrais ».",
    en: "Work false friends: \"actuellement\" means \"currently\" (not \"actually\"), and \"éventuellement\" means \"possibly\" (not \"eventually\"). \"Allô\" is only used on the phone. And English modals often become a conditional: \"you should\" = \"tu devrais\", \"you could\" = \"vous pourriez\", \"I would like\" = \"je voudrais\".",
    ex: [["Currently, I work with two brands.", "Actuellement, je travaille avec deux marques."], ["You should drink water.", "Tu devrais boire de l'eau."], ["Could you repeat, please?", "Vous pourriez répéter, s'il vous plaît ?"]] },
  sounds: ["s-r"],
  verbs: ["appeler", "pouvoir", "devoir", "être"],
  modals: true,
  phrases: [
    ["Allô, bonjour. C'est Bushroh.", "Hello (on the phone). It's Bushroh.", "a-loh bohⁿ-ZHOOR seh boo-SHROH", "/alo bɔ̃ʒuʁ sɛ buʃʁo/"],
    ["Je vous appelle pour un rendez-vous.", "I'm calling you about an appointment.", "zhuh voo-za-pell poor aⁿ rahⁿ-day-VOO", "/ʒə vuz‿apɛl puʁ ɛ̃ ʁɑ̃devu/"],
    ["Vous êtes disponible jeudi ?", "Are you available on Thursday?", "voo-zet dees-po-neebl zhur-DEE", "/vuz‿ɛt dispɔnibl ʒødi/"],
    ["Je peux venir jeudi à dix heures.", "I can come on Thursday at ten.", "zhuh pur vuh-neer zhur-dee a dee-ZUR", "/ʒə pø vəniʁ ʒødi a diz‿œʁ/"],
    ["Je vous rappelle plus tard.", "I'll call you back later.", "zhuh voo ra-pell plew TAR", "/ʒə vu ʁapɛl ply taʁ/"],
    ["Je suis en retard, désolée.", "I'm late, sorry.", "zhuh swee-zahⁿ ruh-TAR day-zo-LAY", "/ʒə sɥiz‿ɑ̃ ʁətaʁ dezɔle/"],
    ["Il y a une coupure de courant.", "There's a power cut.", "eel-ya ewn koo-pewr duh koo-RAHⁿ", "/il‿ja yn kupyʁ də kuʁɑ̃/"],
    ["Vous pourriez répéter, s'il vous plaît ?", "Could you repeat, please?", "voo poo-ryay ray-pay-TAY seel voo PLEH", "/vu puʁje ʁepete sil vu plɛ/"],
    ["Tu devrais boire de l'eau.", "You should drink water.", "tew duh-vreh bwahr duh LOH", "/ty dəvʁɛ bwaʁ də lo/"],
    ["Je dois partir, à bientôt !", "I have to go, see you soon!", "zhuh dwah par-TEER a byaⁿ-TOH", "/ʒə dwa paʁtiʁ a bjɛ̃to/"],
    ["Actuellement, je travaille avec deux marques.", "Currently, I work with two brands.", "ak-tew-el-MAHⁿ zhuh tra-vye a-vek dur MARK", "/aktɥɛlmɑ̃ ʒə tʁavaj avɛk dø maʁk/"] ],
  build: {
    frames: [
      { fr: "Je vous appelle pour + raison", ex: ["Je vous appelle pour le projet.", "I'm calling you about the project."], note: { fr: "« pour » + la raison de l'appel.", en: "\"pour\" + the reason for the call." } },
      { fr: "Je peux / Je dois + infinitif", ex: ["Je dois partir.", "I have to go."], note: { fr: "pouvoir = can, devoir = must / have to.", en: "pouvoir = can, devoir = must / have to." } },
      { fr: "Tu devrais / Vous pourriez + infinitif", ex: ["Vous pourriez m'envoyer le document ?", "Could you send me the document?"], note: { fr: "Conseil (devrais) ou demande polie (pourriez).", en: "Advice (devrais) or polite request (pourriez)." } } ],
    tasks: [
      { cue: "Say you're calling about an appointment.", tiles: ["Je", "vous", "appelle", "appelez", "pour", "un rendez-vous"], ans: ["Je vous appelle pour un rendez-vous."], hint: { fr: "Avec « je » : appelle (deux l).", en: "With \"je\": appelle (two l's)." } },
      { cue: "Say you'll call back later.", tiles: ["Je", "vous", "rappelle", "plus tard", "plus tôt"], ans: ["Je vous rappelle plus tard."], hint: { fr: "Later = plus tard.", en: "Later = plus tard." } },
      { cue: "Ask politely if he could repeat.", tiles: ["Vous", "pourriez", "pouvez", "répéter", "s'il vous plaît", "?"], ans: ["Vous pourriez répéter, s'il vous plaît ?", "Vous pouvez répéter, s'il vous plaît ?"], hint: { fr: "Could = pourriez (plus poli), can = pouvez.", en: "Could = pourriez (more polite), can = pouvez." } },
      { cue: "Now call someone and give the reason for your call.", free: ["allô *", "je vous appelle pour *"], model: "Allô, bonjour. C'est Bushroh. Je vous appelle pour un rendez-vous." } ] },
  ex: [
    { en: "I'm calling you about an appointment.", pre: "Je vous ", ans: "appelle", post: " pour un rendez-vous.", h: [{ fr: "« appeler » avec « je ».", en: "\"appeler\" with \"je\"." }, { fr: "Le l se double : appel + le.", en: "The l doubles: appel + le." }] },
    { en: "I can come tomorrow.", pre: "Je ", ans: "peux", post: " venir demain.", verb: "pouvoir", h: [{ fr: "« pouvoir » avec « je ».", en: "\"pouvoir\" with \"je\"." }, { fr: "Forme courte qui finit par x.", en: "Short form ending in x." }] },
    { en: "I have to go.", pre: "Je ", ans: "dois", post: " partir.", verb: "devoir", h: [{ fr: "« devoir » avec « je ».", en: "\"devoir\" with \"je\"." }, { fr: "d + ois.", en: "d + ois." }] },
    { en: "Are you available on Thursday?", pre: "Vous ", ans: "êtes", post: " disponible jeudi ?", verb: "être", h: [{ fr: "« être » avec « vous ».", en: "\"être\" with \"vous\"." }, { fr: "Elle commence par « ê ».", en: "It starts with \"ê\"." }] },
    { en: "You should drink water.", pre: "Tu ", ans: "devrais", post: " boire de l'eau.", h: [{ fr: "Un conseil : conditionnel de « devoir ».", en: "Advice: conditional of \"devoir\"." }, { fr: "devr + ais.", en: "devr + ais." }] } ],
  rp: { who: { fr: "Monsieur Hounkpatin, un client", en: "Mr Hounkpatin, a client" },
    title: { fr: "Fixer un rendez-vous", en: "Setting up a meeting" },
    setting: { fr: "Tu appelles un client pour fixer un rendez-vous de travail.", en: "You call a client to set up a work meeting." },
    turns: [
      ["p", "Allô ?", "Hello?"],
      ["b", "Say hello on the phone and say it's Bushroh.", "Allô, bonjour. C'est...", "Allô, bonjour. C'est Bushroh.", "Hello. It's Bushroh.", ["allô bonjour c'est bushroh", "bonjour c'est bushroh"]],
      ["p", "Bonjour, Bushroh ! Comment allez-vous ?", "Hello, Bushroh! How are you?"],
      ["b", "Say fine, thank you, and say why you are calling.", "Bien, merci. Je vous appelle...", "Bien, merci. Je vous appelle pour un rendez-vous.", "Fine, thank you. I'm calling about an appointment.", ["bien merci je vous appelle pour un rendez vous", "je vous appelle pour un rendez vous"]],
      ["p", "Très bien. Vous êtes disponible jeudi à dix heures ?", "Very good. Are you available on Thursday at ten?"],
      ["b", "Say yes, you can come on Thursday at ten.", "Oui, je peux venir...", "Oui, je peux venir jeudi à dix heures.", "Yes, I can come on Thursday at ten.", ["oui je peux venir jeudi à dix heures", "je peux venir jeudi à dix heures", "oui je suis disponible"]],
      ["p", "Parfait. Et s'il y a une coupure de courant, vous m'appelez ?", "Perfect. And if there's a power cut, will you call me?"],
      ["b", "Say yes, of course, and say goodbye: see you Thursday.", "Oui, bien sûr. À jeudi...", "Oui, bien sûr. À jeudi, au revoir !", "Yes, of course. See you Thursday, goodbye!", ["oui bien sûr à jeudi au revoir", "à jeudi au revoir", "oui bien sûr"]] ] },
  chal: { title: { fr: "Un appel complet", en: "A full phone call" }, sec: 60,
    list: [
      { fr: "Commencer par « Allô »", en: "Start with \"Allô\"" }, { fr: "Te présenter", en: "Say who you are" },
      { fr: "Donner la raison de l'appel", en: "Give the reason for the call" }, { fr: "Proposer un jour et une heure", en: "Suggest a day and a time" },
      { fr: "Utiliser un modal (je peux, je dois, vous pourriez)", en: "Use a modal (je peux, je dois, vous pourriez)" } ] },
  mission: { fr: "Passe un appel court en français : un rendez-vous, une commande ou une question.", en: "Make a short phone call in French: an appointment, an order or a question." }
});

PARTS.push({
  n: 30, bloc: 5, bilan: true, final: true,
  title: { fr: "Défi final", en: "Final challenge" },
  goals: [
    { fr: "Tenir une conversation libre de deux à trois minutes", en: "Hold a free conversation for two to three minutes" },
    { fr: "Raconter hier, aujourd'hui et demain", en: "Tell about yesterday, today and tomorrow" },
    { fr: "Tutoyer une amie et vouvoyer une aînée sans te tromper", en: "Use \"tu\" with a friend and \"vous\" with an elder without mistakes" } ],
  recall: [
    { fr: "Les trois temps : hier, j'ai mangé (passé composé) ; aujourd'hui, je mange (présent) ; demain, je vais manger ou je mangerai (futur).", en: "The three tenses: hier, j'ai mangé (passé composé); aujourd'hui, je mange (present); demain, je vais manger or je mangerai (future)." },
    { fr: "Tu ou vous : « tu » pour Mariam et Grâce, « vous » pour la mère de Mariam, un client ou une personne inconnue.", en: "Tu or vous: \"tu\" for Mariam and Grâce, \"vous\" for Mariam's mother, a client or a stranger." },
    { fr: "Quand tu bloques, utilise tes phrases de secours : « Vous pouvez répéter ? », « Comment ça se dit en français ? ».", en: "When you get stuck, use your rescue phrases: \"Vous pouvez répéter ?\", \"Comment ça se dit en français ?\"." } ],
  quiz: [
    { q: { fr: "À la mère de Mariam : « How are you? »", en: "To Mariam's mother: \"How are you?\"" }, opts: ["Tu vas bien ?", "Vous allez bien, madame ?"], a: 1, why: { fr: "Une aînée : « vous ».", en: "An elder: \"vous\"." } },
    { q: { fr: "« Yesterday I went to the market » (une femme) :", en: "\"Yesterday I went to the market\" (a woman):" }, opts: ["Hier, j'ai allé au marché.", "Hier, je suis allée au marché.", "Hier, je suis allé au marché."], a: 1, why: { fr: "Aller : avec « être », accord au féminin.", en: "Aller: with \"être\", feminine agreement." } },
    { q: { fr: "« I'm going to work tomorrow » :", en: "\"I'm going to work tomorrow\":" }, opts: ["Demain, je vais travailler.", "Demain, je travaille aller."], a: 0, why: { fr: "Aller au présent + infinitif.", en: "Aller in the present + infinitive." } },
    { q: { fr: "« L'addition » veut dire :", en: "\"L'addition\" means:" }, opts: ["the addition", "the bill"], a: 1, why: { fr: "Faux ami.", en: "False friend." } },
    { q: { fr: "« Actuellement » veut dire :", en: "\"Actuellement\" means:" }, opts: ["actually", "currently"], a: 1, why: { fr: "Faux ami : actually = en fait.", en: "False friend: actually = en fait." } },
    { q: { fr: "« I am 22 » :", en: "\"I am 22\":" }, opts: ["Je suis vingt-deux ans.", "J'ai vingt-deux ans."], a: 1, why: { fr: "L'âge se dit avec « avoir ».", en: "Age uses \"avoir\"." } } ],
  rp: { who: { fr: "Mariam, puis sa mère", en: "Mariam, then her mother" },
    title: { fr: "Une soirée chez Mariam", en: "An evening at Mariam's" },
    setting: { fr: "Tu passes la soirée chez Mariam (tu la tutoies). Sa mère arrive (tu la vouvoies).", en: "You spend the evening at Mariam's (you use \"tu\" with her). Her mother arrives (you use \"vous\" with her)." },
    turns: [
      ["p", "Salut, Bushroh ! Qu'est-ce que tu as fait hier ?", "Hi, Bushroh! What did you do yesterday?"],
      ["b", "Tell her what you did yesterday (passé composé).", "Hier, je suis allée... / Hier, j'ai...", "Hier, je suis allée au marché. J'ai acheté du poisson.", "Yesterday I went to the market. I bought fish.", ["hier je suis allée *", "hier j'ai *", "je suis allée *", "j'ai *"]],
      ["p", "Et aujourd'hui, qu'est-ce que tu fais ?", "And today, what are you doing?"],
      ["b", "Say what you are doing today (present).", "Aujourd'hui, je...", "Aujourd'hui, je travaille sur un projet.", "Today I'm working on a project.", ["aujourd'hui je *", "je travaille *", "je fais *"]],
      ["p", "Et demain ?", "And tomorrow?"],
      ["b", "Say what you are going to do tomorrow (future).", "Demain, je vais...", "Demain, je vais aller à Ouidah avec une amie.", "Tomorrow I'm going to go to Ouidah with a friend.", ["demain je vais *", "demain j'irai *", "demain je *"]],
      ["p", "Ah, voilà ma mère ! Maman, c'est Bushroh, notre voisine.", "Ah, here's my mother! Mum, this is Bushroh, our neighbour."],
      ["b", "Greet Mariam's mother politely (vous) and ask how she is.", "Bonsoir, madame. Vous allez...", "Bonsoir, madame. Vous allez bien ?", "Good evening, madam. Are you well?", ["bonsoir madame vous allez bien", "bonsoir madame comment allez vous", "bonsoir madame enchantée vous allez bien"]],
      ["p", "Très bien, merci. Vous parlez bien français ! Vous êtes d'où ?", "Very well, thank you. You speak French well! Where are you from?"],
      ["b", "Thank her, say you come from Nigeria and you have been learning French for a month.", "Merci, madame. Je viens du Nigeria...", "Merci, madame. Je viens du Nigeria. J'apprends le français depuis un mois.", "Thank you, madam. I come from Nigeria. I've been learning French for a month.", ["merci madame je viens du nigeria j'apprends le français depuis un mois", "je viens du nigeria j'apprends le français", "merci madame je viens du nigeria"]],
      ["p", "Bravo ! Vous restez manger avec nous ?", "Well done! Will you stay and eat with us?"],
      ["b", "Accept politely and thank her.", "Oui, je veux bien...", "Oui, je veux bien. Merci beaucoup, madame !", "Yes, I'd love to. Thank you very much, madam!", ["oui je veux bien merci beaucoup madame", "oui je veux bien merci", "avec plaisir merci beaucoup"]] ] },
  chal: { title: { fr: "Raconter une journée complète", en: "Tell about a whole day" }, sec: 120, analysis: true,
    list: [
      { fr: "Hier, au passé composé", en: "Yesterday, in the passé composé" },
      { fr: "Aujourd'hui, au présent", en: "Today, in the present" },
      { fr: "Demain, au futur", en: "Tomorrow, in the future" },
      { fr: "Au moins cinq verbes différents", en: "At least five different verbs" },
      { fr: "Une négation et une question", en: "One negative and one question" } ] },
  mission: { fr: "Tiens une vraie conversation de trois minutes en français avec une voisine ou une amie. Bravo pour ce mois !", en: "Have a real three-minute conversation in French with a neighbour or a friend. Well done on this month!" }
});
