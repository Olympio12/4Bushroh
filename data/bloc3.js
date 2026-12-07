/* ==========================================================================
   BLOC 3 - Se débrouiller au quotidien (parties 13 à 18)
   Formats : voir bloc1.js
   ========================================================================== */
window.PARTS = window.PARTS || [];

PARTS.push({
  n: 13, bloc: 3,
  title: { fr: "Dire ce qu'on aime", en: "Saying what you like" },
  goals: [
    { fr: "Dire ce que tu aimes et ce que tu n'aimes pas", en: "Say what you like and don't like" },
    { fr: "Demander à quelqu'un ses goûts", en: "Ask someone what they like" },
    { fr: "Utiliser « ne... pas »", en: "Use \"ne... pas\"" } ],
  recall: [
    { fr: "Aimer : j'aime, tu aimes, il aime, nous aimons, vous aimez, ils aiment.", en: "Aimer: j'aime, tu aimes, il aime, nous aimons, vous aimez, ils aiment." },
    { fr: "Pour dire non : « je n'aime pas ». Devant une voyelle, « ne » devient « n' ».", en: "To say no: \"je n'aime pas\". Before a vowel, \"ne\" becomes \"n'\"." },
    { fr: "Après « aimer », on peut mettre une chose (j'aime le riz) ou un verbe à l'infinitif (j'aime danser).", en: "After \"aimer\", you can put a thing (j'aime le riz) or a verb in the infinitive (j'aime danser)." } ],
  nuance: {
    fr: "« Aimer » veut dire à la fois « like » et « love ». Pour une chose, « j'aime » suffit ; « j'adore » est plus fort. Devant un goût général, le français garde l'article : « J'aime le riz », alors que l'anglais dit « I like rice » sans article.",
    en: "\"Aimer\" means both \"like\" and \"love\". For a thing, \"j'aime\" is enough; \"j'adore\" is stronger. For a general taste, French keeps the article: \"J'aime le riz\", whereas English says \"I like rice\" with no article.",
    ex: [["I like rice.", "J'aime le riz."], ["I love music.", "J'adore la musique."], ["I don't like waiting.", "Je n'aime pas attendre."]] },
  sounds: ["s-liaison", "s-e-muet"],
  verbs: ["aimer"],
  phrases: [
    ["J'aime la cuisine béninoise.", "I like Beninese food.", "zhem la kwee-zeen bay-nee-NWAHZ", "/ʒɛm la kɥizin beninwaz/"],
    ["J'aime beaucoup le piment.", "I really like chili.", "zhem boh-koo luh pee-MAHⁿ", "/ʒɛm boku lə pimɑ̃/"],
    ["J'aime bien les brochettes.", "I quite like skewers.", "zhem byaⁿ lay bro-SHET", "/ʒɛm bjɛ̃ le bʁɔʃɛt/"],
    ["J'adore la musique.", "I love music.", "zha-dor la mew-ZEEK", "/ʒadɔʁ la myzik/"],
    ["Je n'aime pas attendre.", "I don't like waiting.", "zhuh nem pa-za-TAHⁿDR", "/ʒə nɛm paz‿atɑ̃dʁ/"],
    ["Je n'aime pas la pluie.", "I don't like the rain.", "zhuh nem pah la PLWEE", "/ʒə nɛm pa la plɥi/"],
    ["Vous aimez le Bénin ?", "Do you like Benin?", "voo-zay-may luh bay-NAⁿ", "/vuz‿eme lə benɛ̃/"],
    ["Oui, j'aime le Bénin.", "Yes, I like Benin.", "wee zhem luh bay-NAⁿ", "/wi ʒɛm lə benɛ̃/"],
    ["Tu aimes le riz ?", "Do you like rice?", "tew em luh REE", "/ty ɛm lə ʁi/"] ],
  build: {
    frames: [
      { fr: "J'aime / Je n'aime pas / J'adore + le / la / les / l' + chose", ex: ["J'aime les mangues.", "I like mangoes."], note: { fr: "L'article reste, même à la forme négative.", en: "The article stays, even in the negative." } },
      { fr: "J'aime / Je n'aime pas + verbe à l'infinitif", ex: ["J'aime danser.", "I like dancing."], note: { fr: "L'anglais met « -ing », le français l'infinitif.", en: "English uses \"-ing\", French the infinitive." } } ],
    tasks: [
      { cue: "Say you like music.", tiles: ["J'aime", "la", "le", "musique"], ans: ["J'aime la musique."], hint: { fr: "Musique est féminin : « la ».", en: "Musique is feminine: \"la\"." } },
      { cue: "Say you don't like the rain.", tiles: ["Je", "n'aime", "aime", "pas", "la", "pluie"], ans: ["Je n'aime pas la pluie."], hint: { fr: "« n' » avant le verbe, « pas » après.", en: "\"n'\" before the verb, \"pas\" after." } },
      { cue: "Ask a man if he likes Benin (polite).", tiles: ["Vous", "Tu", "aimez", "aimes", "le", "Bénin", "?"], ans: ["Vous aimez le Bénin ?"], hint: { fr: "Poli : « vous aimez ».", en: "Polite: \"vous aimez\"." } },
      { cue: "Now say something you like and something you don't like.", free: ["j'aime *", "je n'aime pas *", "j'adore *"], model: "J'aime le piment. Je n'aime pas la pluie." } ] },
  ex: [
    { en: "I like chili.", pre: "J'", ans: "aime", post: " le piment.", verb: "aimer", h: [{ fr: "Le verbe « aimer » avec « je ».", en: "The verb \"aimer\" with \"je\"." }, { fr: "Radical « aim- », terminaison « -e ».", en: "Stem \"aim-\", ending \"-e\"." }] },
    { en: "I don't like waiting.", pre: "Je n'", ans: "aime", post: " pas attendre.", verb: "aimer", h: [{ fr: "La forme ne change pas à la négation.", en: "The form doesn't change in the negative." }, { fr: "Comme avec « j' ».", en: "Same as with \"j'\"." }] },
    { en: "Do you like Beninese food? (polite)", pre: "Vous ", ans: "aimez", post: " la cuisine béninoise ?", verb: "aimer", h: [{ fr: "« aimer » avec « vous ».", en: "\"aimer\" with \"vous\"." }, { fr: "Terminaison « -ez ».", en: "Ending \"-ez\"." }] },
    { en: "Do you like skewers? (to a friend)", pre: "Tu ", ans: "aimes", post: " les brochettes ?", verb: "aimer", h: [{ fr: "« aimer » avec « tu ».", en: "\"aimer\" with \"tu\"." }, { fr: "Terminaison « -es ».", en: "Ending \"-es\"." }] },
    { en: "I like rice (general taste).", pre: "J'aime ", ans: "le", post: " riz.", h: [{ fr: "Le français garde l'article devant un goût général.", en: "French keeps the article for a general taste." }, { fr: "Riz est masculin.", en: "Riz is masculine." }] } ],
  rp: { who: { fr: "Une collègue, au maquis", en: "A colleague, at the maquis" },
    title: { fr: "Au maquis avec une collègue", en: "At the maquis with a colleague" },
    setting: { fr: "Tu manges au maquis avec une collègue. Elle te tutoie.", en: "You are eating at a maquis (local restaurant) with a colleague. She uses \"tu\"." },
    turns: [
      ["p", "Tu aimes la cuisine béninoise ?", "Do you like Beninese food?"],
      ["b", "Say yes, you like it a lot.", "Oui, j'aime...", "Oui, j'aime beaucoup la cuisine béninoise.", "Yes, I really like Beninese food.", ["oui j'aime beaucoup la cuisine béninoise", "oui j'aime la cuisine béninoise", "j'aime beaucoup la cuisine béninoise"]],
      ["p", "Et le piment ?", "And chili?"],
      ["b", "Say you quite like chili.", "J'aime bien...", "J'aime bien le piment.", "I quite like chili.", ["j'aime bien le piment", "j'aime le piment", "j'adore le piment"]],
      ["p", "Tu aimes la pluie ?", "Do you like the rain?"],
      ["b", "Say no, you don't like the rain.", "Non, je n'aime...", "Non, je n'aime pas la pluie.", "No, I don't like the rain.", ["non je n'aime pas la pluie", "je n'aime pas la pluie"]],
      ["p", "Moi non plus ! Et qu'est-ce que tu n'aimes pas ?", "Me neither! And what don't you like?"],
      ["b", "Say you don't like waiting.", "Je n'aime pas...", "Je n'aime pas attendre.", "I don't like waiting.", ["je n'aime pas attendre", "je n'aime pas *"]] ] },
  chal: { title: { fr: "Trois goûts", en: "Three tastes" }, sec: 60,
    list: [
      { fr: "Une chose que tu aimes", en: "One thing you like" },
      { fr: "Deux choses que tu n'aimes pas", en: "Two things you don't like" },
      { fr: "Une question sur les goûts de l'autre", en: "One question about the other person's tastes" } ] },
  mission: { fr: "Dis à quelqu'un aujourd'hui une chose que tu aimes au Bénin.", en: "Tell someone today one thing you like in Benin." }
});

PARTS.push({
  n: 14, bloc: 3,
  title: { fr: "Demander poliment", en: "Asking politely" },
  goals: [
    { fr: "Commander avec « je voudrais »", en: "Order with \"je voudrais\"" },
    { fr: "Accepter ou refuser une offre", en: "Accept or refuse an offer" },
    { fr: "Dire « c'est tout »", en: "Say \"that's all\"" } ],
  recall: [
    { fr: "Vouloir : je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.", en: "Vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent." },
    { fr: "« Je voudrais » est la forme polie de « je veux ». Utilise-la pour commander ou demander.", en: "\"Je voudrais\" is the polite form of \"je veux\". Use it to order or ask for something." },
    { fr: "Après une négation, un, une et des deviennent « de » : je ne veux pas de sac.", en: "After a negative, un, une and des become \"de\": je ne veux pas de sac." } ],
  nuance: {
    fr: "« Je veux » sonne brusque quand on demande quelque chose à quelqu'un. On dit « je voudrais », l'équivalent de « I would like ». Attention aussi à « je veux bien » : ce n'est pas « I want well », c'est un « oui » poli, comme « yes, please ».",
    en: "\"Je veux\" sounds blunt when you ask someone for something. Say \"je voudrais\", the equivalent of \"I would like\". Also note \"je veux bien\": it doesn't mean \"I want well\", it's a polite \"yes\", like \"yes, please\".",
    ex: [["I would like some water.", "Je voudrais de l'eau."], ["Yes, please (accepting).", "Oui, je veux bien."], ["I don't want a bag.", "Je ne veux pas de sac."]] },
  sounds: ["s-eu-ou"],
  verbs: ["vouloir"],
  phrases: [
    ["Je voudrais de l'eau, s'il vous plaît.", "I would like some water, please.", "zhuh voo-dreh duh LOH seel voo PLEH", "/ʒə vudʁɛ də lo sil vu plɛ/"],
    ["Je voudrais un jus d'orange.", "I would like an orange juice.", "zhuh voo-dreh-zaⁿ zhew do-RAHⁿZH", "/ʒə vudʁɛz‿ɛ̃ ʒy dɔʁɑ̃ʒ/"],
    ["Vous voulez des mangues ?", "Do you want some mangoes?", "voo voo-lay day MAHⁿG", "/vu vule de mɑ̃ɡ/"],
    ["Oui, je veux bien.", "Yes, please.", "wee zhuh vur BYAⁿ", "/wi ʒə vø bjɛ̃/"],
    ["Non, merci.", "No, thank you.", "nohⁿ mehr-SEE", "/nɔ̃ mɛʁsi/"],
    ["Je ne veux pas de sac.", "I don't want a bag.", "zhuhn vur pah duh SAK", "/ʒən vø pa də sak/"],
    ["Vous voulez autre chose ?", "Do you want anything else?", "voo voo-lay oh-truh SHOHZ", "/vu vule otʁ ʃoz/"],
    ["C'est tout, merci.", "That's all, thank you.", "seh TOO mehr-SEE", "/sɛ tu mɛʁsi/"],
    ["Tu veux un thé ?", "Do you want a tea?", "tew vur aⁿ TAY", "/ty vø ɛ̃ te/"] ],
  build: {
    frames: [
      { fr: "Je voudrais + un / une / du / de la / des + chose + s'il vous plaît", ex: ["Je voudrais un jus, s'il vous plaît.", "I would like a juice, please."], note: { fr: "La formule polie pour commander.", en: "The polite way to order." } },
      { fr: "Vous voulez + chose ?", ex: ["Vous voulez un sac ?", "Do you want a bag?"], note: { fr: "Pour proposer quelque chose.", en: "To offer something." } },
      { fr: "Je ne veux pas de + chose", ex: ["Je ne veux pas de sucre.", "I don't want sugar."], note: { fr: "« de » après la négation.", en: "\"de\" after the negative." } } ],
    tasks: [
      { cue: "Order a juice politely.", tiles: ["Je", "voudrais", "veux", "un jus", "s'il vous plaît"], ans: ["Je voudrais un jus, s'il vous plaît."], hint: { fr: "Pour être poli : « voudrais ».", en: "To be polite: \"voudrais\"." } },
      { cue: "Say you don't want a bag.", tiles: ["Je", "ne", "veux", "pas", "de", "un", "sac"], ans: ["Je ne veux pas de sac."], hint: { fr: "Après « pas », « un » devient « de ».", en: "After \"pas\", \"un\" becomes \"de\"." } },
      { cue: "Accept an offer politely.", tiles: ["Oui", "je", "veux", "voudrais", "bien"], ans: ["Oui, je veux bien."], hint: { fr: "Le « oui » poli : je veux bien.", en: "The polite yes: je veux bien." } },
      { cue: "Now order something you want.", free: ["je voudrais *"], model: "Je voudrais de l'eau, s'il vous plaît." } ] },
  ex: [
    { en: "I would like some water, please.", pre: "Je ", ans: "voudrais", post: " de l'eau, s'il vous plaît.", h: [{ fr: "La forme polie de « vouloir ».", en: "The polite form of \"vouloir\"." }, { fr: "Elle commence par « voud » et finit par « rais ».", en: "It starts with \"voud\" and ends with \"rais\"." }] },
    { en: "Do you want some mangoes?", pre: "Vous ", ans: "voulez", post: " des mangues ?", verb: "vouloir", h: [{ fr: "« vouloir » avec « vous ».", en: "\"vouloir\" with \"vous\"." }, { fr: "Radical « voul- », terminaison « -ez ».", en: "Stem \"voul-\", ending \"-ez\"." }] },
    { en: "I don't want a bag.", pre: "Je ne ", ans: "veux", post: " pas de sac.", verb: "vouloir", h: [{ fr: "« vouloir » avec « je ».", en: "\"vouloir\" with \"je\"." }, { fr: "Forme courte qui finit par x.", en: "Short form ending in x." }] },
    { en: "Do you want a tea? (to a friend)", pre: "Tu ", ans: "veux", post: " un thé ?", verb: "vouloir", h: [{ fr: "« vouloir » avec « tu ».", en: "\"vouloir\" with \"tu\"." }, { fr: "Même forme qu'avec « je ».", en: "Same form as with \"je\"." }] } ],
  rp: { who: { fr: "La vendeuse de la buvette", en: "The drinks seller" },
    title: { fr: "Commander poliment", en: "Ordering politely" },
    setting: { fr: "À la buvette, la vendeuse te demande ce que tu veux.", en: "At the drinks stand, the seller asks what you want." },
    turns: [
      ["p", "Bonjour ! Vous voulez quoi ?", "Hello! What do you want?"],
      ["b", "Order some water politely.", "Je voudrais...", "Je voudrais de l'eau, s'il vous plaît.", "I would like some water, please.", ["je voudrais de l'eau s'il vous plaît", "bonjour je voudrais de l'eau s'il vous plaît", "je voudrais de l'eau"]],
      ["p", "Fraîche ?", "Cold?"],
      ["b", "Say yes, please.", "Oui, je veux...", "Oui, je veux bien.", "Yes, please.", ["oui je veux bien", "oui s'il vous plaît"]],
      ["p", "Voilà. Vous voulez un sac ?", "Here you are. Do you want a bag?"],
      ["b", "Say no thank you, you don't want a bag.", "Non, merci. Je ne...", "Non, merci. Je ne veux pas de sac.", "No, thank you. I don't want a bag.", ["non merci je ne veux pas de sac", "non merci"]],
      ["p", "Autre chose ?", "Anything else?"],
      ["b", "Say that's all, thank you.", "C'est tout...", "C'est tout, merci.", "That's all, thank you.", ["c'est tout merci", "non c'est tout merci"]] ] },
  chal: { title: { fr: "Commander trois choses", en: "Order three things" }, sec: 60,
    list: [
      { fr: "Commander une boisson avec « je voudrais »", en: "Order a drink with \"je voudrais\"" },
      { fr: "Commander une chose à manger", en: "Order something to eat" },
      { fr: "Refuser poliment une offre", en: "Politely refuse an offer" },
      { fr: "Finir par « C'est tout, merci »", en: "End with \"C'est tout, merci\"" } ] },
  mission: { fr: "Commande aujourd'hui avec « Je voudrais... » au lieu de montrer du doigt.", en: "Order today with \"Je voudrais...\" instead of pointing." }
});

PARTS.push({
  n: 15, bloc: 3,
  title: { fr: "Les mots pour questionner", en: "Question words" },
  goals: [
    { fr: "Poser une question avec où, quand, combien, qui, pourquoi", en: "Ask a question with où, quand, combien, qui, pourquoi" },
    { fr: "Poser une question avec « Est-ce que »", en: "Ask a question with \"Est-ce que\"" },
    { fr: "Répondre avec « parce que »", en: "Answer with \"parce que\"" } ],
  recall: [
    { fr: "Il y a trois façons de poser une question : la voix qui monte (« Vous parlez anglais ? »), « Est-ce que » (« Est-ce que vous parlez anglais ? ») et l'inversion (« Parlez-vous anglais ? »), plus soutenue, que tu dois surtout reconnaître.", en: "There are three ways to ask a question: a rising voice (\"Vous parlez anglais ?\"), \"Est-ce que\" (\"Est-ce que vous parlez anglais ?\") and inversion (\"Parlez-vous anglais ?\"), more formal, which you mainly need to recognise." },
    { fr: "Devant une voyelle, « Est-ce que » devient « Est-ce qu' » : Est-ce qu'il y a un taxi ?", en: "Before a vowel, \"Est-ce que\" becomes \"Est-ce qu'\": Est-ce qu'il y a un taxi ?" },
    { fr: "« Pourquoi » appelle « parce que » dans la réponse.", en: "\"Pourquoi\" calls for \"parce que\" in the answer." } ],
  nuance: {
    fr: "L'anglais construit ses questions avec « do » ou en inversant le verbe. Le français parlé garde souvent l'ordre normal et fait monter la voix, ou ajoute « Est-ce que » devant la phrase. Et pour faire répéter, on dit « Pardon ? » : « Quoi ? » est impoli.",
    en: "English builds questions with \"do\" or by inverting the verb. Spoken French often keeps normal word order and raises the voice, or adds \"Est-ce que\" in front of the sentence. And to ask someone to repeat, say \"Pardon ?\": \"Quoi ?\" is rude.",
    ex: [["Do you speak English?", "Est-ce que vous parlez anglais ?"], ["Where is the pharmacy?", "Où est la pharmacie ?"], ["Why? / Because...", "Pourquoi ? / Parce que..."]] },
  sounds: ["s-qu", "s-intonation"],
  verbs: [],
  phrases: [
    ["Où est la pharmacie ?", "Where is the pharmacy?", "oo eh la far-ma-SEE", "/u ɛ la faʁmasi/"],
    ["Quand est-ce que tu viens ?", "When are you coming?", "kahⁿ-tes-kuh tew VYAⁿ", "/kɑ̃t‿ɛskə ty vjɛ̃/", "Liaison : quand‿est-ce que, le d se dit t."],
    ["Ça coûte combien ?", "How much does it cost?", "sa koot kohⁿ-BYAⁿ", "/sa kut kɔ̃bjɛ̃/"],
    ["Qui est-ce ?", "Who is it?", "kee ESS", "/ki ɛs/"],
    ["Pourquoi tu apprends le français ?", "Why are you learning French?", "poor-kwa tew a-prahⁿ luh frahⁿ-SEH", "/puʁkwa ty apʁɑ̃ lə fʁɑ̃sɛ/"],
    ["Parce que je vis au Bénin.", "Because I live in Benin.", "pars-kuh zhuh vee-zoh bay-NAⁿ", "/paʁskə ʒə viz‿o benɛ̃/"],
    ["Est-ce que vous parlez anglais ?", "Do you speak English?", "es-kuh voo par-lay ahⁿ-GLEH", "/ɛskə vu paʁle ɑ̃ɡlɛ/"],
    ["Est-ce qu'il y a un taxi ici ?", "Is there a taxi here?", "es-keel-ya aⁿ tak-see ee-SEE", "/ɛskil‿ja ɛ̃ taksi isi/"],
    ["Quel est votre prénom ?", "What is your first name?", "kel eh votr pray-NOHⁿ", "/kɛl ɛ vɔtʁ pʁenɔ̃/"] ],
  build: {
    frames: [
      { fr: "Mot interrogatif + verbe + sujet : Où est... ?", ex: ["Où est la banque ?", "Where is the bank?"], note: { fr: "Avec « est », on met le lieu après.", en: "With \"est\", the place comes after." } },
      { fr: "Est-ce que + phrase normale ?", ex: ["Est-ce que tu viens ?", "Are you coming?"], note: { fr: "La phrase ne change pas : on ajoute « Est-ce que » devant.", en: "The sentence doesn't change: just add \"Est-ce que\" in front." } },
      { fr: "Phrase normale + mot interrogatif (oral)", ex: ["Ça coûte combien ?", "How much does it cost?"], note: { fr: "Très courant à l'oral.", en: "Very common in speech." } } ],
    tasks: [
      { cue: "Ask where the pharmacy is.", tiles: ["Où", "Quand", "est", "la pharmacie", "?"], ans: ["Où est la pharmacie ?"], hint: { fr: "« Where » = où.", en: "\"Where\" = où." } },
      { cue: "Ask if he speaks English, with « Est-ce que ».", tiles: ["Est-ce que", "vous", "parlez", "parlez-vous", "anglais", "?"], ans: ["Est-ce que vous parlez anglais ?"], hint: { fr: "Est-ce que + phrase normale.", en: "Est-ce que + normal sentence." } },
      { cue: "Ask how much it costs.", tiles: ["Ça", "coûte", "combien", "où", "?"], ans: ["Ça coûte combien ?"], hint: { fr: "« How much » = combien.", en: "\"How much\" = combien." } },
      { cue: "Now ask a question with a question word of your choice.", free: ["où *", "quand *", "combien *", "pourquoi *", "qui *", "est-ce que *", "ça coûte combien"], model: "Pourquoi tu apprends le français ?" } ] },
  ex: [
    { en: "Where is the pharmacy?", pre: "", ans: "Où", post: " est la pharmacie ?", h: [{ fr: "Le mot pour « where ».", en: "The word for \"where\"." }, { fr: "Deux lettres, avec un accent grave.", en: "Two letters, with a grave accent." }] },
    { en: "How much does it cost?", pre: "Ça coûte ", ans: "combien", post: " ?", h: [{ fr: "Le mot pour « how much ».", en: "The word for \"how much\"." }, { fr: "Il finit par le son nasal « in ».", en: "It ends with the nasal sound \"in\"." }] },
    { en: "Why are you learning French?", pre: "", ans: "Pourquoi", post: " tu apprends le français ?", h: [{ fr: "Le mot pour « why ».", en: "The word for \"why\"." }, { fr: "pour + quoi.", en: "pour + quoi." }] },
    { en: "Do you speak English? (with est-ce que)", pre: "", ans: "Est-ce que", post: " vous parlez anglais ?", h: [{ fr: "La formule qu'on ajoute devant une phrase.", en: "The phrase added in front of a sentence." }, { fr: "Trois mots avec des traits d'union entre les deux premiers.", en: "Three words, with hyphens between the first two." }] },
    { en: "Because I live in Benin.", pre: "", ans: "Parce que", post: " je vis au Bénin.", h: [{ fr: "La réponse à « pourquoi ».", en: "The answer to \"pourquoi\"." }, { fr: "parce + que.", en: "parce + que." }] } ],
  rp: { who: { fr: "Un passant", en: "A passer-by" },
    title: { fr: "Trouver la pharmacie", en: "Finding the pharmacy" },
    setting: { fr: "Tu cherches une pharmacie. C'est toi qui poses les questions.", en: "You are looking for a pharmacy. You are the one asking the questions." },
    turns: [
      ["b", "Greet a man and ask where the pharmacy is.", "Bonjour, monsieur. Où est...", "Bonjour, monsieur. Où est la pharmacie, s'il vous plaît ?", "Hello, sir. Where is the pharmacy, please?", ["bonjour monsieur où est la pharmacie s'il vous plaît", "où est la pharmacie s'il vous plaît", "bonjour où est la pharmacie"]],
      ["p", "Tout près, à côté de la banque.", "Very close, next to the bank."],
      ["b", "Ask if it is open now, with « Est-ce que ».", "Est-ce qu'elle...", "Est-ce qu'elle est ouverte maintenant ?", "Is it open now?", ["est ce qu'elle est ouverte maintenant", "est ce qu'elle est ouverte"]],
      ["p", "Oui, jusqu'à vingt heures.", "Yes, until 8 p.m."],
      ["b", "Ask if there is a taxi here.", "Est-ce qu'il y a...", "Est-ce qu'il y a un taxi ici ?", "Is there a taxi here?", ["est ce qu'il y a un taxi ici", "est ce qu'il y a un taxi"]],
      ["p", "Non, mais il y a des zemidjans.", "No, but there are zemidjans."],
      ["b", "Say ok, thank you very much.", "D'accord...", "D'accord, merci beaucoup !", "OK, thank you very much!", ["d'accord merci beaucoup", "merci beaucoup"]] ] },
  chal: { title: { fr: "Une question par mot", en: "One question per word" }, sec: 60,
    list: [
      { fr: "Où", en: "Where" }, { fr: "Quand", en: "When" }, { fr: "Combien", en: "How much" },
      { fr: "Qui", en: "Who" }, { fr: "Pourquoi", en: "Why" }, { fr: "Est-ce que", en: "Est-ce que" } ] },
  mission: { fr: "Demande ton chemin une fois aujourd'hui avec « Où est... ? ».", en: "Ask for directions once today with \"Où est... ?\"." }
});

PARTS.push({
  n: 16, bloc: 3,
  title: { fr: "Dire ce qu'on fait", en: "Saying what you do" },
  goals: [
    { fr: "Dire ce que tu fais en ce moment", en: "Say what you are doing right now" },
    { fr: "Dire que tu connais une personne ou un lieu", en: "Say you know a person or a place" },
    { fr: "Décrire ta journée de travail", en: "Describe your working day" } ],
  recall: [
    { fr: "Faire : je fais, tu fais, il fait, nous faisons, vous faites, ils font.", en: "Faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font." },
    { fr: "Connaître : je connais, tu connais, il connaît, nous connaissons, vous connaissez, ils connaissent.", en: "Connaître: je connais, tu connais, il connaît, nous connaissons, vous connaissez, ils connaissent." },
    { fr: "« Qu'est-ce que vous faites ? » demande ce que tu fais en ce moment ou ton métier, selon le contexte.", en: "\"Qu'est-ce que vous faites ?\" asks what you are doing now or what your job is, depending on context." } ],
  nuance: {
    fr: "Le présent français n'a pas de forme en « -ing » : « je fais une vidéo » veut dire « I make a video » ou « I'm making a video ». « Faire » couvre à la fois « do » et « make ». Enfin, « to know » se dit « connaître » pour une personne ou un lieu, « savoir » pour un fait.",
    en: "The French present has no \"-ing\" form: \"je fais une vidéo\" means \"I make a video\" or \"I'm making a video\". \"Faire\" covers both \"do\" and \"make\". Finally, \"to know\" is \"connaître\" for a person or a place, and \"savoir\" for a fact.",
    ex: [["I'm making a video.", "Je fais une vidéo."], ["What are you doing?", "Qu'est-ce que tu fais ?"], ["I know this neighbourhood.", "Je connais ce quartier."]] },
  sounds: ["s-qu"],
  verbs: ["faire", "connaître", "travailler"],
  phrases: [
    ["Qu'est-ce que vous faites ?", "What are you doing? / What do you do?", "kes-kuh voo FET", "/kɛskə vu fɛt/"],
    ["Je fais une vidéo pour une marque.", "I'm making a video for a brand.", "zhuh feh ewn vee-day-OH poor ewn MARK", "/ʒə fɛ yn video puʁ yn maʁk/"],
    ["Je fais la cuisine.", "I'm cooking.", "zhuh feh la kwee-ZEEN", "/ʒə fɛ la kɥizin/"],
    ["Tu fais quoi ce soir ?", "What are you doing tonight?", "tew feh KWAH suh SWAHR", "/ty fɛ kwa sə swaʁ/"],
    ["Je travaille sur un projet.", "I'm working on a project.", "zhuh tra-vye sewr aⁿ pro-ZHEH", "/ʒə tʁavaj syʁ ɛ̃ pʁɔʒɛ/"],
    ["Vous connaissez Cotonou ?", "Do you know Cotonou?", "voo ko-neh-say ko-to-NOO", "/vu kɔnɛse kɔtɔnu/"],
    ["Je connais un peu le quartier.", "I know the neighbourhood a little.", "zhuh ko-neh-zaⁿ pur luh kar-TYAY", "/ʒə kɔnɛz‿ɛ̃ pø lə kaʁtje/"],
    ["Je ne connais pas cette personne.", "I don't know this person.", "zhuhn ko-neh pah set pehr-SAWN", "/ʒən kɔnɛ pa sɛt pɛʁsɔn/"],
    ["Ils font la queue.", "They are queuing.", "eel fohⁿ la KUR", "/il fɔ̃ la kø/"] ],
  build: {
    frames: [
      { fr: "Je fais + activité", ex: ["Je fais le ménage.", "I'm doing the housework."], note: { fr: "faire la cuisine, faire le ménage, faire une vidéo, faire la queue.", en: "faire la cuisine, faire le ménage, faire une vidéo, faire la queue." } },
      { fr: "Je connais + personne / lieu", ex: ["Je connais Mariam.", "I know Mariam."], note: { fr: "« connaître » pour une personne ou un lieu.", en: "\"connaître\" for a person or a place." } },
      { fr: "Je travaille sur / avec + projet / personnes", ex: ["Je travaille avec une marque.", "I work with a brand."], note: { fr: "« sur » un projet, « avec » des gens.", en: "\"sur\" a project, \"avec\" people." } } ],
    tasks: [
      { cue: "Say you are making a video.", tiles: ["Je", "fais", "fait", "une vidéo"], ans: ["Je fais une vidéo."], hint: { fr: "Avec « je » : fais.", en: "With \"je\": fais." } },
      { cue: "Ask a woman if she knows Cotonou (polite).", tiles: ["Vous", "connaissez", "savez", "Cotonou", "?"], ans: ["Vous connaissez Cotonou ?"], hint: { fr: "Un lieu : « connaître ».", en: "A place: \"connaître\"." } },
      { cue: "Say you don't know this person.", tiles: ["Je", "ne", "connais", "sais", "pas", "cette personne"], ans: ["Je ne connais pas cette personne."], hint: { fr: "Une personne : « connaître ».", en: "A person: \"connaître\"." } },
      { cue: "Now say what you are doing today.", free: ["je fais *", "je travaille *", "aujourd'hui je *"], model: "Je travaille sur un projet. Je fais une vidéo." } ] },
  ex: [
    { en: "What are you doing? (polite)", pre: "Qu'est-ce que vous ", ans: "faites", post: " ?", verb: "faire", h: [{ fr: "« faire » avec « vous » : forme irrégulière.", en: "\"faire\" with \"vous\": irregular form." }, { fr: "Elle finit par « -tes », pas « -ez ».", en: "It ends in \"-tes\", not \"-ez\"." }] },
    { en: "I'm making a video.", pre: "Je ", ans: "fais", post: " une vidéo.", verb: "faire", h: [{ fr: "« faire » avec « je ».", en: "\"faire\" with \"je\"." }, { fr: "f + ais.", en: "f + ais." }] },
    { en: "I know the neighbourhood a little.", pre: "Je ", ans: "connais", post: " un peu le quartier.", verb: "connaître", h: [{ fr: "Un lieu : « connaître », avec « je ».", en: "A place: \"connaître\", with \"je\"." }, { fr: "Radical « conna- », terminaison « -is ».", en: "Stem \"conna-\", ending \"-is\"." }] },
    { en: "They are queuing.", pre: "Ils ", ans: "font", post: " la queue.", verb: "faire", h: [{ fr: "« faire » avec « ils » : forme irrégulière.", en: "\"faire\" with \"ils\": irregular form." }, { fr: "Elle rime avec « sont ».", en: "It rhymes with \"sont\"." }] } ],
  rp: { who: { fr: "Un voisin curieux", en: "A curious neighbour" },
    title: { fr: "Tu filmes dans le quartier", en: "Filming in the neighbourhood" },
    setting: { fr: "Tu filmes dans la rue pour un client. Un voisin s'approche.", en: "You are filming in the street for a client. A neighbour comes over." },
    turns: [
      ["p", "Bonjour ! Qu'est-ce que vous faites ?", "Hello! What are you doing?"],
      ["b", "Say you are making a video for a brand.", "Je fais...", "Je fais une vidéo pour une marque.", "I'm making a video for a brand.", ["je fais une vidéo pour une marque", "bonjour je fais une vidéo pour une marque", "je fais une vidéo"]],
      ["p", "Ah bon ! Vous connaissez bien le quartier ?", "Oh really! Do you know the neighbourhood well?"],
      ["b", "Say you know the neighbourhood a little.", "Je connais...", "Je connais un peu le quartier.", "I know the neighbourhood a little.", ["je connais un peu le quartier", "un peu je connais un peu le quartier"]],
      ["p", "Vous connaissez le marché Dantokpa ?", "Do you know Dantokpa market?"],
      ["b", "Say no, you don't know Dantokpa market.", "Non, je ne...", "Non, je ne connais pas le marché Dantokpa.", "No, I don't know Dantokpa market.", ["non je ne connais pas le marché dantokpa", "non je ne connais pas"]],
      ["p", "C'est le grand marché de Cotonou !", "It's the big market in Cotonou!"],
      ["b", "Say ok, thank you.", "D'accord...", "D'accord, merci !", "OK, thank you!", ["d'accord merci", "merci"]] ] },
  chal: { title: { fr: "Ta journée de travail en trois phrases", en: "Your working day in three sentences" }, sec: 60,
    list: [
      { fr: "Ce que tu fais (faire)", en: "What you do (faire)" },
      { fr: "Avec qui ou sur quoi tu travailles", en: "Who or what you work with" },
      { fr: "Un lieu ou une personne que tu connais", en: "A place or a person you know" } ] },
  mission: { fr: "Quand on te demande ce que tu fais, réponds en français aujourd'hui.", en: "When someone asks what you do, answer in French today." }
});

PARTS.push({
  n: 17, bloc: 3,
  title: { fr: "Les nombres jusqu'à 100 et l'heure", en: "Numbers up to 100 and telling the time" },
  goals: [
    { fr: "Compter par dizaines jusqu'à 100", en: "Count in tens up to 100" },
    { fr: "Demander et dire l'heure", en: "Ask and tell the time" },
    { fr: "Fixer une heure de rendez-vous", en: "Set a time for a meeting" } ],
  recall: [
    { fr: "Après 60, le français compte par vingt : soixante-dix = 60 + 10, quatre-vingts = 4 × 20, quatre-vingt-dix = 4 × 20 + 10.", en: "After 60, French counts in twenties: soixante-dix = 60 + 10, quatre-vingts = 4 × 20, quatre-vingt-dix = 4 × 20 + 10." },
    { fr: "Pour l'heure : « Il est » + nombre + « heure(s) ». On ajoute « et quart », « et demie » ou les minutes.", en: "For the time: \"Il est\" + number + \"heure(s)\". Add \"et quart\", \"et demie\" or the minutes." },
    { fr: "Devant « heures », la liaison s'entend : deux‿heures, trois‿heures, neuf‿heures (le f se dit v).", en: "Before \"heures\", the liaison is heard: deux‿heures, trois‿heures, neuf‿heures (the f becomes v)." } ],
  nuance: {
    fr: "Au Bénin comme en France, l'heure se donne souvent sur 24 heures : 14 h pour 2 p.m., 20 h pour 8 p.m. On dit « et quart » (quarter past) et « et demie » (half past). Et les nombres de 70 à 99 se construisent par calcul : soixante-dix, quatre-vingts, quatre-vingt-dix.",
    en: "In Benin as in France, time is often given on the 24-hour clock: 14 h for 2 p.m., 20 h for 8 p.m. You say \"et quart\" (quarter past) and \"et demie\" (half past). And numbers from 70 to 99 are built by sums: soixante-dix, quatre-vingts, quatre-vingt-dix.",
    ex: [["2:30 p.m.", "quatorze heures trente"], ["Quarter past seven", "sept heures et quart"], ["Seventy", "soixante-dix"], ["Eighty", "quatre-vingts"]] },
  sounds: ["s-nombres", "s-liaison"],
  numbers: 100,
  verbs: [],
  phrases: [
    ["Trente, quarante, cinquante, soixante.", "Thirty, forty, fifty, sixty.", "trahⁿt ka-rahⁿt saⁿ-kahⁿt swa-SAHⁿT", "/tʁɑ̃t kaʁɑ̃t sɛ̃kɑ̃t swasɑ̃t/"],
    ["Soixante-dix, quatre-vingts, quatre-vingt-dix, cent.", "Seventy, eighty, ninety, one hundred.", "swa-sahⁿt-dees ka-truh-vaⁿ ka-truh-vaⁿ-dees SAHⁿ", "/swasɑ̃tdis katʁəvɛ̃ katʁəvɛ̃dis sɑ̃/"],
    ["Quelle heure est-il ?", "What time is it?", "kel ur eh-TEEL", "/kɛl œʁ ɛt‿il/"],
    ["Il est huit heures.", "It's eight o'clock.", "ee-leh wee-TUR", "/il ɛ ɥit‿œʁ/"],
    ["Il est midi.", "It's noon.", "ee-leh mee-DEE", "/il ɛ midi/"],
    ["Il est sept heures et quart.", "It's quarter past seven.", "ee-leh seh-tur ay KAR", "/il ɛ sɛt‿œʁ e kaʁ/"],
    ["Il est neuf heures et demie.", "It's half past nine.", "ee-leh nur-vur ay duh-MEE", "/il ɛ nœv‿œʁ e dəmi/", "Devant « heures », le f de « neuf » se dit v."],
    ["Il est quatorze heures trente.", "It's 2:30 p.m.", "ee-leh ka-tor-zur TRAHⁿT", "/il ɛ katɔʁz‿œʁ tʁɑ̃t/"],
    ["Rendez-vous à dix heures ?", "Shall we meet at ten?", "rahⁿ-day-voo a dee-ZUR", "/ʁɑ̃devu a diz‿œʁ/"] ],
  build: {
    frames: [
      { fr: "Il est + nombre + heure(s) + [et quart / et demie / minutes]", ex: ["Il est onze heures et demie.", "It's half past eleven."], note: { fr: "« une heure » au singulier, « deux heures » au pluriel.", en: "\"une heure\" singular, \"deux heures\" plural." } },
      { fr: "Rendez-vous à + heure ?", ex: ["Rendez-vous à quinze heures ?", "Shall we meet at 3 p.m.?"], note: { fr: "Pour proposer une heure.", en: "To suggest a time." } } ],
    tasks: [
      { cue: "Say it's eight o'clock.", tiles: ["Il est", "huit", "heures", "heure"], ans: ["Il est huit heures."], hint: { fr: "Plusieurs heures : « heures » avec s.", en: "Several hours: \"heures\" with s." } },
      { cue: "Say it's half past nine.", tiles: ["Il est", "neuf", "heures", "et demie", "et quart"], ans: ["Il est neuf heures et demie."], hint: { fr: "« Half past » = et demie.", en: "\"Half past\" = et demie." } },
      { cue: "Say the number 75.", tiles: ["soixante", "quinze", "soixante-dix", "cinq"], ans: ["soixante-quinze"], hint: { fr: "60 + 15.", en: "60 + 15." } },
      { cue: "Now say what time it is right now.", free: ["il est *"], model: "Il est quatorze heures trente." } ] },
  ex: [
    { en: "It's eight o'clock.", pre: "Il est huit ", ans: "heures", post: ".", h: [{ fr: "Le mot pour « o'clock ».", en: "The word for \"o'clock\"." }, { fr: "Au pluriel, avec un h muet.", en: "Plural, with a silent h." }] },
    { en: "It's quarter past seven.", pre: "Il est sept heures et ", ans: "quart", post: ".", h: [{ fr: "Un quart d'heure.", en: "A quarter of an hour." }, { fr: "Il commence par « qu ».", en: "It starts with \"qu\"." }] },
    { en: "Write 70 in letters.", pre: "70 = ", ans: "soixante-dix", post: "", h: [{ fr: "60 + 10.", en: "60 + 10." }, { fr: "soixante + dix, avec un trait d'union.", en: "soixante + dix, with a hyphen." }] },
    { en: "Write 80 in letters.", pre: "80 = ", ans: "quatre-vingts", post: "", h: [{ fr: "4 × 20.", en: "4 × 20." }, { fr: "Avec un s à la fin.", en: "With an s at the end." }] },
    { en: "Write 90 in letters.", pre: "90 = ", ans: "quatre-vingt-dix", post: "", h: [{ fr: "4 × 20 + 10.", en: "4 × 20 + 10." }, { fr: "Sans s à « vingt », avec deux traits d'union.", en: "No s on \"vingt\", with two hyphens." }] } ],
  rp: { who: { fr: "Grâce, ton amie", en: "Grâce, your friend" },
    title: { fr: "On se voit à quelle heure ?", en: "What time shall we meet?" },
    setting: { fr: "Grâce te demande l'heure et propose de se voir demain. Elle te tutoie.", en: "Grâce asks you the time and suggests meeting tomorrow. She uses \"tu\"." },
    turns: [
      ["p", "Tu as l'heure ? Quelle heure est-il ?", "Do you have the time? What time is it?"],
      ["b", "Say it's 2:30 p.m. (24-hour clock).", "Il est quatorze...", "Il est quatorze heures trente.", "It's 2:30 p.m.", ["il est quatorze heures trente", "il est deux heures et demie"]],
      ["p", "Déjà ! On se voit à quelle heure demain ?", "Already! What time shall we meet tomorrow?"],
      ["b", "Suggest ten o'clock.", "Rendez-vous à...", "Rendez-vous à dix heures ?", "Shall we meet at ten?", ["rendez vous à dix heures", "à dix heures"]],
      ["p", "Plutôt dix heures et demie.", "Rather half past ten."],
      ["b", "Say ok, half past ten.", "D'accord, dix...", "D'accord, dix heures et demie.", "OK, half past ten.", ["d'accord dix heures et demie", "d'accord"]] ] },
  chal: { title: { fr: "Cinq heures et cinq nombres", en: "Five times and five numbers" }, sec: 60,
    list: [
      { fr: "Dire cinq heures différentes", en: "Say five different times" },
      { fr: "Dire 70, 80, 90 et 100", en: "Say 70, 80, 90 and 100" },
      { fr: "Proposer une heure de rendez-vous", en: "Suggest a meeting time" } ] },
  mission: { fr: "Demande l'heure à quelqu'un aujourd'hui : « Quelle heure est-il, s'il vous plaît ? ».", en: "Ask someone the time today: \"Quelle heure est-il, s'il vous plaît ?\"." }
});

PARTS.push({
  n: 18, bloc: 3, bilan: true,
  title: { fr: "Bilan oral 3", en: "Speaking review 3" },
  goals: [
    { fr: "Répondre à un voisin curieux", en: "Answer a curious neighbour" },
    { fr: "Enchaîner questions et négations", en: "Link questions and negatives" } ],
  recall: [
    { fr: "Pas de contenu nouveau : tu reprends tout le bloc 3 à l'oral.", en: "No new content: you go over all of block 3 out loud." },
    { fr: "Retiens : « je voudrais » pour demander, « ne... pas » pour refuser, « Est-ce que » ou la voix qui monte pour questionner.", en: "Remember: \"je voudrais\" to ask, \"ne... pas\" to refuse, \"Est-ce que\" or a rising voice to question." } ],
  quiz: [
    { q: { fr: "« I like rice » :", en: "\"I like rice\":" }, opts: ["J'aime riz.", "J'aime le riz.", "Je aime le riz."], a: 1, why: { fr: "L'article reste devant un goût général.", en: "The article stays for a general taste." } },
    { q: { fr: "Pour commander poliment :", en: "To order politely:" }, opts: ["Je veux de l'eau.", "Je voudrais de l'eau."], a: 1, why: { fr: "« Je voudrais » = I would like.", en: "\"Je voudrais\" = I would like." } },
    { q: { fr: "« I'm cooking » :", en: "\"I'm cooking\":" }, opts: ["Je suis faisant la cuisine.", "Je fais la cuisine."], a: 1, why: { fr: "Pas de forme en « -ing » en français.", en: "No \"-ing\" form in French." } },
    { q: { fr: "« Half past nine » :", en: "\"Half past nine\":" }, opts: ["neuf heures et quart", "neuf heures et demie"], a: 1, why: { fr: "« Et demie » = half past.", en: "\"Et demie\" = half past." } },
    { q: { fr: "« I don't want a bag » :", en: "\"I don't want a bag\":" }, opts: ["Je ne veux pas un sac.", "Je ne veux pas de sac."], a: 1, why: { fr: "Après « pas », « un » devient « de ».", en: "After \"pas\", \"un\" becomes \"de\"." } } ],
  rp: { who: { fr: "Un voisin curieux", en: "A curious neighbour" },
    title: { fr: "Un voisin curieux", en: "A curious neighbour" },
    setting: { fr: "Un voisin te pose beaucoup de questions. Réponds puis pose-lui une question à ton tour.", en: "A neighbour asks you lots of questions. Answer, and ask him one in return." },
    turns: [
      ["p", "Est-ce que vous aimez le Bénin ?", "Do you like Benin?"],
      ["b", "Say yes, you like Benin.", "Oui, j'aime...", "Oui, j'aime le Bénin.", "Yes, I like Benin.", ["oui j'aime le bénin", "oui j'aime beaucoup le bénin", "j'aime le bénin"]],
      ["p", "Qu'est-ce que vous faites dans la vie ?", "What do you do for a living?"],
      ["b", "Say you work in brand strategy and content creation.", "Je travaille dans...", "Je travaille dans la stratégie de marque et la création de contenu.", "I work in brand strategy and content creation.", ["je travaille dans la stratégie de marque et la création de contenu", "je travaille dans la stratégie de marque", "je suis créatrice de contenu"]],
      ["p", "Vous connaissez Cotonou ?", "Do you know Cotonou?"],
      ["b", "Say yes, you know Cotonou a little (or no, you don't).", "Oui, je connais...", "Oui, je connais un peu Cotonou.", "Yes, I know Cotonou a little.", ["oui je connais un peu cotonou", "non je ne connais pas cotonou", "je connais un peu cotonou"]],
      ["p", "Vous voulez un jus ?", "Do you want a juice?"],
      ["b", "Accept politely (or refuse: you don't want any juice).", "Oui, je veux...", "Oui, je veux bien. Merci !", "Yes, please. Thank you!", ["oui je veux bien merci", "oui s'il vous plaît", "non merci je ne veux pas de jus"]],
      ["p", "Voilà. Autre chose ?", "Here you are. Anything else?"],
      ["b", "Ask him what time it is.", "Quelle heure...", "Quelle heure est-il, s'il vous plaît ?", "What time is it, please?", ["quelle heure est il s'il vous plaît", "quelle heure est il"]],
      ["p", "Il est dix-sept heures.", "It's 5 p.m."],
      ["b", "Thank him and say goodbye.", "Merci. Au revoir...", "Merci. Au revoir, bonne soirée !", "Thank you. Goodbye, have a good evening!", ["merci au revoir bonne soirée", "merci au revoir", "au revoir bonne soirée"]] ] },
  chal: { title: { fr: "Cinq phrases variées", en: "Five varied sentences" }, sec: 60,
    list: [
      { fr: "Deux phrases négatives", en: "Two negative sentences" },
      { fr: "Une question avec la voix qui monte", en: "One question with a rising voice" },
      { fr: "Une question avec « Est-ce que »", en: "One question with \"Est-ce que\"" },
      { fr: "Une demande avec « Je voudrais »", en: "One request with \"Je voudrais\"" } ] },
  mission: { fr: "Tiens une conversation de deux minutes avec un voisin ou un commerçant.", en: "Have a two-minute conversation with a neighbour or a shopkeeper." }
});
