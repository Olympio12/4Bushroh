/* ==========================================================================
   BLOC 2 - Faire connaissance et se faire comprendre (parties 7 à 12)
   Formats : voir bloc1.js
   ========================================================================== */
window.PARTS = window.PARTS || [];

PARTS.push({
  n: 7, bloc: 2,
  title: { fr: "Poser des questions avec « vous »", en: "Asking questions with \"vous\"" },
  goals: [
    { fr: "Demander le nom, l'origine et le lieu de vie", en: "Ask someone's name, origin and where they live" },
    { fr: "Faire monter la voix pour poser une question", en: "Raise your voice to ask a question" },
    { fr: "Vouvoyer une personne que tu connais peu", en: "Use \"vous\" with someone you hardly know" } ],
  recall: [
    { fr: "À l'oral, la question la plus simple garde l'ordre de la phrase et la voix monte à la fin : « Vous parlez anglais ? ».", en: "In speech, the simplest question keeps the sentence order and the voice rises at the end: \"Vous parlez anglais ?\"." },
    { fr: "Avec « vous », le verbe finit presque toujours par « -ez » : vous parlez, vous habitez, vous venez.", en: "With \"vous\", the verb almost always ends in \"-ez\": vous parlez, vous habitez, vous venez." },
    { fr: "Le mot interrogatif peut venir à la fin : « Vous habitez où ? », « Vous vous appelez comment ? ».", en: "The question word can come at the end: \"Vous habitez où ?\", \"Vous vous appelez comment ?\"." } ],
  nuance: {
    fr: "En anglais, « you » sert pour tout le monde. En français, on choisit : « tu » pour une personne proche (amie, enfant, membre de la famille), « vous » pour une personne qu'on respecte ou qu'on connaît peu. Pour plusieurs personnes, c'est toujours « vous ». Autre différence : la question se passe du « do » anglais. « Where do you come from? » devient « Vous venez d'où ? ».",
    en: "In English, \"you\" works for everyone. In French, you choose: \"tu\" for someone close (a friend, a child, a family member), \"vous\" for someone you respect or hardly know, and always \"vous\" for several people. Another difference: the question has no English \"do\". \"Where do you come from?\" becomes \"Vous venez d'où ?\".",
    ex: [["Where do you come from? (to a stranger)", "Vous venez d'où ?"], ["Where do you come from? (to a friend)", "Tu viens d'où ?"], ["Do you speak English? (to two people)", "Vous parlez anglais ?"]] },
  sounds: ["s-intonation", "s-liaison"],
  verbs: ["venir", "habiter", "parler", "être"],
  phrases: [
    ["Vous vous appelez comment ?", "What's your name?", "voo voo-za-play ko-MAHⁿ", "/vu vuz‿aple kɔmɑ̃/"],
    ["Vous venez d'où ?", "Where do you come from?", "voo vuh-nay DOO", "/vu vəne du/"],
    ["Vous habitez où ?", "Where do you live?", "voo-za-bee-tay OO", "/vuz‿abite u/", "Liaison : vous‿habitez."],
    ["Vous parlez anglais ?", "Do you speak English?", "voo par-lay ahⁿ-GLEH", "/vu paʁle ɑ̃ɡlɛ/"],
    ["Vous êtes béninoise ?", "Are you Beninese? (to a woman)", "voo-zet bay-nee-NWAHZ", "/vuz‿ɛt beninwaz/"],
    ["Vous êtes d'ici ?", "Are you from here?", "voo-zet dee-SEE", "/vuz‿ɛt disi/"],
    ["Vous travaillez ?", "Do you work?", "voo tra-va-YAY", "/vu tʁavaje/"],
    ["Et vous ?", "And you?", "ay VOO", "/e vu/"],
    ["Enchantée de vous connaître.", "Nice to meet you.", "ahⁿ-shahⁿ-tay duh voo ko-NETR", "/ɑ̃ʃɑ̃te də vu kɔnɛtʁ/"] ],
  build: {
    frames: [
      { fr: "Vous + verbe en -ez + mot interrogatif (où, comment)", ex: ["Vous habitez où ?", "Where do you live?"], note: { fr: "La voix monte sur le dernier mot.", en: "Your voice rises on the last word." } },
      { fr: "Vous + verbe en -ez + complément + voix qui monte", ex: ["Vous parlez anglais ?", "Do you speak English?"], note: { fr: "Même ordre qu'une affirmation : seule la mélodie change.", en: "Same order as a statement: only the melody changes." } } ],
    tasks: [
      { cue: "Ask a woman where she lives (polite).", tiles: ["Vous", "Tu", "habitez", "habites", "où", "?"], ans: ["Vous habitez où ?"], hint: { fr: "Poli : « vous » + verbe en -ez.", en: "Polite: \"vous\" + verb in -ez." } },
      { cue: "Ask a man his name (polite).", tiles: ["Vous", "vous", "appelez", "t'appelles", "comment", "?"], ans: ["Vous vous appelez comment ?"], hint: { fr: "Le verbe « s'appeler » : vous vous appelez.", en: "The verb \"s'appeler\": vous vous appelez." } },
      { cue: "Ask if she speaks English (polite).", tiles: ["Vous", "parlez", "parles", "anglais", "Anglais", "?"], ans: ["Vous parlez anglais ?"], hint: { fr: "Langue en minuscule, verbe en -ez.", en: "Language in lower case, verb in -ez." } },
      { cue: "Now ask a polite question of your choice.", free: ["vous *"], model: "Vous êtes d'ici ?" } ] },
  ex: [
    { en: "Ask a woman where she comes from (polite).", pre: "Vous ", ans: "venez", post: " d'où ?", verb: "venir", h: [{ fr: "Le verbe « venir » avec « vous ».", en: "The verb \"venir\" with \"vous\"." }, { fr: "Terminaison en « -ez ».", en: "Ending in \"-ez\"." }] },
    { en: "Ask where she lives.", pre: "Vous ", ans: "habitez", post: " où ?", verb: "habiter", h: [{ fr: "Le verbe « habiter » avec « vous ».", en: "The verb \"habiter\" with \"vous\"." }, { fr: "Radical « habit- », terminaison « -ez ».", en: "Stem \"habit-\", ending \"-ez\"." }] },
    { en: "Ask if he speaks English.", pre: "Vous ", ans: "parlez", post: " anglais ?", verb: "parler", h: [{ fr: "Le verbe « parler » avec « vous ».", en: "The verb \"parler\" with \"vous\"." }, { fr: "Radical « parl- », terminaison « -ez ».", en: "Stem \"parl-\", ending \"-ez\"." }] },
    { en: "Ask a woman if she is Beninese.", pre: "Vous ", ans: "êtes", post: " béninoise ?", verb: "être", h: [{ fr: "Le verbe « être » avec « vous ».", en: "The verb \"être\" with \"vous\"." }, { fr: "Forme irrégulière qui commence par « ê ».", en: "Irregular form that starts with \"ê\"." }] },
    { en: "Ask his name.", pre: "Vous vous ", ans: "appelez", post: " comment ?", h: [{ fr: "Le verbe « s'appeler » avec « vous ».", en: "The verb \"s'appeler\" with \"vous\"." }, { fr: "Un seul l ici : appel + ez.", en: "Only one l here: appel + ez." }] } ],
  rp: { who: { fr: "Aïcha, une nouvelle collègue", en: "Aïcha, a new colleague" },
    title: { fr: "Une nouvelle collègue", en: "A new colleague" },
    setting: { fr: "Une femme arrive à une réunion de travail. C'est toi qui poses les questions.", en: "A woman arrives at a work meeting. You are the one asking the questions." },
    turns: [
      ["b", "Greet her and ask her name.", "Bonjour. Vous vous...", "Bonjour. Vous vous appelez comment ?", "Hello. What's your name?", ["bonjour vous vous appelez comment", "vous vous appelez comment"]],
      ["p", "Je m'appelle Aïcha. Et vous ?", "My name is Aïcha. And you?"],
      ["b", "Give your name and say nice to meet you.", "Je m'appelle...", "Je m'appelle Bushroh. Enchantée.", "My name is Bushroh. Nice to meet you.", ["je m'appelle bushroh enchantée", "moi c'est bushroh enchantée", "je m'appelle bushroh"]],
      ["p", "Enchantée.", "Nice to meet you."],
      ["b", "Ask where she comes from.", "Vous venez...", "Vous venez d'où ?", "Where do you come from?", ["vous venez d'où"]],
      ["p", "Je viens de Parakou. Je suis béninoise.", "I come from Parakou. I am Beninese."],
      ["b", "Ask if she speaks English.", "Vous parlez...", "Vous parlez anglais ?", "Do you speak English?", ["vous parlez anglais"]],
      ["p", "Un peu. Et vous, vous parlez français ?", "A little. And you, do you speak French?"],
      ["b", "Say a little, you are learning French.", "Un peu. J'apprends...", "Un peu. J'apprends le français.", "A little. I am learning French.", ["un peu j'apprends le français", "un peu"]] ] },
  chal: { title: { fr: "Poser cinq questions", en: "Ask five questions" }, sec: 60,
    list: [
      { fr: "Le nom", en: "The name" }, { fr: "L'origine", en: "Where they come from" },
      { fr: "Le lieu de vie", en: "Where they live" }, { fr: "Les langues", en: "Languages" },
      { fr: "Le travail", en: "Work" } ] },
  mission: { fr: "Demande « Vous venez d'où ? » à une personne que tu rencontres.", en: "Ask someone you meet \"Vous venez d'où ?\"." }
});

PARTS.push({
  n: 8, bloc: 2,
  title: { fr: "Se faire comprendre", en: "Making yourself understood" },
  goals: [
    { fr: "Dire que tu ne comprends pas", en: "Say you don't understand" },
    { fr: "Demander de répéter ou de parler plus lentement", en: "Ask someone to repeat or speak more slowly" },
    { fr: "Demander le sens ou la traduction d'un mot", en: "Ask what a word means or how to say it" } ],
  recall: [
    { fr: "Pour dire non, « ne » se place avant le verbe et « pas » après : je ne comprends pas.", en: "To say no, \"ne\" goes before the verb and \"pas\" after it: je ne comprends pas." },
    { fr: "« Vous pouvez » suivi d'un verbe à l'infinitif est la façon polie de demander : vous pouvez répéter, vous pouvez écrire.", en: "\"Vous pouvez\" followed by a verb in the infinitive is the polite way to ask: vous pouvez répéter, vous pouvez écrire." },
    { fr: "Demander de répéter est normal et poli. Les gens ralentissent volontiers.", en: "Asking someone to repeat is normal and polite. People are happy to slow down." } ],
  nuance: {
    fr: "En anglais, la négation passe par « do » : « I don't understand ». En français, pas de « do » : « ne » et « pas » entourent le verbe, « je ne comprends pas ». Autre point : dire « Quoi ? » pour faire répéter est impoli. On dit « Pardon ? », avec la voix qui monte.",
    en: "In English, negation uses \"do\": \"I don't understand\". In French, there is no \"do\": \"ne\" and \"pas\" go around the verb, \"je ne comprends pas\". Also: saying \"Quoi ?\" to ask someone to repeat is rude. Say \"Pardon ?\", with a rising voice.",
    ex: [["I don't understand.", "Je ne comprends pas."], ["Sorry? (didn't hear)", "Pardon ?"], ["What does that mean?", "Ça veut dire quoi ?"]] },
  sounds: ["s-e-muet", "s-u-ou"],
  verbs: ["pouvoir", "dire", "comprendre"],
  phrases: [
    ["Je ne comprends pas.", "I don't understand.", "zhuhn kohⁿ-prahⁿ PAH", "/ʒə nə kɔ̃pʁɑ̃ pa/", "À l'oral, « je ne » se dit souvent « j'ne »."],
    ["Pardon ?", "Sorry? (I didn't hear)", "par-DOHⁿ ↗", "/paʁdɔ̃/", "La voix monte."],
    ["Vous pouvez répéter, s'il vous plaît ?", "Can you repeat, please?", "voo poo-vay ray-pay-TAY seel voo PLEH", "/vu puve ʁepete sil vu plɛ/"],
    ["Vous pouvez parler plus lentement ?", "Can you speak more slowly?", "voo poo-vay par-lay plew lahⁿt-MAHⁿ", "/vu puve paʁle ply lɑ̃tmɑ̃/"],
    ["Plus lentement, s'il vous plaît.", "More slowly, please.", "plew lahⁿt-MAHⁿ seel voo PLEH", "/ply lɑ̃tmɑ̃ sil vu plɛ/"],
    ["Ça veut dire quoi ?", "What does that mean?", "sa vur deer KWAH", "/sa vø diʁ kwa/"],
    ["Comment ça se dit en français ?", "How do you say that in French?", "ko-mahⁿ sa suh dee ahⁿ frahⁿ-SEH", "/kɔmɑ̃ sa sə di ɑ̃ fʁɑ̃sɛ/"],
    ["Vous pouvez écrire, s'il vous plaît ?", "Can you write it down, please?", "voo poo-vay ay-KREER seel voo PLEH", "/vu puve ekʁiʁ sil vu plɛ/"],
    ["Je comprends.", "I understand.", "zhuh kohⁿ-PRAHⁿ", "/ʒə kɔ̃pʁɑ̃/"] ],
  build: {
    frames: [
      { fr: "Vous pouvez + verbe à l'infinitif + s'il vous plaît ?", ex: ["Vous pouvez répéter, s'il vous plaît ?", "Can you repeat, please?"], note: { fr: "répéter, parler plus lentement, écrire, épeler.", en: "repeat, speak more slowly, write, spell." } },
      { fr: "Je ne + verbe + pas", ex: ["Je ne comprends pas.", "I don't understand."], note: { fr: "Devant une voyelle, « ne » devient « n' » : je n'habite pas ici.", en: "Before a vowel, \"ne\" becomes \"n'\": je n'habite pas ici." } } ],
    tasks: [
      { cue: "Ask him to repeat, politely.", tiles: ["Vous", "pouvez", "peux", "répéter", "s'il vous plaît", "?"], ans: ["Vous pouvez répéter, s'il vous plaît ?"], hint: { fr: "Poli : « vous pouvez » + infinitif.", en: "Polite: \"vous pouvez\" + infinitive." } },
      { cue: "Say you don't understand.", tiles: ["Je", "ne", "comprends", "comprend", "pas", "."], ans: ["Je ne comprends pas."], hint: { fr: "« ne » avant le verbe, « pas » après. Avec « je » : comprends.", en: "\"ne\" before the verb, \"pas\" after. With \"je\": comprends." } },
      { cue: "Ask how to say it in French.", tiles: ["Comment", "ça", "se dit", "veut dire", "en français", "?"], ans: ["Comment ça se dit en français ?"], hint: { fr: "Le verbe « dire » : ça se dit.", en: "The verb \"dire\": ça se dit." } },
      { cue: "Now ask someone something politely with « Vous pouvez ».", free: ["vous pouvez *"], model: "Vous pouvez parler plus lentement, s'il vous plaît ?" } ] },
  ex: [
    { en: "I don't understand.", pre: "Je ne ", ans: "comprends", post: " pas.", h: [{ fr: "Le verbe « comprendre » avec « je ».", en: "The verb \"comprendre\" with \"je\"." }, { fr: "Avec « je », la forme finit par « -ds ».", en: "With \"je\", the form ends in \"-ds\"." }] },
    { en: "Can you repeat?", pre: "Vous ", ans: "pouvez", post: " répéter ?", verb: "pouvoir", h: [{ fr: "Le verbe « pouvoir » avec « vous ».", en: "The verb \"pouvoir\" with \"vous\"." }, { fr: "Radical « pouv- », terminaison « -ez ».", en: "Stem \"pouv-\", ending \"-ez\"." }] },
    { en: "What does that mean?", pre: "Ça veut ", ans: "dire", post: " quoi ?", verb: "dire", h: [{ fr: "Après « veut », le verbe reste à l'infinitif.", en: "After \"veut\", the verb stays in the infinitive." }, { fr: "L'infinitif de « dire ».", en: "The infinitive of \"dire\"." }] },
    { en: "How do you say that in French?", pre: "Comment ça se ", ans: "dit", post: " en français ?", verb: "dire", h: [{ fr: "Le verbe « dire » avec « ça ».", en: "The verb \"dire\" with \"ça\"." }, { fr: "Forme courte qui finit par un t muet.", en: "Short form ending in a silent t." }] },
    { en: "Can you speak more slowly?", pre: "Vous pouvez parler plus ", ans: "lentement", post: " ?", h: [{ fr: "Le contraire de « vite ».", en: "The opposite of \"vite\" (fast)." }, { fr: "lent + ement.", en: "lent + ement." }] } ],
  rp: { who: { fr: "Une vendeuse qui parle vite", en: "A seller who speaks fast" },
    title: { fr: "Au marché, la vendeuse parle vite", en: "At the market, the seller speaks fast" },
    setting: { fr: "Une vendeuse te parle très vite. Fais-toi comprendre.", en: "A seller speaks to you very fast. Make yourself understood." },
    turns: [
      ["p", "Bonjour madame, vous voulez des tomates aujourd'hui ? Elles sont très fraîches !", "Hello madam, do you want tomatoes today? They are very fresh!"],
      ["b", "Say you don't understand.", "Pardon, je ne...", "Pardon, je ne comprends pas.", "Sorry, I don't understand.", ["pardon je ne comprends pas", "je ne comprends pas"]],
      ["p", "Vous voulez des tomates ?", "Do you want tomatoes?"],
      ["b", "Ask her to speak more slowly.", "Vous pouvez parler...", "Vous pouvez parler plus lentement, s'il vous plaît ?", "Can you speak more slowly, please?", ["vous pouvez parler plus lentement s'il vous plaît", "vous pouvez parler plus lentement", "plus lentement s'il vous plaît"]],
      ["p", "Vous... voulez... des tomates ?", "Do... you want... tomatoes?", "Vous, voulez, des tomates ?"],
      ["b", "Say yes, please.", "Oui, s'il...", "Oui, s'il vous plaît.", "Yes, please.", ["oui s'il vous plaît"]],
      ["p", "Et de l'akassa ?", "And some akassa?"],
      ["b", "Ask what « akassa » means.", "Ça veut dire...", "Ça veut dire quoi, « akassa » ?", "What does \"akassa\" mean?", ["ça veut dire quoi akassa", "ça veut dire quoi"]],
      ["p", "C'est une pâte de maïs.", "It's a corn paste."],
      ["b", "Say you understand, and no thank you.", "Je comprends...", "Je comprends. Non, merci.", "I understand. No, thank you.", ["je comprends non merci", "ah je comprends non merci"]] ] },
  chal: { title: { fr: "Se faire comprendre", en: "Making yourself understood" }, sec: 60,
    list: [
      { fr: "Dire « Je ne comprends pas »", en: "Say \"Je ne comprends pas\"" },
      { fr: "Demander de répéter", en: "Ask someone to repeat" },
      { fr: "Demander de parler plus lentement", en: "Ask someone to speak more slowly" },
      { fr: "Demander ce qu'un mot veut dire", en: "Ask what a word means" } ] },
  mission: { fr: "Aujourd'hui, demande une fois « Vous pouvez répéter, s'il vous plaît ? » à une vraie personne.", en: "Today, ask a real person \"Vous pouvez répéter, s'il vous plaît ?\" once." }
});

PARTS.push({
  n: 9, bloc: 2,
  title: { fr: "Les nombres de 0 à 20", en: "Numbers from 0 to 20" },
  goals: [
    { fr: "Compter de 0 à 20", en: "Count from 0 to 20" },
    { fr: "Dicter un numéro de téléphone", en: "Read out a phone number" },
    { fr: "Comprendre un nombre entendu", en: "Understand a number you hear" } ],
  recall: [
    { fr: "Les nombres de 0 à 20 sont à connaître à l'oreille : prix, numéros, heures.", en: "Numbers from 0 to 20 must be known by ear: prices, phone numbers, times." },
    { fr: "Six et dix se prononcent avec un s seuls, sans s devant une consonne et avec un z devant une voyelle.", en: "Six and dix are said with an s on their own, with no s before a consonant and with a z before a vowel." },
    { fr: "Au Bénin, les numéros de téléphone ont dix chiffres et commencent par 01.", en: "In Benin, phone numbers have ten digits and start with 01." } ],
  nuance: {
    fr: "En français, on dit souvent un numéro de téléphone par paires de chiffres : 01 12 05 18 09 se dit « zéro un, douze, zéro cinq, dix-huit, zéro neuf ». En anglais, on le dit chiffre par chiffre. Si tu préfères, demande « chiffre par chiffre, s'il vous plaît ».",
    en: "In French, a phone number is often read in pairs of digits: 01 12 05 18 09 is said \"zéro un, douze, zéro cinq, dix-huit, zéro neuf\". In English, it is read digit by digit. If you prefer, ask \"chiffre par chiffre, s'il vous plaît\".",
    ex: [["Twelve (12)", "douze"], ["Zero five (05)", "zéro cinq"], ["Digit by digit, please", "Chiffre par chiffre, s'il vous plaît"]] },
  sounds: ["s-nombres"],
  numbers: 20,
  verbs: [],
  phrases: [
    ["Zéro, un, deux, trois, quatre, cinq.", "Zero, one, two, three, four, five.", "zay-ROH aⁿ dur trwah KATR SAⁿK", "/zeʁo ɛ̃ dø tʁwa katʁ sɛ̃k/"],
    ["Six, sept, huit, neuf, dix.", "Six, seven, eight, nine, ten.", "sees set weet nurf DEES", "/sis sɛt ɥit nœf dis/"],
    ["Onze, douze, treize, quatorze, quinze.", "Eleven, twelve, thirteen, fourteen, fifteen.", "ohⁿz dooz trez ka-torz KAⁿZ", "/ɔ̃z duz tʁɛz katɔʁz kɛ̃z/"],
    ["Seize, dix-sept, dix-huit, dix-neuf, vingt.", "Sixteen, seventeen, eighteen, nineteen, twenty.", "sez dee-set dee-zweet deez-nurf VAⁿ", "/sɛz disɛt dizɥit diznœf vɛ̃/"],
    ["Quel est votre numéro ?", "What is your number?", "kel eh votr new-may-ROH", "/kɛl ɛ vɔtʁ nymeʁo/"],
    ["Mon numéro, c'est le zéro un, douze, zéro cinq, dix-huit, zéro neuf.", "My number is 01 12 05 18 09.", "mohⁿ new-may-roh seh luh zay-roh Aⁿ DOOZ zay-roh SAⁿK dee-ZWEET zay-roh NURF", "/mɔ̃ nymeʁo sɛ lə zeʁo ɛ̃ duz zeʁo sɛ̃k dizɥit zeʁo nœf/", "Numéro fictif, pour l'exercice."],
    ["Vous pouvez répéter le numéro ?", "Can you repeat the number?", "voo poo-vay ray-pay-tay luh new-may-ROH", "/vu puve ʁepete lə nymeʁo/"],
    ["Chiffre par chiffre, s'il vous plaît.", "Digit by digit, please.", "sheefr par SHEEFR seel voo PLEH", "/ʃifʁ paʁ ʃifʁ sil vu plɛ/"],
    ["C'est bien ça ?", "Is that right?", "seh byaⁿ SA", "/sɛ bjɛ̃ sa/"],
    ["Deux, s'il vous plaît.", "Two, please.", "dur seel voo PLEH", "/dø sil vu plɛ/"] ],
  build: {
    frames: [
      { fr: "Mon numéro, c'est le + paires de chiffres", ex: ["Mon numéro, c'est le zéro un, quinze, zéro huit...", "My number is 01 15 08..."], note: { fr: "Un numéro fictif suffit pour s'entraîner.", en: "A made-up number is fine for practice." } },
      { fr: "nombre + s'il vous plaît", ex: ["Trois, s'il vous plaît.", "Three, please."], note: { fr: "Pratique au marché.", en: "Handy at the market." } } ],
    tasks: [
      { cue: "Say the number 17.", tiles: ["dix", "sept", "six", "huit"], ans: ["dix-sept"], hint: { fr: "10 + 7.", en: "10 + 7." } },
      { cue: "Say the number 12.", tiles: ["douze", "deux", "dix", "treize"], ans: ["douze"], hint: { fr: "Un seul mot, entre onze et treize.", en: "One word, between onze and treize." } },
      { cue: "Read out this (made-up) number in pairs: 01 15 08.", tiles: ["zéro", "un", "quinze", "zéro", "huit", "cinq"], ans: ["zéro un quinze zéro huit"], hint: { fr: "Trois paires : 01, 15, 08.", en: "Three pairs: 01, 15, 08." } },
      { cue: "Now read out a made-up phone number.", free: ["mon numéro c'est *", "zéro un *"], model: "Mon numéro, c'est le zéro un, douze, zéro cinq, dix-huit, zéro neuf." } ] },
  ex: [
    { en: "Write 16 in letters.", pre: "16 = ", ans: "seize", post: "", h: [{ fr: "Un seul mot, comme onze à quinze.", en: "One word, like onze to quinze." }, { fr: "Il rime avec « treize ».", en: "It rhymes with \"treize\"." }] },
    { en: "Write 19 in letters.", pre: "19 = ", ans: "dix-neuf", post: "", h: [{ fr: "10 + 9, avec un trait d'union.", en: "10 + 9, with a hyphen." }, { fr: "dix + neuf.", en: "dix + neuf." }] },
    { en: "Write 11 in letters.", pre: "11 = ", ans: "onze", post: "", h: [{ fr: "Un seul mot.", en: "One word." }, { fr: "Il commence par le son nasal « on ».", en: "It starts with the nasal sound \"on\"." }] },
    { en: "Write 20 in letters.", pre: "20 = ", ans: "vingt", post: "", h: [{ fr: "Le g et le t ne se prononcent pas.", en: "The g and the t are silent." }, { fr: "v + in + gt.", en: "v + in + gt." }] } ],
  rp: { who: { fr: "L'agent Mobile Money", en: "The Mobile Money agent" },
    title: { fr: "Donner son numéro", en: "Giving your number" },
    setting: { fr: "L'agent te demande ton numéro de téléphone (fictif pour l'exercice).", en: "The agent asks for your phone number (made up for the exercise)." },
    turns: [
      ["p", "Bonjour ! Votre numéro, s'il vous plaît ?", "Hello! Your number, please?"],
      ["b", "Give the number 01 12 05 18 09, in pairs.", "Mon numéro, c'est le...", "Mon numéro, c'est le zéro un, douze, zéro cinq, dix-huit, zéro neuf.", "My number is 01 12 05 18 09.", ["mon numéro c'est le zéro un douze zéro cinq dix huit zéro neuf", "zéro un douze zéro cinq dix huit zéro neuf"]],
      ["p", "Zéro un, douze, zéro cinq, dix-huit, zéro neuf. C'est bien ça ?", "01 12 05 18 09. Is that right?"],
      ["b", "Say yes, that's right.", "Oui, c'est...", "Oui, c'est bien ça.", "Yes, that's right.", ["oui c'est bien ça", "oui c'est ça"]],
      ["p", "Merci. C'est fait !", "Thank you. It's done!"],
      ["b", "Thank him very much and say goodbye.", "Merci beaucoup...", "Merci beaucoup. Au revoir !", "Thank you very much. Goodbye!", ["merci beaucoup au revoir", "merci au revoir"]] ] },
  chal: { title: { fr: "Compter et dicter", en: "Count and read out" }, sec: 60,
    list: [
      { fr: "Compter de 0 à 20 sans t'arrêter", en: "Count from 0 to 20 without stopping" },
      { fr: "Compter à l'envers de 10 à 0", en: "Count backwards from 10 to 0" },
      { fr: "Dicter un numéro fictif par paires", en: "Read out a made-up number in pairs" } ] },
  mission: { fr: "Écoute les prix au marché et essaie de reconnaître les nombres jusqu'à 20.", en: "Listen to prices at the market and try to recognise numbers up to 20." }
});

PARTS.push({
  n: 10, bloc: 2,
  title: { fr: "Avoir et savoir", en: "Avoir and savoir" },
  goals: [
    { fr: "Dire que tu as chaud, faim ou soif", en: "Say you are hot, hungry or thirsty" },
    { fr: "Dire ton âge", en: "Say your age" },
    { fr: "Dire que tu sais ou que tu ne sais pas", en: "Say you know or don't know" } ],
  recall: [
    { fr: "Avoir : j'ai, tu as, il a, nous avons, vous avez, ils ont. Devant « ai », « je » devient « j' ».", en: "Avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont. Before \"ai\", \"je\" becomes \"j'\"." },
    { fr: "Savoir : je sais, tu sais, il sait, nous savons, vous savez, ils savent.", en: "Savoir: je sais, tu sais, il sait, nous savons, vous savez, ils savent." },
    { fr: "« Je ne sais pas » se dit très souvent « j'ne sais pas » à l'oral.", en: "\"Je ne sais pas\" is very often said \"j'ne sais pas\" in speech." } ],
  nuance: {
    fr: "Là où l'anglais dit « to be », le français dit souvent « avoir » : « J'ai 22 ans » pour « I am 22 », « J'ai chaud » pour « I am hot », « J'ai faim », « J'ai soif ». Et « to know » se dit de deux façons : « savoir » pour un fait ou une compétence (je sais où est le marché), « connaître » pour une personne ou un lieu (je connais Cotonou).",
    en: "Where English says \"to be\", French often says \"avoir\": \"J'ai 22 ans\" for \"I am 22\", \"J'ai chaud\" for \"I am hot\", \"J'ai faim\", \"J'ai soif\". And \"to know\" has two French verbs: \"savoir\" for a fact or a skill (je sais où est le marché), \"connaître\" for a person or a place (je connais Cotonou).",
    ex: [["I am 22 (years old).", "J'ai vingt-deux ans."], ["I am hot.", "J'ai chaud."], ["I am hungry.", "J'ai faim."], ["I know where it is.", "Je sais où c'est."]] },
  sounds: ["s-eu-ou", "s-e-muet"],
  verbs: ["avoir", "savoir"],
  phrases: [
    ["J'ai une question.", "I have a question.", "zhay ewn kes-TYOHⁿ", "/ʒe yn kɛstjɔ̃/"],
    ["Vous avez le temps ?", "Do you have time?", "voo-za-vay luh TAHⁿ", "/vuz‿ave lə tɑ̃/"],
    ["J'ai vingt-deux ans.", "I am 22 years old.", "zhay vaⁿt-dur-ZAHⁿ", "/ʒe vɛ̃tdøz‿ɑ̃/", "Liaison : deux‿ans."],
    ["J'ai chaud.", "I'm hot.", "zhay SHOH", "/ʒe ʃo/"],
    ["J'ai faim.", "I'm hungry.", "zhay FAⁿ", "/ʒe fɛ̃/"],
    ["J'ai soif.", "I'm thirsty.", "zhay SWAF", "/ʒe swaf/"],
    ["Je n'ai pas le temps.", "I don't have time.", "zhuh nay pah luh TAHⁿ", "/ʒə ne pa lə tɑ̃/"],
    ["Je ne sais pas.", "I don't know.", "zhuhn seh PAH", "/ʒə nə sɛ pa/", "À l'oral : « j'ne sais pas »."],
    ["Vous savez où est le marché ?", "Do you know where the market is?", "voo sa-vay oo eh luh mar-SHAY", "/vu save u ɛ lə maʁʃe/"],
    ["Je sais.", "I know.", "zhuh SEH", "/ʒə sɛ/"] ],
  build: {
    frames: [
      { fr: "J'ai + faim / soif / chaud / une question", ex: ["J'ai soif.", "I'm thirsty."], note: { fr: "Jamais « je suis faim ».", en: "Never \"je suis faim\"." } },
      { fr: "J'ai + nombre + ans", ex: ["J'ai vingt-deux ans.", "I am 22."], note: { fr: "« ans » est obligatoire.", en: "\"ans\" (years) is required." } },
      { fr: "Vous savez où est + lieu ?", ex: ["Vous savez où est la pharmacie ?", "Do you know where the pharmacy is?"], note: { fr: "« savoir » pour un fait.", en: "\"savoir\" for a fact." } } ],
    tasks: [
      { cue: "Say you are thirsty.", tiles: ["J'ai", "Je suis", "soif", "faim"], ans: ["J'ai soif."], hint: { fr: "Avec « avoir », pas avec « être ».", en: "With \"avoir\", not \"être\"." } },
      { cue: "Say you are 22.", tiles: ["J'ai", "Je suis", "vingt-deux", "ans"], ans: ["J'ai vingt-deux ans."], hint: { fr: "L'âge se dit avec « avoir » + « ans ».", en: "Age uses \"avoir\" + \"ans\"." } },
      { cue: "Ask if he knows where the market is.", tiles: ["Vous", "savez", "connaissez", "où", "est", "le marché", "?"], ans: ["Vous savez où est le marché ?"], hint: { fr: "Un fait : « savoir ».", en: "A fact: \"savoir\"." } },
      { cue: "Now say how you feel right now (hot, hungry, thirsty).", free: ["j'ai *"], model: "J'ai chaud et j'ai soif." } ] },
  ex: [
    { en: "I'm hungry.", pre: "J'", ans: "ai", post: " faim.", verb: "avoir", h: [{ fr: "Avec « avoir », pas « être ».", en: "With \"avoir\", not \"être\"." }, { fr: "Le verbe « avoir » avec « je ».", en: "The verb \"avoir\" with \"je\"." }] },
    { en: "Do you have time?", pre: "Vous ", ans: "avez", post: " le temps ?", verb: "avoir", h: [{ fr: "Le verbe « avoir » avec « vous ».", en: "The verb \"avoir\" with \"vous\"." }, { fr: "Terminaison « -ez ».", en: "Ending \"-ez\"." }] },
    { en: "I don't know.", pre: "Je ne ", ans: "sais", post: " pas.", verb: "savoir", h: [{ fr: "Le verbe « savoir » avec « je ».", en: "The verb \"savoir\" with \"je\"." }, { fr: "Forme courte : s + ais.", en: "Short form: s + ais." }] },
    { en: "Do you know where the pharmacy is?", pre: "Vous ", ans: "savez", post: " où est la pharmacie ?", verb: "savoir", h: [{ fr: "Un fait : « savoir », avec « vous ».", en: "A fact: \"savoir\", with \"vous\"." }, { fr: "Radical « sav- », terminaison « -ez ».", en: "Stem \"sav-\", ending \"-ez\"." }] } ],
  rp: { who: { fr: "Une passante", en: "A passer-by" },
    title: { fr: "Il fait chaud", en: "It's hot" },
    setting: { fr: "En plein après-midi, une passante engage la conversation.", en: "In the middle of the afternoon, a passer-by starts chatting." },
    turns: [
      ["p", "Bonjour ! Il fait chaud aujourd'hui !", "Hello! It's hot today!"],
      ["b", "Say yes, you are hot and you are thirsty.", "Oui, j'ai...", "Oui, j'ai chaud. J'ai soif.", "Yes, I'm hot. I'm thirsty.", ["oui j'ai chaud j'ai soif", "j'ai chaud j'ai soif", "oui j'ai chaud et j'ai soif"]],
      ["p", "Il y a une buvette près d'ici.", "There's a drinks stand near here."],
      ["b", "Ask if she knows where it is.", "Vous savez...", "Vous savez où est la buvette ?", "Do you know where the drinks stand is?", ["vous savez où est la buvette", "vous savez où c'est"]],
      ["p", "Oui, à gauche, après la pharmacie.", "Yes, on the left, after the pharmacy."],
      ["b", "Thank her very much.", "Merci...", "Merci beaucoup !", "Thank you very much!", ["merci beaucoup", "merci"]],
      ["p", "Je vous en prie. Bonne journée !", "You're welcome. Have a good day!"],
      ["b", "Wish her a good day too.", "Bonne...", "Bonne journée !", "Have a good day!", ["bonne journée", "merci bonne journée", "vous aussi bonne journée"]] ] },
  chal: { title: { fr: "Avoir et savoir à l'oral", en: "Avoir and savoir out loud" }, sec: 60,
    list: [
      { fr: "Dire ton âge", en: "Say your age" }, { fr: "Dire que tu as chaud", en: "Say you are hot" },
      { fr: "Dire que tu as faim ou soif", en: "Say you are hungry or thirsty" },
      { fr: "Dire « Je ne sais pas »", en: "Say \"Je ne sais pas\"" },
      { fr: "Demander où est un lieu avec « Vous savez »", en: "Ask where a place is with \"Vous savez\"" } ] },
  mission: { fr: "Quand il fait chaud, dis « J'ai chaud » à quelqu'un aujourd'hui.", en: "When it's hot, say \"J'ai chaud\" to someone today." }
});

PARTS.push({
  n: 11, bloc: 2,
  title: { fr: "Tu ou vous", en: "Tu or vous" },
  goals: [
    { fr: "Choisir entre « tu » et « vous »", en: "Choose between \"tu\" and \"vous\"" },
    { fr: "Poser les mêmes questions en « tu »", en: "Ask the same questions with \"tu\"" },
    { fr: "Proposer de se tutoyer", en: "Suggest using \"tu\"" } ],
  recall: [
    { fr: "Avec « tu », le verbe change de terminaison : tu viens, tu habites, tu parles, tu es.", en: "With \"tu\", the verb ending changes: tu viens, tu habites, tu parles, tu es." },
    { fr: "« Et vous ? » devient « Et toi ? », « s'il vous plaît » devient « s'il te plaît ».", en: "\"Et vous ?\" becomes \"Et toi ?\", \"s'il vous plaît\" becomes \"s'il te plaît\"." },
    { fr: "Au Bénin, on vouvoie les aînés, les clients et les personnes qu'on ne connaît pas. On tutoie les amis et les personnes de son âge qui le proposent.", en: "In Benin, you use \"vous\" with elders, clients and people you don't know. You use \"tu\" with friends and people your age who suggest it." } ],
  nuance: {
    fr: "En anglais, passer à plus de familiarité se fait avec le prénom et le ton. En français, cela passe par la grammaire : on passe du « vous » au « tu ». La question « On peut se tutoyer ? » ouvre ce passage. Dans le doute, garde le « vous » : on ne tutoie pas une personne âgée ni une cliente sans y être invitée.",
    en: "In English, becoming more familiar happens through first names and tone. In French, it happens through grammar: you switch from \"vous\" to \"tu\". The question \"On peut se tutoyer ?\" opens that switch. When in doubt, keep \"vous\": you don't use \"tu\" with an older person or a client unless invited.",
    ex: [["Where do you live? (stranger)", "Vous habitez où ?"], ["Where do you live? (friend)", "Tu habites où ?"], ["And you? (friend)", "Et toi ?"], ["Can we use \"tu\"?", "On peut se tutoyer ?"]] },
  sounds: ["s-u-ou"],
  verbs: ["venir", "habiter", "parler", "être"],
  phrases: [
    ["Tu viens d'où ?", "Where do you come from? (informal)", "tew vyaⁿ DOO", "/ty vjɛ̃ du/"],
    ["Tu habites où ?", "Where do you live? (informal)", "tew a-beet OO", "/ty abit u/"],
    ["Comment tu t'appelles ?", "What's your name? (informal)", "ko-mahⁿ tew ta-PELL", "/kɔmɑ̃ ty tapɛl/"],
    ["Tu parles anglais ?", "Do you speak English? (informal)", "tew parl ahⁿ-GLEH", "/ty paʁl ɑ̃ɡlɛ/"],
    ["Et toi ?", "And you? (informal)", "ay TWAH", "/e twa/"],
    ["Tu vas bien ?", "Are you well? (informal)", "tew va BYAⁿ", "/ty va bjɛ̃/"],
    ["Vous allez bien, madame ?", "Are you well, madam?", "voo-za-lay BYAⁿ ma-DAM", "/vuz‿ale bjɛ̃ madam/"],
    ["On peut se tutoyer ?", "Can we use \"tu\"?", "ohⁿ pur suh tew-twa-YAY", "/ɔ̃ pø sə tytwaje/"],
    ["Bien sûr, on se tutoie !", "Of course, let's use \"tu\"!", "byaⁿ sewr ohⁿ suh tew-TWAH", "/bjɛ̃ syʁ ɔ̃ sə tytwa/"] ],
  build: {
    frames: [
      { fr: "Vous venez d'où ? ↔ Tu viens d'où ?", ex: ["Tu viens d'où ?", "Where do you come from?"], note: { fr: "venez (vous) / viens (tu).", en: "venez (vous) / viens (tu)." } },
      { fr: "Vous habitez où ? ↔ Tu habites où ?", ex: ["Tu habites où ?", "Where do you live?"], note: { fr: "habitez (vous) / habites (tu).", en: "habitez (vous) / habites (tu)." } },
      { fr: "Et vous ? ↔ Et toi ?", ex: ["Je viens du Nigeria. Et toi ?", "I come from Nigeria. And you?"], note: { fr: "« toi » avec une amie.", en: "\"toi\" with a friend." } } ],
    tasks: [
      { cue: "Ask your friend where she lives.", tiles: ["Tu", "Vous", "habites", "habitez", "où", "?"], ans: ["Tu habites où ?"], hint: { fr: "Une amie : « tu » + habites.", en: "A friend: \"tu\" + habites." } },
      { cue: "Ask an older woman how she is.", tiles: ["Vous", "Tu", "allez", "vas", "bien", "madame", "?"], ans: ["Vous allez bien, madame ?"], hint: { fr: "Une aînée : « vous ».", en: "An elder: \"vous\"." } },
      { cue: "Ask a friend her name.", tiles: ["Comment", "tu", "vous", "t'appelles", "appelez", "?"], ans: ["Comment tu t'appelles ?"], hint: { fr: "« tu » + t'appelles.", en: "\"tu\" + t'appelles." } },
      { cue: "Now ask a friend a question with « tu ».", free: ["tu *", "comment tu *"], model: "Tu parles anglais ?" } ] },
  ex: [
    { en: "To a friend: where do you come from?", pre: "Tu ", ans: "viens", post: " d'où ?", verb: "venir", h: [{ fr: "« venir » avec « tu ».", en: "\"venir\" with \"tu\"." }, { fr: "Même forme qu'avec « je ».", en: "Same form as with \"je\"." }] },
    { en: "To an older man: where do you come from?", pre: "Vous ", ans: "venez", post: " d'où ?", verb: "venir", h: [{ fr: "Un aîné : « vous ».", en: "An elder: \"vous\"." }, { fr: "Terminaison « -ez ».", en: "Ending \"-ez\"." }] },
    { en: "To a friend: do you speak English?", pre: "Tu ", ans: "parles", post: " anglais ?", verb: "parler", h: [{ fr: "« parler » avec « tu ».", en: "\"parler\" with \"tu\"." }, { fr: "Radical « parl- », terminaison « -es ».", en: "Stem \"parl-\", ending \"-es\"." }] },
    { en: "To a friend: where do you live?", pre: "Tu ", ans: "habites", post: " où ?", verb: "habiter", h: [{ fr: "« habiter » avec « tu ».", en: "\"habiter\" with \"tu\"." }, { fr: "Radical « habit- », terminaison « -es ».", en: "Stem \"habit-\", ending \"-es\"." }] } ],
  rp: { who: { fr: "Grâce, une jeune femme de ton âge", en: "Grâce, a young woman your age" },
    title: { fr: "Du « vous » au « tu »", en: "From \"vous\" to \"tu\"" },
    setting: { fr: "Chez Mariam, tu rencontres Grâce. Elle propose de vous tutoyer.", en: "At Mariam's, you meet Grâce. She suggests using \"tu\"." },
    turns: [
      ["p", "Bonsoir ! Vous êtes la nouvelle voisine de Mariam ?", "Good evening! Are you Mariam's new neighbour?"],
      ["b", "Say yes and give your name.", "Oui. Je m'appelle...", "Oui. Je m'appelle Bushroh.", "Yes. My name is Bushroh.", ["oui je m'appelle bushroh", "oui moi c'est bushroh"]],
      ["p", "Moi, c'est Grâce. On peut se tutoyer ?", "I'm Grâce. Can we use \"tu\"?"],
      ["b", "Say of course, let's use « tu ».", "Bien sûr...", "Bien sûr, on se tutoie !", "Of course, let's use \"tu\"!", ["bien sûr on se tutoie", "bien sûr"]],
      ["p", "Tu viens d'où, Bushroh ?", "Where do you come from, Bushroh?"],
      ["b", "Say you come from Nigeria and ask her back (informal).", "Je viens du Nigeria. Et...", "Je viens du Nigeria. Et toi ?", "I come from Nigeria. And you?", ["je viens du nigeria et toi"]],
      ["p", "Moi, je suis de Cotonou. Tu parles bien français !", "I'm from Cotonou. You speak French well!"],
      ["b", "Thank her and say you are learning French.", "Merci ! J'apprends...", "Merci ! J'apprends le français.", "Thank you! I am learning French.", ["merci j'apprends le français"]] ] },
  chal: { title: { fr: "La même conversation, en « tu » puis en « vous »", en: "The same conversation, with \"tu\" then \"vous\"" }, sec: 60,
    list: [
      { fr: "Quatre questions à une amie (tu)", en: "Four questions to a friend (tu)" },
      { fr: "Les mêmes questions à une aînée (vous)", en: "The same questions to an elder (vous)" },
      { fr: "Proposer de se tutoyer", en: "Suggest using \"tu\"" } ] },
  mission: { fr: "Aujourd'hui, tutoie une amie et vouvoie une personne plus âgée.", en: "Today, use \"tu\" with a friend and \"vous\" with an older person." }
});

PARTS.push({
  n: 12, bloc: 2, bilan: true,
  title: { fr: "Bilan oral 2", en: "Speaking review 2" },
  goals: [
    { fr: "Tenir une première conversation avec une voisine", en: "Hold a first conversation with a neighbour" },
    { fr: "Demander de répéter sans hésiter", en: "Ask someone to repeat without hesitating" } ],
  recall: [
    { fr: "Pas de contenu nouveau : tu reprends tout le bloc 2 à l'oral.", en: "No new content: you go over all of block 2 out loud." },
    { fr: "Retiens trois réflexes : vouvoyer une personne inconnue, poser les questions avec la voix qui monte, demander de répéter quand tu ne comprends pas.", en: "Remember three reflexes: use \"vous\" with a stranger, ask questions with a rising voice, ask someone to repeat when you don't understand." } ],
  quiz: [
    { q: { fr: "À une femme âgée : « Where do you come from? »", en: "To an older woman: \"Where do you come from?\"" }, opts: ["Tu viens d'où ?", "Vous venez d'où ?", "D'où vous ?"], a: 1, why: { fr: "Une aînée : « vous ».", en: "An elder: \"vous\"." } },
    { q: { fr: "« I don't understand » :", en: "\"I don't understand\":" }, opts: ["Je comprends ne pas.", "Je ne comprends pas.", "Je pas comprends."], a: 1, why: { fr: "« ne » avant le verbe, « pas » après.", en: "\"ne\" before the verb, \"pas\" after." } },
    { q: { fr: "« I'm hungry » :", en: "\"I'm hungry\":" }, opts: ["Je suis faim.", "J'ai faim.", "Je faim."], a: 1, why: { fr: "Avec « avoir ».", en: "With \"avoir\"." } },
    { q: { fr: "Tu n'as pas entendu. Tu dis :", en: "You didn't hear. You say:" }, opts: ["Quoi ?", "Pardon ?"], a: 1, why: { fr: "« Quoi ? » est impoli.", en: "\"Quoi ?\" is rude." } },
    { q: { fr: "« I know Cotonou » :", en: "\"I know Cotonou\":" }, opts: ["Je sais Cotonou.", "Je connais Cotonou."], a: 1, why: { fr: "Un lieu : « connaître ».", en: "A place: \"connaître\"." } } ],
  rp: { who: { fr: "Mariam, ta voisine", en: "Mariam, your neighbour" },
    title: { fr: "La voisine Mariam", en: "Your neighbour Mariam" },
    setting: { fr: "Mariam habite à côté de chez toi. Elle vient se présenter.", en: "Mariam lives next door. She comes to introduce herself." },
    turns: [
      ["p", "Bonjour ! Je m'appelle Mariam. Je suis votre voisine.", "Hello! My name is Mariam. I am your neighbour."],
      ["b", "Greet Mariam, give your name and say nice to meet you.", "Bonjour, Mariam. Je m'...", "Bonjour, Mariam. Je m'appelle Bushroh. Enchantée !", "Hello, Mariam. My name is Bushroh. Nice to meet you!", ["bonjour mariam je m'appelle bushroh enchantée", "bonjour mariam je m'appelle bushroh", "bonjour je m'appelle bushroh enchantée"]],
      ["p", "Enchantée aussi. Vous venez d'où ?", "Nice to meet you too. Where do you come from?"],
      ["b", "Say you come from Nigeria and you are Nigerian.", "Je viens du...", "Je viens du Nigeria. Je suis nigériane.", "I come from Nigeria. I am Nigerian.", ["je viens du nigeria je suis nigériane", "je viens du nigeria"]],
      ["p", "Ah bon ! Vous parlez français ?", "Oh really! Do you speak French?"],
      ["b", "Say a little: you speak English and Yoruba, you are learning French.", "Un peu. Je parle...", "Un peu. Je parle anglais et yoruba. J'apprends le français.", "A little. I speak English and Yoruba. I am learning French.", ["un peu je parle anglais et yoruba j'apprends le français", "un peu je parle anglais et yoruba", "un peu j'apprends le français"]],
      ["p", "C'est très bien ! Vous travaillez ?", "That's very good! Do you work?"],
      ["b", "Say yes, and say what you do.", "Oui. Je travaille dans...", "Oui. Je travaille dans la stratégie de marque et la création de contenu.", "Yes. I work in brand strategy and content creation.", ["oui je travaille dans la stratégie de marque et la création de contenu", "je travaille dans la stratégie de marque", "oui je suis créatrice de contenu"]],
      ["p", "Ah, c'est super ! Bienvenue dans le quartier !", "Oh, that's great! Welcome to the neighbourhood!"],
      ["b", "You didn't catch it. Politely ask her to repeat.", "Pardon, vous pouvez...", "Pardon, vous pouvez répéter, s'il vous plaît ?", "Sorry, can you repeat, please?", ["pardon vous pouvez répéter s'il vous plaît", "vous pouvez répéter s'il vous plaît", "pardon vous pouvez répéter"]],
      ["p", "Bienvenue dans le quartier !", "Welcome to the neighbourhood!"],
      ["b", "Thank her very much and say see you soon.", "Ah, merci beaucoup ! À bientôt...", "Ah, merci beaucoup ! À bientôt, Mariam !", "Oh, thank you very much! See you soon, Mariam!", ["ah merci beaucoup à bientôt mariam", "merci beaucoup à bientôt mariam", "merci beaucoup à bientôt"]] ] },
  chal: { title: { fr: "Une minute de conversation", en: "One minute of conversation" }, sec: 60,
    list: [
      { fr: "Te présenter", en: "Introduce yourself" }, { fr: "Poser quatre questions en « vous »", en: "Ask four questions with \"vous\"" },
      { fr: "Demander de répéter une fois", en: "Ask someone to repeat once" }, { fr: "Dire un nombre ou un numéro", en: "Say a number or a phone number" } ] },
  mission: { fr: "Engage une vraie conversation de deux minutes avec une voisine ou une collègue.", en: "Have a real two-minute conversation with a neighbour or a colleague." }
});
