/* ==========================================================================
   BLOC 1 - Les bases de l'oral (parties 1 à 6)
   Format des phrases : [français, anglais, prononciation pour anglophone, IPA, note facultative]
   Format des tours de jeu de rôle :
     ["p", réplique, traduction]                         = l'interlocuteur parle
     ["b", consigne en anglais, indice, phrase modèle, traduction, [formulations acceptées]] = Bushroh répond
   Une formulation acceptée qui finit par « * » est un motif : seul le début compte.
   ========================================================================== */
window.PARTS = window.PARTS || [];

PARTS.push({
  n: 1, bloc: 1,
  title: { fr: "Saluer et prendre congé", en: "Greeting and saying goodbye" },
  goals: [
    { fr: "Saluer selon le moment de la journée", en: "Greet people according to the time of day" },
    { fr: "Demander « Ça va ? » et répondre", en: "Ask \"Ça va ?\" and answer" },
    { fr: "Partir poliment", en: "Leave politely" } ],
  recall: [
    { fr: "« Bonjour » se dit du matin à la fin de l'après-midi, avec tout le monde. Ajoute « madame » ou « monsieur » pour être plus poli.", en: "\"Bonjour\" is used from morning to late afternoon, with everyone. Add \"madame\" or \"monsieur\" to be more polite." },
    { fr: "« Salut » est familier : avec des amis ou des personnes de ton âge que tu connais bien.", en: "\"Salut\" is informal: with friends or people your age you know well." },
    { fr: "« Ça va ? » est la question la plus courante. Réponds « Ça va bien, merci. Et vous ? », ou « Et toi ? » avec une amie.", en: "\"Ça va ?\" is the most common question. Answer \"Ça va bien, merci. Et vous ?\", or \"Et toi ?\" with a friend." } ],
  nuance: {
    fr: "« Bonjour » se dit toute la journée, « bonsoir » à partir de la fin d'après-midi. « Bonne nuit » se dit seulement au moment d'aller dormir. Pour quitter quelqu'un le soir, on dit « Bonne soirée ». En anglais, « good night » peut servir d'au revoir le soir : en français, non.",
    en: "\"Bonjour\" is used all day, \"bonsoir\" from late afternoon. \"Bonne nuit\" is only said when going to bed. To leave someone in the evening, say \"Bonne soirée\". In English, \"good night\" can mean goodbye in the evening: in French, it cannot.",
    ex: [["Good morning / Good afternoon", "Bonjour"], ["Good evening (arriving)", "Bonsoir"], ["Good night (leaving in the evening)", "Bonne soirée"], ["Good night (going to bed)", "Bonne nuit"]] },
  sounds: ["s-voyelles", "s-nasales", "s-r"],
  verbs: [],
  phrases: [
    ["Bonjour.", "Hello.", "bohⁿ-ZHOOR", "/bɔ̃ʒuʁ/"],
    ["Bonjour, madame.", "Hello, madam.", "bohⁿ-zhoor ma-DAM", "/bɔ̃ʒuʁ madam/"],
    ["Bonjour, monsieur.", "Hello, sir.", "bohⁿ-zhoor muh-SYUR", "/bɔ̃ʒuʁ məsjø/"],
    ["Bonsoir.", "Good evening.", "bohⁿ-SWAHR", "/bɔ̃swaʁ/"],
    ["Salut !", "Hi! / Bye! (informal)", "sa-LEW", "/saly/", "Le t final ne se prononce pas."],
    ["Ça va ?", "How are you? (informal)", "sa VA", "/sa va/", "La voix monte à la fin : c'est une question."],
    ["Ça va bien, merci. Et vous ?", "I'm fine, thank you. And you?", "sa va BYAⁿ mehr-SEE ay VOO", "/sa va bjɛ̃ mɛʁsi e vu/"],
    ["Au revoir.", "Goodbye.", "oh ruh-VWAHR", "/o ʁəvwaʁ/"],
    ["À demain.", "See you tomorrow.", "a duh-MAⁿ", "/a dəmɛ̃/"],
    ["À bientôt.", "See you soon.", "a byaⁿ-TOH", "/a bjɛ̃to/"],
    ["Bonne journée.", "Have a good day.", "bawn zhoor-NAY", "/bɔn ʒuʁne/"],
    ["Bonne soirée.", "Have a good evening.", "bawn swa-RAY", "/bɔn swaʁe/"],
    ["Bonne nuit.", "Good night (at bedtime).", "bawn NWEE", "/bɔn nɥi/", "« Bonne » n'est pas nasal : le n se prononce."] ],
  build: {
    frames: [
      { fr: "Bonjour / Bonsoir + madame / monsieur / prénom + Ça va ?", ex: ["Bonsoir, monsieur. Ça va ?", "Good evening, sir. How are you?"], note: { fr: "Avec un prénom, on peut aussi dire « Salut ».", en: "With a first name, you can also say \"Salut\"." } },
      { fr: "Au revoir / À demain / À bientôt + madame / monsieur + Bonne journée / Bonne soirée", ex: ["Au revoir, madame. Bonne soirée !", "Goodbye, madam. Have a good evening!"], note: { fr: "« Bonne journée » le jour, « bonne soirée » le soir.", en: "\"Bonne journée\" during the day, \"bonne soirée\" in the evening." } } ],
    tasks: [
      { cue: "It's 9 a.m. Greet an older man and ask how he is.", tiles: ["Bonjour", "Bonsoir", "monsieur", "madame", "Ça va ?", "Salut"], ans: ["Bonjour, monsieur. Ça va ?"], hint: { fr: "Le matin, on dit « bonjour ». Un homme : « monsieur ».", en: "In the morning, say \"bonjour\". A man: \"monsieur\"." } },
      { cue: "It's 8 p.m. You leave a woman you don't know well.", tiles: ["Au revoir", "Salut", "madame", "Bonne soirée", "Bonne nuit", "Bonne journée"], ans: ["Au revoir, madame. Bonne soirée !"], hint: { fr: "Le soir, on part avec « bonne soirée », pas « bonne nuit ».", en: "In the evening, leave with \"bonne soirée\", not \"bonne nuit\"." } },
      { cue: "A friend asks « Ça va ? ». Answer and ask back (informal).", tiles: ["Ça va bien", "merci", "Et toi ?", "Et vous ?", "Bonne nuit"], ans: ["Ça va bien, merci. Et toi ?"], hint: { fr: "Avec une amie, on dit « toi ».", en: "With a friend, say \"toi\"." } },
      { cue: "Now greet someone you know, your own way.", free: ["bonjour *", "bonsoir *", "salut *"], model: "Bonjour, madame. Ça va ?" } ] },
  ex: [
    { en: "8 a.m. You greet an older woman at the market.", pre: "", ans: "Bonjour, madame", post: ".", h: [{ fr: "C'est le matin.", en: "It is morning." }, { fr: "Une femme âgée : on ajoute « madame ».", en: "An older woman: add \"madame\"." }] },
    { en: "6 p.m. You arrive at a neighbour's house.", pre: "", ans: "Bonsoir", post: ".", h: [{ fr: "C'est la fin de l'après-midi : on change de salutation.", en: "It is late afternoon: the greeting changes." }, { fr: "Le mot commence par « bon » et finit par le son « soir ».", en: "The word starts with \"bon\" and ends with the sound \"soir\"." }] },
    { en: "11 p.m. You are going to bed.", pre: "", ans: "Bonne nuit", post: ".", h: [{ fr: "Tu vas dormir.", en: "You are going to sleep." }, { fr: "Deux mots : « bonne » + le mot pour « night ».", en: "Two words: \"bonne\" + the word for \"night\"." }] },
    { en: "Noon. You leave a shop and wish the seller a good day.", pre: "Au revoir, madame. ", ans: "Bonne journée", post: " !", h: [{ fr: "C'est la journée, pas le soir.", en: "It is daytime, not evening." }, { fr: "« Bonne » + le mot pour « day ».", en: "\"Bonne\" + the word for \"day\"." }] },
    { en: "A friend asks how you are. You are fine.", pre: "", ans: "Ça va bien, merci", post: ". Et toi ?", h: [{ fr: "Reprends les mots de la question : « Ça va ».", en: "Reuse the words of the question: \"Ça va\"." }, { fr: "Ajoute « bien » puis « merci ».", en: "Add \"bien\" then \"merci\"." }] } ],
  rp: { who: { fr: "La commerçante du quartier", en: "The local shopkeeper" },
    title: { fr: "Le matin, chez la commerçante", en: "In the morning, at the shop" },
    setting: { fr: "Il est 8 heures. Tu passes devant la boutique de la commerçante du quartier.", en: "It is 8 a.m. You walk past the local shopkeeper's stall." },
    turns: [
      ["p", "Bonjour, madame ! Ça va ?", "Hello, madam! How are you?"],
      ["b", "Greet her back, say you are fine and ask how she is.", "Bonjour, madame. Ça va...", "Bonjour, madame. Ça va bien, merci. Et vous ?", "Hello, madam. I'm fine, thank you. And you?", ["bonjour madame ça va bien merci et vous", "bonjour ça va bien merci et vous", "ça va bien merci et vous"]],
      ["p", "Ça va, merci. Bonne journée !", "Fine, thank you. Have a good day!"],
      ["b", "Thank her, say goodbye and wish her a good day.", "Merci. Au revoir...", "Merci. Au revoir, madame. Bonne journée !", "Thank you. Goodbye, madam. Have a good day!", ["merci au revoir madame bonne journée", "au revoir madame bonne journée", "merci au revoir bonne journée"]] ] },
  chal: { title: { fr: "Saluer cinq personnes", en: "Greet five people" }, sec: 60,
    list: [
      { fr: "Le matin, une voisine âgée", en: "In the morning, an older neighbour" },
      { fr: "Le soir, en arrivant chez un ami", en: "In the evening, arriving at a friend's" },
      { fr: "Au moment d'aller dormir", en: "When going to bed" },
      { fr: "En sortant d'une boutique à midi", en: "Leaving a shop at noon" },
      { fr: "En croisant une amie", en: "Bumping into a friend" } ] },
  mission: { fr: "Dis « Bonjour, madame » ou « Bonsoir, monsieur » à trois personnes aujourd'hui.", en: "Say \"Bonjour, madame\" or \"Bonsoir, monsieur\" to three people today." }
});

PARTS.push({
  n: 2, bloc: 1,
  title: { fr: "La politesse", en: "Politeness" },
  goals: [
    { fr: "Demander poliment avec « s'il vous plaît »", en: "Ask politely with \"s'il vous plaît\"" },
    { fr: "Remercier et répondre à un merci", en: "Thank someone and answer a thank-you" },
    { fr: "Choisir entre pardon, excusez-moi et désolée", en: "Choose between pardon, excusez-moi and désolée" } ],
  recall: [
    { fr: "« S'il vous plaît » est la forme polie, « s'il te plaît » la forme familière.", en: "\"S'il vous plaît\" is the polite form, \"s'il te plaît\" the informal one." },
    { fr: "Pour répondre à « merci », dis « de rien » ou, plus poli, « je vous en prie ».", en: "To answer \"merci\", say \"de rien\" or, more polite, \"je vous en prie\"." },
    { fr: "Pour demander une chose, il suffit de la nommer puis d'ajouter « s'il vous plaît » : « Un jus, s'il vous plaît. »", en: "To ask for something, just name it then add \"s'il vous plaît\": \"Un jus, s'il vous plaît.\"" } ],
  nuance: {
    fr: "L'anglais a un seul « please » ; le français en a deux : « s'il vous plaît » (poli) et « s'il te plaît » (familier). « Sorry » se traduit selon le cas : « pardon » quand on bouscule quelqu'un ou qu'on veut passer, « excusez-moi » pour attirer l'attention ou interrompre, « désolée » pour exprimer un regret.",
    en: "English has one \"please\"; French has two: \"s'il vous plaît\" (polite) and \"s'il te plaît\" (informal). \"Sorry\" depends on the case: \"pardon\" when you bump into someone or want to pass, \"excusez-moi\" to get attention or interrupt, \"désolée\" to express regret.",
    ex: [["Please (to a stranger)", "S'il vous plaît"], ["Please (to a friend)", "S'il te plaît"], ["Sorry! (you bumped into someone)", "Pardon !"], ["Excuse me, sir (calling a waiter)", "Excusez-moi, monsieur"], ["I'm sorry (regret)", "Désolée"]] },
  sounds: ["s-u-ou"],
  verbs: [],
  phrases: [
    ["S'il vous plaît.", "Please.", "seel voo PLEH", "/sil vu plɛ/"],
    ["S'il te plaît.", "Please (informal).", "seel tuh PLEH", "/sil tə plɛ/"],
    ["Merci beaucoup.", "Thank you very much.", "mehr-see boh-KOO", "/mɛʁsi boku/", "Le p final de « beaucoup » ne se prononce pas."],
    ["De rien.", "You're welcome.", "duh RYAⁿ", "/də ʁjɛ̃/"],
    ["Je vous en prie.", "You're welcome (formal).", "zhuh voo-zahⁿ PREE", "/ʒə vuz‿ɑ̃ pʁi/", "Liaison : vous‿en."],
    ["Excusez-moi.", "Excuse me.", "ex-kew-zay-MWAH", "/ɛkskyze mwa/"],
    ["Pardon.", "Sorry. / Excuse me.", "par-DOHⁿ", "/paʁdɔ̃/"],
    ["Désolée.", "I'm sorry (said by a woman).", "day-zo-LAY", "/dezɔle/", "Le e final marque le féminin, il ne se prononce pas."],
    ["Un jus, s'il vous plaît.", "A juice, please.", "aⁿ ZHEW seel voo PLEH", "/ɛ̃ ʒy sil vu plɛ/"],
    ["De l'eau, s'il vous plaît.", "Some water, please.", "duh LOH seel voo PLEH", "/də lo sil vu plɛ/"],
    ["Oui, merci.", "Yes, thank you.", "wee mehr-SEE", "/wi mɛʁsi/"],
    ["Non, merci.", "No, thank you.", "nohⁿ mehr-SEE", "/nɔ̃ mɛʁsi/"] ],
  build: {
    frames: [
      { fr: "chose + s'il vous plaît", ex: ["Un sac, s'il vous plaît.", "A bag, please."], note: { fr: "Un, une, du, de la : le petit mot devant la chose.", en: "Un, une, du, de la: the small word before the thing." } },
      { fr: "Oui / Non + merci", ex: ["Non, merci.", "No, thank you."], note: { fr: "Toujours poli, même pour refuser.", en: "Always polite, even when refusing." } },
      { fr: "Excusez-moi + madame / monsieur", ex: ["Excusez-moi, monsieur.", "Excuse me, sir."], note: { fr: "Pour appeler quelqu'un ou lui poser une question.", en: "To call someone or ask them a question." } } ],
    tasks: [
      { cue: "Ask a seller for a juice, politely.", tiles: ["Un jus", "Une eau", "s'il vous plaît", "s'il te plaît", "merci"], ans: ["Un jus, s'il vous plaît."], hint: { fr: "Une personne que tu ne connais pas : forme polie.", en: "Someone you don't know: polite form." } },
      { cue: "Call a waiter to get his attention.", tiles: ["Excusez-moi", "Désolée", "monsieur", "madame", "Pardon"], ans: ["Excusez-moi, monsieur."], hint: { fr: "Pour attirer l'attention : « excusez-moi ».", en: "To get attention: \"excusez-moi\"." } },
      { cue: "Ask your friend for some water.", tiles: ["De l'eau", "s'il te plaît", "s'il vous plaît", "Un jus"], ans: ["De l'eau, s'il te plaît."], hint: { fr: "Une amie : forme familière.", en: "A friend: informal form." } },
      { cue: "Now ask for something you want, politely.", free: ["* s'il vous plaît", "un *", "une *", "de l'*", "du *", "de la *"], model: "Un sac, s'il vous plaît." } ] },
  ex: [
    { en: "You bump into someone in the street.", pre: "", ans: "Pardon", post: " !", h: [{ fr: "Un petit accident : un seul mot suffit.", en: "A small accident: one word is enough." }, { fr: "Le mot finit par le son nasal « on ».", en: "The word ends with the nasal sound \"on\"." }] },
    { en: "You call a waiter.", pre: "", ans: "Excusez-moi", post: ", monsieur.", h: [{ fr: "Tu veux attirer son attention.", en: "You want to get his attention." }, { fr: "Le verbe « excuser » + « moi ».", en: "The verb \"excuser\" + \"moi\"." }] },
    { en: "Someone thanks you.", pre: "", ans: "De rien", post: ".", h: [{ fr: "On répond à un merci.", en: "You answer a thank-you." }, { fr: "Deux mots : « de » + le mot pour « nothing ».", en: "Two words: \"de\" + the word for \"nothing\"." }] },
    { en: "You ask your friend for water.", pre: "De l'eau, ", ans: "s'il te plaît", post: ".", h: [{ fr: "Une amie : on dit « tu ».", en: "A friend: you say \"tu\"." }, { fr: "La forme familière de « s'il vous plaît ».", en: "The informal form of \"s'il vous plaît\"." }] },
    { en: "You refuse a bag, politely.", pre: "", ans: "Non, merci", post: ".", h: [{ fr: "Un refus poli.", en: "A polite refusal." }, { fr: "Le contraire de « oui » + le remerciement.", en: "The opposite of \"oui\" + thanks." }] } ],
  rp: { who: { fr: "Le vendeur de la buvette", en: "The drinks seller" },
    title: { fr: "À la buvette", en: "At the drinks stand" },
    setting: { fr: "Il fait chaud. Tu t'arrêtes à une buvette pour acheter à boire.", en: "It is hot. You stop at a drinks stand to buy something to drink." },
    turns: [
      ["p", "Bonjour ! Vous désirez ?", "Hello! What would you like?"],
      ["b", "Greet him and ask for a juice, politely.", "Bonjour. Un jus...", "Bonjour. Un jus, s'il vous plaît.", "Hello. A juice, please.", ["bonjour un jus s'il vous plaît", "un jus s'il vous plaît"]],
      ["p", "Voilà.", "Here you are."],
      ["b", "Thank him very much.", "Merci...", "Merci beaucoup.", "Thank you very much.", ["merci beaucoup", "merci"]],
      ["p", "Je vous en prie. Autre chose ?", "You're welcome. Anything else?"],
      ["b", "Say no thank you, and goodbye.", "Non, merci...", "Non, merci. Au revoir !", "No, thank you. Goodbye!", ["non merci au revoir", "non merci"]] ] },
  chal: { title: { fr: "Six formules de politesse", en: "Six polite phrases" }, sec: 60,
    list: [
      { fr: "Demander une chose avec « s'il vous plaît »", en: "Ask for something with \"s'il vous plaît\"" },
      { fr: "Demander à une amie avec « s'il te plaît »", en: "Ask a friend with \"s'il te plaît\"" },
      { fr: "Remercier : « merci beaucoup »", en: "Thank: \"merci beaucoup\"" },
      { fr: "Répondre à un merci", en: "Answer a thank-you" },
      { fr: "Attirer l'attention : « excusez-moi »", en: "Get attention: \"excusez-moi\"" },
      { fr: "Exprimer un regret : « désolée »", en: "Express regret: \"désolée\"" } ] },
  mission: { fr: "Dis « Merci beaucoup » et « Excusez-moi » à de vraies personnes aujourd'hui.", en: "Say \"Merci beaucoup\" and \"Excusez-moi\" to real people today." }
});

PARTS.push({
  n: 3, bloc: 1,
  title: { fr: "L'alphabet et épeler", en: "The alphabet and spelling" },
  goals: [
    { fr: "Dire les 26 lettres", en: "Say the 26 letters" },
    { fr: "Épeler ton nom", en: "Spell your name" },
    { fr: "Demander comment un mot s'écrit", en: "Ask how a word is spelled" } ],
  recall: [
    { fr: "L'alphabet français a 26 lettres, comme l'anglais, mais beaucoup de lettres ont un autre nom.", en: "The French alphabet has 26 letters, like English, but many letters have a different name." },
    { fr: "Pour demander l'orthographe d'un mot : « Comment ça s'écrit ? ». Pour répondre : « Ça s'écrit... » suivi des lettres.", en: "To ask how a word is spelled: \"Comment ça s'écrit ?\". To answer: \"Ça s'écrit...\" followed by the letters." },
    { fr: "Pour un accent, on nomme la lettre puis l'accent : « E accent aigu » pour é.", en: "For an accent, name the letter then the accent: \"E accent aigu\" for é." } ],
  nuance: {
    fr: "G se dit « zhay » et J se dit « zhee » : c'est l'inverse de l'anglais. La lettre E se dit « euh » ; la lettre I se dit « ee ». Pour une lettre doublée, l'anglais dit « double S », le français dit « deux S ».",
    en: "G is said \"zhay\" and J is said \"zhee\": the opposite of English. The letter E is said \"euh\", and the letter I is said \"ee\". For a double letter, English says \"double S\", French says \"deux S\".",
    ex: [["How do you spell it?", "Comment ça s'écrit ?"], ["Double L", "Deux L"], ["E with an acute accent", "E accent aigu"]] },
  sounds: ["s-r"],
  alphabet: true,
  verbs: [],
  phrases: [
    ["A, B, C, D, E", "A, B, C, D, E", "ah, bay, say, day, uh", "/a be se de ə/"],
    ["F, G, H, I, J", "F, G, H, I, J", "ef, zhay, ahsh, ee, zhee", "/ɛf ʒe aʃ i ʒi/"],
    ["K, L, M, N, O", "K, L, M, N, O", "kah, el, em, en, oh", "/ka ɛl ɛm ɛn o/"],
    ["P, Q, R, S, T", "P, Q, R, S, T", "pay, kew, ehr, es, tay", "/pe ky ɛʁ ɛs te/"],
    ["U, V, W, X, Y, Z", "U, V, W, X, Y, Z", "ew, vay, doo-bluh-VAY, eeks, ee-GREK, zed", "/y ve dubləve iks iɡʁɛk zɛd/"],
    ["Comment ça s'écrit ?", "How do you spell it?", "ko-mahⁿ sa say-KREE", "/kɔmɑ̃ sa sekʁi/"],
    ["Ça s'écrit B, U, S, H, R, O, H.", "It's spelled B, U, S, H, R, O, H.", "sa say-kree bay ew es ahsh ehr oh AHSH", "/sa sekʁi be y ɛs aʃ ɛʁ o aʃ/"],
    ["Vous pouvez épeler, s'il vous plaît ?", "Can you spell it, please?", "voo poo-vay-zay-puh-LAY seel voo PLEH", "/vu puvez‿epəle sil vu plɛ/"],
    ["E accent aigu.", "E with an acute accent.", "uh ak-sahⁿ-tay-GEW", "/ə aksɑ̃t‿eɡy/"],
    ["Deux S.", "Double S.", "dur ES", "/dø ɛs/"] ],
  build: {
    frames: [
      { fr: "Ça s'écrit + lettres", ex: ["Ça s'écrit M, A, R, I, A, M.", "It's spelled M, A, R, I, A, M."], note: { fr: "Fais une petite pause entre chaque lettre.", en: "Pause slightly between letters." } },
      { fr: "lettre + accent aigu / accent grave / accent circonflexe", ex: ["B, E accent aigu, N, I, N.", "B, E with an acute accent, N, I, N."], note: { fr: "é = accent aigu, è = accent grave, ê = accent circonflexe.", en: "é = acute, è = grave, ê = circumflex." } },
      { fr: "deux + lettre", ex: ["Deux L.", "Double L."], note: { fr: "Jamais « double » en français.", en: "Never \"double\" in French." } } ],
    tasks: [
      { cue: "Spell your name.", tiles: ["Ça s'écrit", "B", "U", "S", "H", "R", "O", "H", "J"], ans: ["Ça s'écrit B, U, S, H, R, O, H."], hint: { fr: "B-U-S-H-R-O-H, dans l'ordre.", en: "B-U-S-H-R-O-H, in order." } },
      { cue: "Ask how a word is spelled.", tiles: ["Comment", "ça", "s'écrit", "s'appelle", "?"], ans: ["Comment ça s'écrit ?"], hint: { fr: "« Écrire » veut dire « to write ».", en: "\"Écrire\" means \"to write\"." } },
      { cue: "Say « double S » in French.", tiles: ["Deux", "Double", "S"], ans: ["Deux S."], hint: { fr: "Le français compte les lettres.", en: "French counts the letters." } },
      { cue: "Now spell a word or name of your choice.", free: ["ça s'écrit *"], model: "Ça s'écrit M, A, R, I, A, M." } ] },
  ex: [
    { en: "Ask how a name is spelled.", pre: "Comment ça ", ans: "s'écrit", post: " ?", h: [{ fr: "Le verbe « écrire », avec « se ».", en: "The verb \"écrire\", with \"se\"." }, { fr: "s' + écrit", en: "s' + écrit" }] },
    { en: "Say the name of the letter G.", pre: "La lettre G se dit « ", ans: "gé", post: " ».", h: [{ fr: "C'est l'inverse de l'anglais.", en: "It's the opposite of English." }, { fr: "Elle se prononce comme le début de « je ».", en: "It sounds like the start of \"je\"." }] },
    { en: "Say « double L » in French.", pre: "", ans: "deux", post: " L", h: [{ fr: "On ne dit pas « double ».", en: "You don't say \"double\"." }, { fr: "Le nombre 2.", en: "The number 2." }] },
    { en: "Spell Bénin: the second letter has an accent.", pre: "B, E accent ", ans: "aigu", post: ", N, I, N.", h: [{ fr: "é : l'accent monte vers la droite.", en: "é: the accent rises to the right." }, { fr: "Le contraire de « grave ».", en: "The opposite of \"grave\"." }] } ],
  rp: { who: { fr: "L'agent Mobile Money", en: "The Mobile Money agent" },
    title: { fr: "Chez l'agent Mobile Money", en: "At the Mobile Money agent" },
    setting: { fr: "L'agent doit noter ton nom pour une opération.", en: "The agent needs to write down your name for a transaction." },
    turns: [
      ["p", "Votre nom, s'il vous plaît ?", "Your name, please?"],
      ["b", "Give your name.", "Bush...", "Bushroh.", "Bushroh.", ["bushroh", "je m'appelle bushroh"]],
      ["p", "Comment ça s'écrit ?", "How do you spell it?"],
      ["b", "Spell your name.", "B, U...", "B, U, S, H, R, O, H.", "B, U, S, H, R, O, H.", ["b u s h r o h", "bé u esse ache erre o ache", "ça s'écrit b u s h r o h"]],
      ["p", "B, U, S, H, R, O, H. C'est ça ?", "B, U, S, H, R, O, H. Is that right?"],
      ["b", "Say yes, that's right, and thank him.", "Oui, c'est...", "Oui, c'est ça. Merci !", "Yes, that's right. Thank you!", ["oui c'est ça merci", "oui c'est ça"]] ] },
  chal: { title: { fr: "Épeler trois mots", en: "Spell three words" }, sec: 60,
    list: [
      { fr: "Épeler ton nom", en: "Spell your name" },
      { fr: "Épeler le nom d'une amie", en: "Spell a friend's name" },
      { fr: "Épeler une ville : Cotonou ou Porto-Novo", en: "Spell a city: Cotonou or Porto-Novo" } ] },
  mission: { fr: "Épelle ton nom à quelqu'un aujourd'hui, dans une boutique ou chez un agent.", en: "Spell your name to someone today, in a shop or at an agent's." }
});

PARTS.push({
  n: 4, bloc: 1,
  title: { fr: "Se présenter", en: "Introducing yourself" },
  goals: [
    { fr: "Dire ton nom et demander celui de l'autre", en: "Say your name and ask the other person's" },
    { fr: "Dire d'où tu viens et ta nationalité", en: "Say where you come from and your nationality" },
    { fr: "Dire où tu habites", en: "Say where you live" } ],
  recall: [
    { fr: "Trois verbes suffisent pour te présenter : « je m'appelle », « je viens de », « j'habite ». Et « je suis » pour ta nationalité.", en: "Three verbs are enough to introduce yourself: \"je m'appelle\", \"je viens de\", \"j'habite\". And \"je suis\" for your nationality." },
    { fr: "Devant une voyelle ou un h muet, « je » devient « j' » : j'habite, j'apprends.", en: "Before a vowel or a silent h, \"je\" becomes \"j'\": j'habite, j'apprends." },
    { fr: "Pour un pays masculin, on dit « du » et « au » : je viens du Nigeria, j'habite au Bénin. Pour un pays féminin : de la et en.", en: "For a masculine country, say \"du\" and \"au\": je viens du Nigeria, j'habite au Bénin. For a feminine country: de la and en." } ],
  nuance: {
    fr: "Les nationalités s'écrivent en minuscule et s'accordent au féminin : « je suis nigériane », alors que l'anglais écrit « I am Nigerian » avec une majuscule et sans changement. « Moi, c'est Bushroh » n'a pas d'équivalent direct en anglais : c'est la façon familière de dire son nom.",
    en: "Nationalities are written in lower case and take a feminine form: \"je suis nigériane\", whereas English writes \"I am Nigerian\" with a capital and no change. \"Moi, c'est Bushroh\" has no direct English equivalent: it's the casual way to say your name.",
    ex: [["I am Nigerian (woman)", "Je suis nigériane"], ["I am Nigerian (man)", "Je suis nigérian"], ["I'm Bushroh (casual)", "Moi, c'est Bushroh"]] },
  sounds: ["s-liaison", "s-nasales"],
  verbs: ["être", "venir", "habiter"],
  phrases: [
    ["Je m'appelle Bushroh.", "My name is Bushroh.", "zhuh ma-pell boo-SHROH", "/ʒə mapɛl buʃʁo/"],
    ["Moi, c'est Bushroh.", "I'm Bushroh.", "mwa seh boo-SHROH", "/mwa sɛ buʃʁo/"],
    ["Je viens du Nigeria.", "I come from Nigeria.", "zhuh vyaⁿ dew nee-zhay-RYAH", "/ʒə vjɛ̃ dy niʒeʁja/"],
    ["Je suis nigériane.", "I am Nigerian.", "zhuh swee nee-zhay-RYAN", "/ʒə sɥi niʒeʁjan/", "Nigériane prend un e final parce que tu es une femme."],
    ["J'habite au Bénin.", "I live in Benin.", "zha-bee-toh bay-NAⁿ", "/ʒabit‿o benɛ̃/", "Le h ne se prononce pas : je + habite = j'habite."],
    ["Enchantée.", "Nice to meet you.", "ahⁿ-shahⁿ-TAY", "/ɑ̃ʃɑ̃te/", "Un homme écrit « enchanté » : même prononciation."],
    ["Et vous ?", "And you?", "ay VOO", "/e vu/"],
    ["Vous vous appelez comment ?", "What's your name?", "voo voo-za-play ko-MAHⁿ", "/vu vuz‿aple kɔmɑ̃/", "Liaison : vous‿appelez."] ],
  build: {
    frames: [
      { fr: "Je m'appelle + prénom", ex: ["Je m'appelle Bushroh.", "My name is Bushroh."], note: { fr: "Ou, plus familier : « Moi, c'est... ».", en: "Or, more casual: \"Moi, c'est...\"." } },
      { fr: "Je viens + du (pays masculin) / de la (pays féminin) / d' (voyelle) + pays", ex: ["Je viens du Nigeria.", "I come from Nigeria."], note: { fr: "du Nigeria, du Ghana, de la Côte d'Ivoire, d'Angleterre.", en: "du Nigeria, du Ghana, de la Côte d'Ivoire, d'Angleterre." } },
      { fr: "J'habite + à (ville) / au (pays masculin) / en (pays féminin)", ex: ["J'habite au Bénin.", "I live in Benin."], note: { fr: "à Cotonou, au Bénin, en France : l'anglais dit « in » dans les trois cas.", en: "à Cotonou, au Bénin, en France: English says \"in\" in all three cases." } },
      { fr: "Je suis + nationalité (sans article)", ex: ["Je suis nigériane.", "I am Nigerian."], note: { fr: "Au féminin : nigériane, béninoise, ghanéenne.", en: "Feminine: nigériane, béninoise, ghanéenne." } } ],
    tasks: [
      { cue: "Say where you come from.", tiles: ["Je viens", "du", "de la", "au", "Nigeria"], ans: ["Je viens du Nigeria."], hint: { fr: "Le Nigeria est un pays masculin.", en: "Nigeria is a masculine country." } },
      { cue: "Say where you live.", tiles: ["J'habite", "au", "en", "à", "Bénin"], ans: ["J'habite au Bénin."], hint: { fr: "Le Bénin est masculin : « au ».", en: "Benin is masculine: \"au\"." } },
      { cue: "Say your nationality.", tiles: ["Je suis", "une", "nigériane", "nigérian", "Nigériane"], ans: ["Je suis nigériane."], hint: { fr: "Pas d'article, minuscule, forme féminine.", en: "No article, lower case, feminine form." } },
      { cue: "Introduce a friend: her name is Mariam and she lives in Cotonou.", tiles: ["Elle s'appelle", "Mariam", "Elle habite", "à", "au", "Cotonou"], ans: ["Elle s'appelle Mariam. Elle habite à Cotonou."], hint: { fr: "Une ville : « à ».", en: "A city: \"à\"." } },
      { cue: "Now introduce yourself in your own words.", free: ["je m'appelle *", "moi c'est *", "bonjour je m'appelle *"], model: "Je m'appelle Bushroh. Je viens du Nigeria. J'habite au Bénin." } ] },
  ex: [
    { en: "I come from Nigeria.", pre: "Je ", ans: "viens", post: " du Nigeria.", verb: "venir", h: [{ fr: "Le verbe « venir » au présent, avec « je ».", en: "The verb \"venir\" in the present, with \"je\"." }, { fr: "Forme irrégulière : elle commence par « vi ».", en: "Irregular form: it starts with \"vi\"." }] },
    { en: "I live in Benin.", pre: "J'habite ", ans: "au", post: " Bénin.", h: [{ fr: "Le Bénin est un pays masculin.", en: "Benin is a masculine country." }, { fr: "à + le = ...", en: "à + le = ..." }] },
    { en: "I am Nigerian (you are a woman).", pre: "Je suis ", ans: "nigériane", post: ".", h: [{ fr: "Minuscule, sans article.", en: "Lower case, no article." }, { fr: "Forme féminine : ajoute un e.", en: "Feminine form: add an e." }] },
    { en: "I am at the market.", pre: "Je ", ans: "suis", post: " au marché.", verb: "être", h: [{ fr: "Le verbe « être » avec « je ».", en: "The verb \"être\" with \"je\"." }, { fr: "Forme irrégulière qui commence par « su ».", en: "Irregular form that starts with \"su\"." }] },
    { en: "I live in Cotonou (a city).", pre: "J'habite ", ans: "à", post: " Cotonou.", h: [{ fr: "Devant une ville, pas d'article.", en: "Before a city, no article." }, { fr: "Une seule lettre avec un accent.", en: "A single letter with an accent." }] } ],
  rp: { who: { fr: "Rodrigue, à une fête de quartier", en: "Rodrigue, at a neighbourhood party" },
    title: { fr: "Une fête de quartier", en: "A neighbourhood party" },
    setting: { fr: "À une fête du quartier, un homme vient vers toi.", en: "At a neighbourhood party, a man comes up to you." },
    turns: [
      ["p", "Bonsoir ! Moi, c'est Rodrigue. Et vous ?", "Good evening! I'm Rodrigue. And you?"],
      ["b", "Greet him, give your name and say nice to meet you.", "Bonsoir. Je m'appelle...", "Bonsoir. Je m'appelle Bushroh. Enchantée.", "Good evening. My name is Bushroh. Nice to meet you.", ["bonsoir je m'appelle bushroh enchantée", "bonsoir moi c'est bushroh enchantée", "je m'appelle bushroh enchantée", "bonsoir je m'appelle bushroh"]],
      ["p", "Enchanté. Vous venez d'où ?", "Nice to meet you. Where do you come from?"],
      ["b", "Say you come from Nigeria and that you are Nigerian.", "Je viens du...", "Je viens du Nigeria. Je suis nigériane.", "I come from Nigeria. I am Nigerian.", ["je viens du nigeria je suis nigériane", "je viens du nigeria"]],
      ["p", "Et vous habitez ici ?", "And do you live here?"],
      ["b", "Say yes, you live in Benin.", "Oui, j'habite...", "Oui, j'habite au Bénin.", "Yes, I live in Benin.", ["oui j'habite au bénin", "j'habite au bénin"]] ] },
  chal: { title: { fr: "Te présenter en 30 secondes", en: "Introduce yourself in 30 seconds" }, sec: 30,
    list: [
      { fr: "Ton nom", en: "Your name" }, { fr: "Ton origine", en: "Where you come from" },
      { fr: "Ta nationalité", en: "Your nationality" }, { fr: "Le pays où tu habites", en: "The country where you live" } ] },
  mission: { fr: "Présente-toi à une personne que tu ne connais pas encore.", en: "Introduce yourself to someone you don't know yet." }
});

PARTS.push({
  n: 5, bloc: 1,
  title: { fr: "Langues et métier", en: "Languages and job" },
  goals: [
    { fr: "Dire les langues que tu parles", en: "Say which languages you speak" },
    { fr: "Dire ton métier", en: "Say what you do for a living" },
    { fr: "Expliquer pourquoi tu apprends le français", en: "Explain why you are learning French" } ],
  recall: [
    { fr: "Pour les langues : « je parle » + la langue, en minuscule. « Un peu » se place avant la langue : je parle un peu français.", en: "For languages: \"je parle\" + the language, in lower case. \"Un peu\" goes before the language: je parle un peu français." },
    { fr: "Pour un métier : « je suis » + le métier, sans article. Pour un domaine : « je travaille dans » + le domaine.", en: "For a job: \"je suis\" + the job, with no article. For a field: \"je travaille dans\" + the field." },
    { fr: "« Parce que » introduit une raison : j'apprends le français parce que je vis au Bénin.", en: "\"Parce que\" introduces a reason: j'apprends le français parce que je vis au Bénin." } ],
  nuance: {
    fr: "Pas d'article devant un métier : « Je suis créatrice de contenu » pour « I am a content creator ». Les langues s'écrivent en minuscule : anglais, yoruba, français. Et « un peu » se place avant la langue : « je parle un peu français ».",
    en: "No article before a job: \"Je suis créatrice de contenu\" for \"I am a content creator\". Languages are written in lower case: anglais, yoruba, français. And \"un peu\" goes before the language: \"je parle un peu français\".",
    ex: [["I am a content creator", "Je suis créatrice de contenu"], ["I speak English", "Je parle anglais"], ["I speak a little French", "Je parle un peu français"]] },
  sounds: ["s-nasales", "s-gn-ill"],
  verbs: ["parler", "travailler", "apprendre"],
  phrases: [
    ["Je parle anglais et yoruba.", "I speak English and Yoruba.", "zhuh parl ahⁿ-GLEH ay yo-roo-BAH", "/ʒə paʁl ɑ̃ɡlɛ e jɔʁuba/", "« et » se dit « ay » : le t ne se prononce jamais."],
    ["Je parle un peu français.", "I speak a little French.", "zhuh parl aⁿ pur frahⁿ-SEH", "/ʒə paʁl ɛ̃ pø fʁɑ̃sɛ/"],
    ["Je ne parle pas bien français.", "I don't speak French well.", "zhuhn parl pah byaⁿ frahⁿ-SEH", "/ʒən paʁl pa bjɛ̃ fʁɑ̃sɛ/"],
    ["Vous parlez anglais ?", "Do you speak English?", "voo par-lay ahⁿ-GLEH", "/vu paʁle ɑ̃ɡlɛ/"],
    ["Je suis créatrice de contenu.", "I am a content creator.", "zhuh swee kray-a-treess duh kohⁿt-NEW", "/ʒə sɥi kʁeatʁis də kɔ̃tny/", "Pas d'article devant un métier."],
    ["Je travaille dans la stratégie de marque.", "I work in brand strategy.", "zhuh tra-vye dahⁿ la stra-tay-zhee duh MARK", "/ʒə tʁavaj dɑ̃ la stʁateʒi də maʁk/"],
    ["Je travaille avec des marques.", "I work with brands.", "zhuh tra-vye a-vek day MARK", "/ʒə tʁavaj avɛk de maʁk/"],
    ["J'apprends le français.", "I am learning French.", "zha-prahⁿ luh frahⁿ-SEH", "/ʒapʁɑ̃ lə fʁɑ̃sɛ/"],
    ["J'apprends le français parce que je vis au Bénin.", "I'm learning French because I live in Benin.", "zha-prahⁿ luh frahⁿ-SEH pars-kuh zhuh vee-zoh bay-NAⁿ", "/ʒapʁɑ̃ lə fʁɑ̃sɛ paʁskə ʒə viz‿o benɛ̃/"] ],
  build: {
    frames: [
      { fr: "Je parle + langue + et + langue", ex: ["Je parle anglais et yoruba.", "I speak English and Yoruba."], note: { fr: "Langues en minuscule.", en: "Languages in lower case." } },
      { fr: "Je suis + métier (sans article)", ex: ["Je suis créatrice de contenu.", "I am a content creator."], note: { fr: "Jamais « je suis une créatrice ».", en: "Never \"je suis une créatrice\"." } },
      { fr: "Je travaille dans + domaine / avec + qui", ex: ["Je travaille avec des marques.", "I work with brands."], note: { fr: "« dans » pour un domaine, « avec » pour des personnes ou des clients.", en: "\"dans\" for a field, \"avec\" for people or clients." } },
      { fr: "J'apprends le français parce que + raison", ex: ["J'apprends le français parce que je vis au Bénin.", "I'm learning French because I live in Benin."], note: { fr: "« Parce que » = because.", en: "\"Parce que\" = because." } } ],
    tasks: [
      { cue: "Say you speak English and Yoruba.", tiles: ["Je parle", "anglais", "Anglais", "et", "yoruba"], ans: ["Je parle anglais et yoruba."], hint: { fr: "Langues en minuscule.", en: "Languages in lower case." } },
      { cue: "Say you are a content creator.", tiles: ["Je suis", "une", "créatrice", "de contenu"], ans: ["Je suis créatrice de contenu."], hint: { fr: "Pas d'article devant le métier.", en: "No article before the job." } },
      { cue: "Say you speak a little French.", tiles: ["Je parle", "un peu", "français", "peu"], ans: ["Je parle un peu français."], hint: { fr: "« Un peu » avant la langue.", en: "\"Un peu\" before the language." } },
      { cue: "Now say your job and why you are learning French.", free: ["je suis *", "je travaille *", "j'apprends le français *"], model: "Je travaille dans la stratégie de marque. J'apprends le français parce que je vis au Bénin." } ] },
  ex: [
    { en: "I speak a little French.", pre: "Je ", ans: "parle", post: " un peu français.", verb: "parler", h: [{ fr: "Le verbe « parler » avec « je ».", en: "The verb \"parler\" with \"je\"." }, { fr: "Radical « parl- », terminaison « -e ».", en: "Stem \"parl-\", ending \"-e\"." }] },
    { en: "I'm a content creator.", pre: "Je suis ", ans: "créatrice", post: " de contenu.", h: [{ fr: "Pas d'article devant le métier.", en: "No article before the job." }, { fr: "Forme féminine de « créateur ».", en: "Feminine form of \"créateur\"." }] },
    { en: "Do you speak English?", pre: "Vous ", ans: "parlez", post: " anglais ?", verb: "parler", h: [{ fr: "Le verbe « parler » avec « vous ».", en: "The verb \"parler\" with \"vous\"." }, { fr: "Terminaison « -ez ».", en: "Ending \"-ez\"." }] },
    { en: "I work with brands.", pre: "Je ", ans: "travaille", post: " avec des marques.", h: [{ fr: "Le verbe « travailler » avec « je ».", en: "The verb \"travailler\" with \"je\"." }, { fr: "Radical « travaill- », terminaison « -e ».", en: "Stem \"travaill-\", ending \"-e\"." }] },
    { en: "I'm learning French because I live in Benin.", pre: "J'apprends le français ", ans: "parce que", post: " je vis au Bénin.", h: [{ fr: "Le mot pour « because ».", en: "The word for \"because\"." }, { fr: "Deux mots : parce + que.", en: "Two words: parce + que." }] } ],
  rp: { who: { fr: "Un client potentiel", en: "A potential client" },
    title: { fr: "Rendez-vous avec un client", en: "Meeting a client" },
    setting: { fr: "Tu rencontres un client qui veut travailler avec toi.", en: "You meet a client who wants to work with you." },
    turns: [
      ["p", "Bonjour, madame. Vous travaillez dans quoi ?", "Hello, madam. What field do you work in?"],
      ["b", "Say you work in brand strategy and that you are also a content creator.", "Je travaille dans...", "Je travaille dans la stratégie de marque. Je suis aussi créatrice de contenu.", "I work in brand strategy. I am also a content creator.", ["je travaille dans la stratégie de marque je suis aussi créatrice de contenu", "je travaille dans la stratégie de marque", "je suis créatrice de contenu"]],
      ["p", "Très bien ! Vous parlez français ?", "Very good! Do you speak French?"],
      ["b", "Say a little: you speak English and Yoruba, and you are learning French.", "Un peu. Je parle...", "Un peu. Je parle anglais et yoruba. J'apprends le français.", "A little. I speak English and Yoruba. I am learning French.", ["un peu je parle anglais et yoruba j'apprends le français", "un peu je parle anglais et yoruba", "un peu j'apprends le français"]],
      ["p", "Pourquoi le français ?", "Why French?"],
      ["b", "Say because you live in Benin.", "Parce que...", "Parce que je vis au Bénin.", "Because I live in Benin.", ["parce que je vis au bénin", "parce que j'habite au bénin"]] ] },
  chal: { title: { fr: "Te présenter en 45 secondes", en: "Introduce yourself in 45 seconds" }, sec: 45,
    list: [
      { fr: "Ton nom", en: "Your name" }, { fr: "Ton origine", en: "Where you come from" },
      { fr: "Le pays où tu habites", en: "The country where you live" }, { fr: "Ta nationalité", en: "Your nationality" },
      { fr: "Tes langues", en: "Your languages" }, { fr: "Ton métier", en: "Your job" },
      { fr: "Pourquoi tu apprends le français", en: "Why you are learning French" } ] },
  mission: { fr: "Dis « J'apprends le français » à quelqu'un aujourd'hui : il parlera plus lentement.", en: "Tell someone today \"J'apprends le français\": they will speak more slowly." }
});

PARTS.push({
  n: 6, bloc: 1, bilan: true,
  title: { fr: "Bilan oral 1", en: "Speaking review 1" },
  goals: [
    { fr: "Enchaîner salutations, présentation et prise de congé", en: "Link greetings, introduction and goodbye" },
    { fr: "Épeler ton nom sans hésiter", en: "Spell your name without hesitating" } ],
  recall: [
    { fr: "Pas de contenu nouveau : tu reprends tout le bloc 1 à l'oral.", en: "No new content: you go over all of block 1 out loud." },
    { fr: "Une conversation type : saluer, se présenter, épeler son nom, dire ses langues et son métier, puis partir poliment.", en: "A typical conversation: greet, introduce yourself, spell your name, say your languages and job, then leave politely." } ],
  quiz: [
    { q: { fr: "Il est 20 h. Tu quittes une voisine. Tu dis :", en: "It's 8 p.m. You leave a neighbour. You say:" }, opts: ["Bonne soirée !", "Bonne nuit !", "Bonjour !"], a: 0, why: { fr: "« Bonne nuit » se dit seulement au coucher.", en: "\"Bonne nuit\" is only said at bedtime." } },
    { q: { fr: "« Please » à une amie :", en: "\"Please\" to a friend:" }, opts: ["S'il vous plaît", "S'il te plaît", "Merci"], a: 1, why: { fr: "Avec une amie, forme familière.", en: "With a friend, informal form." } },
    { q: { fr: "La lettre J se dit :", en: "The letter J is said:" }, opts: ["zhay", "zhee", "djay"], a: 1, why: { fr: "G = zhay, J = zhee : l'inverse de l'anglais.", en: "G = zhay, J = zhee: the opposite of English." } },
    { q: { fr: "« I am Nigerian » (une femme) :", en: "\"I am Nigerian\" (a woman):" }, opts: ["Je suis une Nigériane.", "Je suis nigériane.", "Je suis Nigérian."], a: 1, why: { fr: "Minuscule, sans article, forme féminine.", en: "Lower case, no article, feminine form." } },
    { q: { fr: "« I am a content creator » :", en: "\"I am a content creator\":" }, opts: ["Je suis une créatrice de contenu.", "Je suis créatrice de contenu."], a: 1, why: { fr: "Pas d'article devant un métier.", en: "No article before a job." } } ],
  rp: { who: { fr: "Une personne inconnue", en: "A stranger" },
    title: { fr: "Premier contact complet", en: "A complete first contact" },
    setting: { fr: "Une personne te salue à la sortie d'une boutique et engage la conversation.", en: "Someone greets you outside a shop and starts a conversation." },
    turns: [
      ["p", "Bonjour ! Ça va ?", "Hello! How are you?"],
      ["b", "Greet back, say you are fine and ask how they are.", "Bonjour. Ça va bien...", "Bonjour. Ça va bien, merci. Et vous ?", "Hello. I'm fine, thank you. And you?", ["bonjour ça va bien merci et vous", "ça va bien merci et vous"]],
      ["p", "Très bien, merci. Vous vous appelez comment ?", "Very well, thank you. What's your name?"],
      ["b", "Give your name.", "Je m'appelle...", "Je m'appelle Bushroh.", "My name is Bushroh.", ["je m'appelle bushroh", "moi c'est bushroh"]],
      ["p", "Comment ça s'écrit ?", "How do you spell it?"],
      ["b", "Spell your name.", "B, U...", "B, U, S, H, R, O, H.", "B, U, S, H, R, O, H.", ["b u s h r o h", "ça s'écrit b u s h r o h"]],
      ["p", "Vous venez d'où ?", "Where do you come from?"],
      ["b", "Say you come from Nigeria and you live in Benin.", "Je viens du...", "Je viens du Nigeria. J'habite au Bénin.", "I come from Nigeria. I live in Benin.", ["je viens du nigeria j'habite au bénin", "je viens du nigeria"]],
      ["p", "Vous parlez bien français ! Vous travaillez ?", "You speak French well! Do you work?"],
      ["b", "Thank them; say you are a content creator and you are learning French.", "Merci ! Je suis...", "Merci ! Je suis créatrice de contenu. J'apprends le français.", "Thank you! I am a content creator. I am learning French.", ["merci je suis créatrice de contenu j'apprends le français", "je suis créatrice de contenu j'apprends le français", "je suis créatrice de contenu"]],
      ["p", "Bravo ! Bonne journée !", "Well done! Have a good day!"],
      ["b", "Thank them and say goodbye.", "Merci. Au revoir...", "Merci. Au revoir, bonne journée !", "Thank you. Goodbye, have a good day!", ["merci au revoir bonne journée", "au revoir bonne journée", "merci au revoir"]] ] },
  chal: { title: { fr: "Une minute pour te présenter", en: "One minute to introduce yourself" }, sec: 60,
    list: [
      { fr: "Saluer", en: "Greet" }, { fr: "Dire ton nom et l'épeler", en: "Say your name and spell it" },
      { fr: "Origine, nationalité et pays où tu habites", en: "Origin, nationality and country where you live" },
      { fr: "Langues et métier", en: "Languages and job" }, { fr: "Partir poliment", en: "Leave politely" } ] },
  mission: { fr: "Fais ta présentation complète à une vraie personne, du bonjour à l'au revoir.", en: "Give your full introduction to a real person, from hello to goodbye." }
});
