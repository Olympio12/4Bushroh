/* ==========================================================================
   MOTEUR - Français pratique (programme d'un mois)
   Générique : lit REF (data/reference.js) et PARTS (data/bloc1.js à bloc5.js).
   Ajouter ou corriger une partie ne demande aucune modification de ce fichier.
   ========================================================================== */
(function () {
"use strict";

/* ---------- Utilitaires ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NB = " ";
function typoFr(s) {
  return String(s == null ? "" : s)
    .replace(/'/g, "’")
    .replace(/\s+([?!:;])/g, NB + "$1")
    .replace(/([^\s (])([?!;])(?=\s|$)/g, "$1" + NB + "$2")
    .replace(/«\s*/g, "«" + NB).replace(/\s*»/g, NB + "»");
}
const typoEn = s => String(s == null ? "" : s).replace(/'/g, "’");
const F = s => '<span lang="fr">' + esc(typoFr(s)) + "</span>";
const E = s => '<span lang="en">' + esc(typoEn(s)) + "</span>";
function bi(o, tag) {
  tag = tag || "p";
  if (!o) return "";
  return "<" + tag + ' class="bi"><span class="fr" lang="fr">' + esc(typoFr(o.fr)) + '</span><span class="en" lang="en">' + esc(typoEn(o.en)) + "</span></" + tag + ">";
}
function biInline(o) { return F(o.fr) + ' <span class="sep">/</span> <span class="en" lang="en">' + esc(typoEn(o.en)) + "</span>"; }
const attr = s => esc(s);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
let UID = 0; const uid = p => (p || "w") + (++UID);
const stripAccents = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const todayN = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pad = n => (n < 10 ? "0" : "") + n;

/* ---------- Stockage (localStorage enveloppé) ---------- */
const Store = (() => {
  const mem = {}, P = "fpm:";
  return {
    get(k, d) { try { const v = localStorage.getItem(P + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
    clear() { try { Object.keys(localStorage).filter(k => k.indexOf(P) === 0).forEach(k => localStorage.removeItem(k)); } catch (e) {} for (const k in mem) delete mem[k]; }
  };
})();

/* ---------- Données ---------- */
const REF = window.REF;
const DATA = REF; /* compatibilité avec les fonctions reprises de la première version */
const LEX = Object.assign({}, REF.lexicon, REF.lexicon2);
const IDX = { card: {}, sound: {}, verb: {}, part: {} };
const PARTS = [];
function normalize() {
  REF.sounds.forEach(s => IDX.sound[s.id] = s);
  REF.verbs.forEach(v => IDX.verb[v.inf] = v);
  (window.PARTS || []).slice().sort((a, b) => a.n - b.n).forEach(p => {
    p.id = "p" + p.n;
    p.cards = (p.phrases || []).map((ph, i) => ({ id: p.id + "-" + pad(i + 1), part: p.n, fr: ph[0], en: ph[1], resp: ph[2], ipa: ph[3], note: ph[4] || "" }));
    p.cards.forEach(c => IDX.card[c.id] = c);
    p.exItems = (p.ex || []).map((x, i) => Object.assign({ id: p.id + "-x" + (i + 1), custom: true }, x));
    if (p.rp) p.rp.turnsN = p.rp.turns.map(t => t[0] === "p" ? { who: "page", fr: t[1], en: t[2], say: t[3] } : { who: "bushroh", cue: t[1], hint: t[2], model: t[3], en: t[4], accept: t[5] || [] });
    IDX.part[p.n] = p; PARTS.push(p);
  });
  REF.exercises.forEach(e => {
    const v = IDX.verb[e.verb];
    const tp = e.t === "PR" ? REF.tensePart.PR : e.t === "FU" ? REF.tensePart.FU : (v && v.aux === "être" ? REF.tensePart.PCE : REF.tensePart.PC);
    e.part = Math.max(REF.verbPart[e.verb] || 99, tp);
  });
}

/* ---------- Réglages ---------- */
const S = {
  get voice() { return Store.get("voice", ""); },
  get rateN() { return Store.get("rateN", 0.9); },
  get rateS() { return Store.get("rateS", 0.6); },
  get phon() { return Store.get("phon", true); },
  get trad() { return Store.get("trad", true); },
  get mode() { return Store.get("mode", "auto"); }
};

const Voice = (() => {
  const has = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let list = [], chosen = null, audio = null;
  const PREF = ["google", "thomas", "amélie", "amelie", "audrey", "aurélie", "aurelie", "marie"];
  const langRank = l => { l = (l || "").replace("_", "-").toLowerCase(); return ["fr-fr", "fr-ca", "fr-be", "fr-ch"].indexOf(l) < 0 ? 4 : ["fr-fr", "fr-ca", "fr-be", "fr-ch"].indexOf(l); };
  const nameRank = n => PREF.some(p => (n || "").toLowerCase().indexOf(p) >= 0) ? 0 : 1;
  function load() {
    if (!has) return;
    list = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang || ""));
    list.sort((a, b) => (langRank(a.lang) - langRank(b.lang)) || (nameRank(a.name) - nameRank(b.name)));
    const saved = S.voice;
    chosen = list.find(v => v.name === saved) || list[0] || null;
    App.onVoices();
  }
  if (has) { setTimeout(load, 0); speechSynthesis.addEventListener ? speechSynthesis.addEventListener("voiceschanged", load) : (speechSynthesis.onvoiceschanged = load); }
  function clean(t) { return String(t).replace(/[↗↘]/g, "").replace(/\.\.\./g, ",").replace(/\(e\)|\(s\)/g, "").replace(/_+/g, " "); }
  function stop() { try { if (has) speechSynthesis.cancel(); } catch (e) {} if (audio) { audio.pause(); audio = null; } }
  function tts(text, o) {
    return new Promise(res => {
      if (!has) { App.toast({ fr: "La synthèse vocale n'est pas disponible dans ce navigateur.", en: "Speech synthesis is not available in this browser." }); return res(); }
      stop();
      const u = new SpeechSynthesisUtterance(clean(text));
      if (chosen) { u.voice = chosen; u.lang = chosen.lang; } else u.lang = "fr-FR";
      u.rate = o.rate === "slow" ? S.rateS : (typeof o.rate === "number" ? o.rate : S.rateN);
      u.pitch = o.pitch || 1;
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, 4000 + clean(text).length * 160);
      speechSynthesis.speak(u);
    });
  }
  function speak(text, o) {
    o = o || {};
    const base = DATA.config.audioBase;
    if (base && o.id && o.rate !== "slow") {
      return new Promise(res => {
        stop();
        audio = new Audio(base.replace(/\/$/, "") + "/" + o.id + ".mp3");
        audio.onended = () => res();
        audio.onerror = () => { audio = null; tts(text, o).then(res); };
        audio.play().catch(() => { audio = null; tts(text, o).then(res); });
      });
    }
    return tts(text, o);
  }
  return { has, speak, stop, load, get list() { return list; }, get chosen() { return chosen; },
    choose(name) { chosen = list.find(v => v.name === name) || chosen; Store.set("voice", chosen ? chosen.name : ""); } };
})();

/* ==========================================================================
   Micro : reconnaissance vocale et enregistrement
   ========================================================================== */
const Mic = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canRecord = !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let current = null, status = "unknown", conflict = false;
  const ERR = {
    "not-allowed": { fr: "Micro refusé. Autorise le micro (icône à gauche de l'adresse), puis recharge la page. Dans un aperçu intégré à une conversation, le micro est souvent bloqué : ouvre la page sur son propre lien.", en: "Microphone blocked. Allow the microphone (icon left of the address bar), then reload the page. Inside a preview embedded in a chat, the microphone is often blocked: open the page on its own link." },
    "no-speech": { fr: "Je n'ai rien entendu. Rapproche-toi du micro et réessaie.", en: "I heard nothing. Move closer to the microphone and try again." },
    "audio-capture": { fr: "Aucun micro détecté. Branche ou active un micro.", en: "No microphone found. Connect or turn on a microphone." },
    "network": { fr: "Pas de connexion : la reconnaissance vocale de ton navigateur a besoin d'Internet. Tu peux t'enregistrer et t'auto-évaluer.", en: "No connection: your browser's speech recognition needs the Internet. You can record yourself and self-assess." },
    "aborted": { fr: "Écoute interrompue. Réessaie.", en: "Listening stopped. Try again." },
    "busy": { fr: "Une écoute est déjà en cours.", en: "Listening is already in progress." }
  };
  function errMsg(code) { if (code === "service-not-allowed") code = "not-allowed"; return ERR[code] || ERR["aborted"]; }
  function recognitionOn() { return !!SR && S.mode !== "rec" && status !== "blocked" && !conflict; }
  function recognize(onInterim) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject("unsupported");
      if (current) return reject("busy");
      const r = new SR();
      r.lang = "fr-FR"; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
      let alts = null, settled = false;
      const end = (ok, v) => { if (settled) return; settled = true; current = null; ok ? resolve(v) : reject(v); };
      r.onresult = e => {
        const res = e.results[e.results.length - 1];
        if (res.isFinal) { alts = Array.from(res).map(a => a.transcript); status = "ok"; }
        else if (onInterim) onInterim(Array.from(e.results).map(x => x[0].transcript).join(" "));
      };
      r.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed") status = "blocked"; if (e.error === "audio-capture" && Mic.recording) conflict = true; end(false, e.error); };
      r.onend = () => alts ? end(true, alts) : end(false, "no-speech");
      current = r;
      try { r.start(); } catch (e) { end(false, "aborted"); }
    });
  }
  function abort() { if (current) { try { current.abort(); } catch (e) {} } }
  async function record() {
    if (!canRecord) throw "unsupported";
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/aac"];
    const mime = types.find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || "";
    const mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    const chunks = [];
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    Mic.recording = true;
    mr.start();
    return {
      stop() {
        return new Promise(res => {
          const fin = () => { stream.getTracks().forEach(t => t.stop()); Mic.recording = false; res(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || mime || "audio/webm" })) : null); };
          if (mr.state === "inactive") return fin();
          mr.onstop = fin; try { mr.stop(); } catch (e) { fin(); }
        });
      }
    };
  }
  return { SR, canRecord, iOS, recognize, abort, record, errMsg, recognitionOn, recording: false,
    get parallel() { return canRecord && !iOS && !conflict; },
    get status() { return status; }, set status(v) { status = v; } };
})();

/* ==========================================================================
   Comparaison attendu / entendu
   ========================================================================== */
const U = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"];
const T = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
function moins100(n) {
  if (n < 17) return U[n];
  if (n < 20) return "dix-" + U[n - 10];
  if (n < 70) { const t = Math.floor(n / 10), u = n % 10; return u === 0 ? T[t] : (u === 1 ? T[t] + " et un" : T[t] + "-" + U[u]); }
  if (n < 80) return n === 71 ? "soixante et onze" : "soixante-" + moins100(n - 60);
  return n === 80 ? "quatre-vingts" : "quatre-vingt-" + moins100(n - 80);
}
function nombreEnLettres(n) {
  n = Math.floor(n);
  if (n < 0 || n > 1000 || isNaN(n)) return String(n);
  if (n === 1000) return "mille";
  if (n < 100) return moins100(n);
  const h = Math.floor(n / 100), r = n % 100;
  const p = h === 1 ? "cent" : U[h] + " cent";
  return r === 0 ? (h > 1 ? p + "s" : p) : p + " " + moins100(r);
}
function tokens(s) {
  s = String(s).toLowerCase().replace(/[’`´ʼ]/g, "'");
  s = s.replace(/\d+/g, m => " " + nombreEnLettres(+m) + " ");
  s = s.replace(/[-‐‑]/g, " ").replace(/'/g, " ");
  s = s.replace(/[^\p{L}\p{N}\s]/gu, " ");
  return s.split(/\s+/).filter(Boolean);
}
function phonKey(w) {
  let s = w.replace(/ç/g, "s");
  s = stripAccents(s);
  if (s.length >= 6 && /ent$/.test(s)) s = s.slice(0, -3);
  s = s.replace(/ph/g, "f").replace(/qu/g, "k");
  s = s.replace(/^h/, "").replace(/([^csp])h/g, "$1");
  s = s.replace(/c(?=[eiy])/g, "s").replace(/c(?!h)/g, "k");
  s = s.replace(/([bcdfgklprstvz])\1/g, "$1");
  s = s.replace(/[stx]+$/, "");
  if (s.length >= 3 && !/[nm]e$/.test(s)) s = s.replace(/e$/, "");
  return s || w;
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
function subCost(a, b) {
  if (a === b) return 0;
  const A = stripAccents(a), B = stripAccents(b);
  if (A === B) return 0;
  if (phonKey(a) === phonKey(b)) return 0;
  const al = DATA.aliases && DATA.aliases[a]; if (al && al.indexOf(b) >= 0) return 0;
  if (a.length >= 4 && lev(A, B) === 1) return 0.5;
  return 1;
}
function align(exp, heard) {
  const n = exp.length, m = heard.length, INS = 0.3;
  const d = []; for (let i = 0; i <= n; i++) { d[i] = []; for (let j = 0; j <= m; j++) d[i][j] = 0; }
  for (let i = 1; i <= n; i++) d[i][0] = i;
  for (let j = 1; j <= m; j++) d[0][j] = j * INS;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + INS, d[i - 1][j - 1] + subCost(exp[i - 1], heard[j - 1]));
  const lab = new Array(n).fill("miss");
  let i = n, j = m;
  while (i > 0) {
    if (j > 0) {
      const c = subCost(exp[i - 1], heard[j - 1]);
      if (Math.abs(d[i][j] - (d[i - 1][j - 1] + c)) < 1e-9) { lab[i - 1] = c === 0 ? "ok" : (c === 0.5 ? "close" : "miss"); i--; j--; continue; }
      if (Math.abs(d[i][j] - (d[i][j - 1] + INS)) < 1e-9) { j--; continue; }
    }
    lab[i - 1] = "miss"; i--;
  }
  return lab;
}
/* expected : liste de formulations acceptées. Une formulation finissant par « * » est un motif : seul le début compte. */
function compare(expectedList, alts) {
  let best = null;
  expectedList.forEach(expText => {
    const prefix = /\*\s*$/.test(expText);
    const clean = expText.replace(/\*\s*$/, "").trim();
    const exp = tokens(clean);
    if (!exp.length) return;
    alts.forEach(alt => {
      let h = tokens(alt);
      if (prefix) h = h.slice(0, exp.length + 2);
      const lab = align(exp, h);
      const ok = lab.filter(x => x === "ok").length, cl = lab.filter(x => x === "close").length;
      const score = (ok + 0.5 * cl) / exp.length;
      if (!best || score > best.score) best = { score, lab, expText: clean, heard: alt, prefix };
    });
  });
  return best || { score: 0, lab: [], expText: expectedList[0] || "", heard: alts[0] || "" };
}
function verdict(score) {
  if (score >= 0.85) return { cls: "ok", ico: "✓", fr: "Très bien", en: "Very good" };
  if (score >= 0.6) return { cls: "close", ico: "~", fr: "Presque", en: "Almost" };
  return { cls: "miss", ico: "×", fr: "On réessaie", en: "Let's try again" };
}
/* Associe les étiquettes de jetons aux mots affichés */
function markWords(display, lab) {
  let k = 0;
  return display.split(/\s+/).filter(Boolean).map(w => {
    const n = tokens(w).length;
    if (!n) return { w, st: "none" };
    const part = lab.slice(k, k + n); k += n;
    const st = part.length && part.every(x => x === "ok") ? "ok" : (part.every(x => x === "miss") ? "miss" : "close");
    return { w, st };
  });
}
const normWord = w => tokens(w).join(" ");

/* ==========================================================================
   Progression et révision (Leitner)
/* ==========================================================================
   Widget « Je répète » (retour de prononciation, enregistrement, auto-évaluation)
   ========================================================================== */
const SB = {};
function sayBox(o) {
  /* o : { expected:[...], model, id, marks, onResult(score), label } */
  const id = uid("sb");
  SB[id] = Object.assign({ tries: 0, state: "ready", interim: "", res: null, myUrl: null, err: null, self: null }, o);
  return '<div class="say" id="' + id + '">' + sayInner(id) + "</div>";
}
function sayInner(id) {
  const b = SB[id]; const recOnly = !Mic.recognitionOn();
  let h = '<div class="row">';
  if (!recOnly) {
    const lbl = b.state === "listen" ? { fr: "J'écoute... parle maintenant", en: "Listening... speak now" } : b.state === "proc" ? { fr: "Je réfléchis...", en: "Processing..." } : (b.label || { fr: "Je répète", en: "I repeat" });
    h += '<button class="btn main mic ' + (b.state === "listen" ? "on" : "") + '" data-act="sb-listen" data-sb="' + id + '" aria-label="Je répète - I repeat"' + (b.state === "proc" ? " disabled" : "") + '><span aria-hidden="true">●</span> ' + F(lbl.fr) + "</button>";
  } else {
    const on = b.state === "rec";
    h += '<button class="btn main mic ' + (on ? "on" : "") + '" data-act="sb-rec" data-sb="' + id + '" aria-label="S’enregistrer - Record myself">' + (on ? '<span aria-hidden="true">■</span> ' + F("Arrêter") : '<span aria-hidden="true">●</span> ' + F("M'enregistrer")) + "</button>";
  }
  if (b.myUrl) h += '<button class="btn" data-act="sb-me" data-sb="' + id + '" aria-label="Écouter ma voix - Play my voice">' + F("Ma voix") + "</button>" +
    '<button class="btn" data-act="sb-modelme" data-sb="' + id + '" aria-label="Modèle puis moi - Model then me">' + F("Modèle puis moi") + "</button>";
  if (b.tries >= 3 && !(b.res && b.res.score >= 0.85)) h += '<button class="btn ghost" data-act="sb-skip" data-sb="' + id + '" aria-label="Passer - Skip">' + F("Passer") + "</button>";
  h += "</div>";
  h += '<div class="fb" aria-live="polite">';
  if (b.state === "listen" && b.interim) h += '<p class="heard">' + F(b.interim) + "</p>";
  if (b.err) h += '<p class="msg warn">' + biInline(Mic.errMsg(b.err)) + "</p>";
  if (b.res) h += feedbackHtml(id);
  if (recOnly && (b.myUrl || Mic.status === "blocked" || b.err === "not-allowed" || b.err === "audio-capture")) {
    h += '<p class="small">' + biInline({ fr: "Écoute le modèle, puis ta voix. Comment c'était ?", en: "Listen to the model, then to your voice. How was it?" }) + '</p><div class="row">' +
      [["1", "✓", "Réussi", "Got it"], ["0.7", "~", "Presque", "Almost"], ["0", "×", "À retravailler", "Needs work"]].map(x =>
        '<button class="btn self ' + (b.self === x[0] ? "sel" : "") + '" data-act="sb-self" data-sb="' + id + '" data-v="' + x[0] + '" aria-pressed="' + (b.self === x[0]) + '"><span aria-hidden="true">' + x[1] + "</span> " + F(x[2]) + "</button>").join("") + "</div>";
  }
  if (recOnly && !Mic.canRecord && !b.myUrl) {
    h += '<div class="row">' + [["1", "✓", "Réussi", "Got it"], ["0.7", "~", "Presque", "Almost"], ["0", "×", "À retravailler", "Needs work"]].map(x =>
      '<button class="btn self ' + (b.self === x[0] ? "sel" : "") + '" data-act="sb-self" data-sb="' + id + '" data-v="' + x[0] + '"><span aria-hidden="true">' + x[1] + "</span> " + F(x[2]) + "</button>").join("") + "</div>" +
      '<p class="small">' + biInline({ fr: "Ni micro ni enregistrement ici : dis la phrase à voix haute, puis évalue-toi.", en: "No microphone or recording here: say the sentence out loud, then assess yourself." }) + "</p>";
  }
  h += "</div>";
  return h;
}
function feedbackHtml(id) {
  const b = SB[id], r = b.res, v = verdict(r.score);
  const words = markWords(r.expText, r.lab);
  let h = '<div class="verdict ' + v.cls + '"><span class="ico" aria-hidden="true">' + v.ico + "</span> <strong>" + F(v.fr) + "</strong> " + E("(" + v.en + ")") + ' <span class="pct">' + Math.round(r.score * 100) + NB + "%</span></div>";
  h += '<p class="marked" lang="fr">' + words.map(x => x.st === "none" ? esc(typoFr(x.w)) : '<span class="w ' + x.st + '" title="' + (x.st === "ok" ? "compris" : x.st === "close" ? "presque" : "pas entendu") + '">' + esc(typoFr(x.w)) + '<span class="wi" aria-hidden="true">' + (x.st === "ok" ? "✓" : x.st === "close" ? "~" : "×") + "</span></span>").join(" ") + "</p>";
  h += '<p class="heard"><span class="lbl">' + biInline({ fr: "Le micro a compris", en: "The microphone heard" }) + " :</span> " + F(r.heard || "-") + "</p>";
  const help = words.filter(x => x.st === "miss" || x.st === "close").slice(0, 4);
  if (help.length) {
    h += '<ul class="help">' + help.map(x => {
      const k = normWord(x.w), lx = LEX[k] || LEX[k.split(" ").pop()];
      const snd = b.marks && (b.marks[k] || b.marks[x.w.toLowerCase().replace(/[^\p{L}']/gu, "")]);
      return "<li>" + F(x.w.replace(/[.,!?;:]/g, "")) + (lx ? ' <span class="resp">' + esc(lx[0]) + '</span> <span class="ipa">' + esc(lx[1]) + "</span>" : "") +
        ' <button class="btn tiny" data-act="speak" data-say="' + attr(x.w.replace(/[.,!?;:]/g, "")) + '" data-rate="s" aria-label="Écouter ce mot lentement - Hear this word slowly">' + F("Lent") + "</button>" +
        (snd && IDX.sound[snd] ? ' <a href="#cours-sons" class="snd" data-act="snd" data-sound="' + snd + '">' + F("Fiche son : " + IDX.sound[snd].title.fr) + "</a>" : "") + "</li>";
    }).join("") + "</ul>";
  }
  h += '<p class="note small">' + biInline({ fr: "Le micro devine souvent le bon mot même si l'accent est approximatif. Écoute-toi aussi.", en: "The microphone often guesses the right word even when the accent is approximate. Listen to yourself too." }) + "</p>";
  return h;
}
function sbRefresh(id) { const el = document.getElementById(id); if (el) el.innerHTML = sayInner(id); }
async function sbListen(id) {
  const b = SB[id]; if (!b || b.state !== "ready") { if (b && b.state === "listen") Mic.abort(); return; }
  Voice.stop();
  b.state = "listen"; b.err = null; b.interim = ""; sbRefresh(id);
  let rec = null;
  const recP = Mic.parallel ? Mic.record().then(r => (rec = r)).catch(() => null) : Promise.resolve(null);
  try {
    const alts = await Mic.recognize(t => { b.interim = t; const el = document.querySelector("#" + id + " .fb"); if (el) el.innerHTML = '<p class="heard">' + F(t) + "</p>"; });
    b.state = "proc"; sbRefresh(id);
    b.res = compare(b.expected, alts); b.tries++;
    if (b.onResult) b.onResult(b.res.score, b);
  } catch (e) {
    b.err = e === "unsupported" ? null : e;
    if (e === "not-allowed" || e === "service-not-allowed") App.micBlocked();
  }
  await recP; if (rec) b.myUrl = await rec.stop();
  b.state = "ready"; sbRefresh(id);
}
async function sbRec(id) {
  const b = SB[id];
  if (b.state === "rec") { b.state = "ready"; b.myUrl = b._rec ? await b._rec.stop() : null; b._rec = null; b.tries++; sbRefresh(id); return; }
  Voice.stop();
  try { b._rec = await Mic.record(); b.state = "rec"; b.err = null; }
  catch (e) { b.err = (e && e.name === "NotAllowedError") ? "not-allowed" : "audio-capture"; if (b.err === "not-allowed") App.micBlocked(); }
  sbRefresh(id);
}
function play(url) { return new Promise(res => { const a = new Audio(url); a.onended = res; a.onerror = res; a.play().catch(res); }); }

/* ==========================================================================
   Progression et révision espacée (Leitner)
   ========================================================================== */
const Prog = {
  all() { return Store.get("prog", {}); },
  record(id, score) {
    const p = this.all(); const c = p[id] || { box: 1, tries: 0, last: null, seen: null };
    c.tries++; c.last = Math.round(score * 100); c.seen = todayN();
    if (score >= 0.85) c.box = Math.min(3, c.box + 1); else if (score < 0.6) c.box = 1;
    p[id] = c; Store.set("prog", p);
  },
  hard(id) { const p = this.all(); const c = p[id] || { box: 1, tries: 0, last: null, seen: null }; c.box = 1; c.seen = todayN() - 1; p[id] = c; Store.set("prog", p); },
  flagTurn(key) { const r = Store.get("rpflag", {}); r[key] = true; Store.set("rpflag", r); this.hard("rp:" + key); },
  due(n) {
    const INT = { 1: 1, 2: 2, 3: 4 }, now = todayN(), p = this.all(), items = [];
    PARTS.filter(x => x.n < n).forEach(x => x.cards.forEach(c => items.push(c)));
    Object.keys(Store.get("rpflag", {})).forEach(k => {
      const [pn, ti] = k.split("#"); const part = IDX.part[+pn];
      if (part && part.n < n && part.rp && part.rp.turnsN[+ti]) { const t = part.rp.turnsN[+ti]; items.push({ id: "rp:" + k, fr: t.model, en: t.en, resp: "", ipa: "", accept: t.accept, review: true }); }
    });
    const seenOnce = items.filter(c => p[c.id]);
    const fresh = items.filter(c => !p[c.id]);
    const due = seenOnce.filter(c => now - p[c.id].seen >= INT[p[c.id].box]).sort((a, b) => p[a.id].box - p[b.id].box);
    return due.concat(shuffle(fresh)).slice(0, 8);
  }
};
function isDone(key) { return !!Store.get("done", {})[key]; }

/* ==========================================================================
   Rendu commun : boutons d'écoute, cartes, sons, tableaux, verbes
   ========================================================================== */
function speakBtns(text, o) {
  o = o || {};
  const d = ' data-say="' + attr(text) + '"' + (o.id ? ' data-id="' + attr(o.id) + '"' : "") + (o.pitch ? ' data-pitch="' + o.pitch + '"' : "");
  return '<button class="btn" data-act="speak"' + d + ' data-rate="n" aria-label="Écouter - Listen"><span aria-hidden="true">▶</span> ' + F("Écouter") + "</button>" +
    (o.noSlow ? "" : '<button class="btn" data-act="speak"' + d + ' data-rate="s" aria-label="Écouter lentement - Listen slowly">' + F("Lent") + "</button>");
}
const tinyPlay = (t, rate) => '<button class="btn tiny" data-act="speak" data-say="' + attr(t) + '" data-rate="' + (rate || "n") + '" aria-label="Écouter - Listen"><span aria-hidden="true">▶</span></button>';
function cardHtml(c, o) {
  o = o || {};
  let h = '<article class="card' + (o.compact ? " compact" : "") + '" id="card-' + attr(c.id) + '">';
  h += '<p class="fr big" lang="fr">' + esc(typoFr(c.fr)) + "</p>";
  if (c.resp) h += '<p class="phon"><span class="resp">' + esc(c.resp) + '</span> <span class="ipa">' + esc(c.ipa) + "</span></p>";
  h += '<p class="tr" lang="en">' + esc(typoEn(c.en)) + "</p>";
  if (c.note && !o.compact) h += '<p class="note small" lang="fr">' + esc(typoFr(c.note)) + "</p>";
  h += '<div class="row">' + speakBtns(c.fr, { id: c.id });
  if (o.practice && String(c.id).indexOf("rp:") !== 0) h += '<button class="btn ghost" data-act="hard" data-id="' + attr(c.id) + '" aria-label="Difficile, à revoir - Hard, review it">' + F("Difficile") + "</button>";
  h += "</div>";
  if (o.practice) h += sayBox({ expected: c.accept ? c.accept.concat([c.fr]) : [c.fr], model: c.fr, id: c.id, onResult: s => Prog.record(c.id, s) });
  return h + "</article>";
}
function soundHtml(s, o) {
  o = o || {};
  let h = '<article class="sound" id="snd-' + attr(s.id) + '"><h4>' + biInline(s.title) + "</h4>" + bi(s.how);
  h += '<ul class="ex">' + s.examples.map(x => '<li><span class="fr" lang="fr">' + esc(typoFr(x.fr)) + '</span> <span class="phon"><span class="resp">' + esc(x.resp) + '</span> <span class="ipa">' + esc(x.ipa) + "</span></span> " + speakBtns(x.fr) + "</li>").join("") + "</ul>";
  if (s.pairs.length) h += '<p class="pairs"><span class="lbl">' + biInline({ fr: "Paires de mots", en: "Word pairs" }) + " :</span> " + s.pairs.map(p =>
    '<span class="pair"><button class="btn tiny" data-act="speak" data-say="' + attr(p.a) + '" data-rate="s">' + F(p.a) + '</button> / <button class="btn tiny" data-act="speak" data-say="' + attr(p.b) + '" data-rate="s">' + F(p.b) + "</button></span>").join(" ") + "</p>";
  if (o.lab) {
    if (s.pairs.length) h += pairGame(s);
    const words = []; s.pairs.forEach(p => { if (words.indexOf(p.a) < 0) words.push(p.a); if (words.indexOf(p.b) < 0) words.push(p.b); });
    const list = words.length ? words : s.examples.map(x => x.fr);
    h += '<details class="sayit"><summary>' + biInline({ fr: "Dis-les : chaque mot à voix haute", en: "Say them: each word out loud" }) + "</summary>" +
      list.map(w => '<div class="mini"><p class="fr" lang="fr">' + esc(typoFr(w)) + '</p><div class="row">' + speakBtns(w) + "</div>" + sayBox({ expected: [w], model: w }) + "</div>").join("") + "</details>";
  }
  return h + "</article>";
}
function cellHtml(c) {
  if (c == null) return "";
  if (typeof c === "string") return '<span lang="fr">' + esc(typoFr(c)) + "</span>";
  let h = "";
  if (c.fr != null) h += F(c.fr);
  if (c.en != null) h += (c.fr != null ? '<br><span class="en small" lang="en">' : '<span lang="en">') + esc(typoEn(c.en)) + "</span>";
  if (c.speak) h += " " + tinyPlay(c.say || c.fr);
  return h;
}
function tableHtml(head, rows, cls) {
  return '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>" + head.map(x => "<th>" + (typeof x === "string" ? F(x) : biInline(x)) + "</th>").join("") + "</tr></thead><tbody>" +
    rows.map(r => "<tr>" + r.map(c => "<td>" + cellHtml(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
}
const SUBJ = ["je", "tu", "il", "nous", "vous", "ils"];
function verbTable(v, tenses) {
  tenses = tenses || ["pc", "pr", "fu"];
  const NAMES = { pc: { fr: "Passé composé", en: "Past" }, pr: { fr: "Présent", en: "Present" }, fu: { fr: "Futur simple", en: "Future" } };
  const EN = { pc: "enPc", pr: "enPr", fu: "enFu" };
  return '<div class="scroll"><table class="conj"><thead><tr><th>' + biInline({ fr: "Sujet", en: "Subject" }) + "</th>" + tenses.map(t => "<th>" + biInline(NAMES[t]) + "</th>").join("") + "</tr></thead><tbody>" +
    SUBJ.map((s, i) => "<tr><td>" + F(s) + "</td>" + tenses.map(t => '<td><span lang="fr">' + esc(typoFr(v[t][i])) + "</span> " + tinyPlay(v[t][i].replace(/\(e\)|\(s\)/g, "")) + '<br><span class="en small" lang="en">' + esc(v[EN[t]][i]) + "</span></td>").join("") + "</tr>").join("") + "</tbody></table></div>";
}
function modalsHtml() {
  return '<div class="scroll"><table><thead><tr><th>Modal</th><th>' + biInline({ fr: "Équivalent", en: "Equivalent" }) + "</th><th>" + biInline({ fr: "Emploi", en: "Use" }) + "</th><th>" + biInline({ fr: "Exemple", en: "Example" }) + "</th></tr></thead><tbody>" +
    REF.modals.map(r => '<tr><td lang="en"><strong>' + esc(r.modal) + "</strong></td><td>" + F(r.eq) + "</td><td>" + F(r.use) + "</td><td>" + F(r.ex.fr) + " " + tinyPlay(r.ex.fr) + '<br><span class="en small" lang="en">' + esc(typoEn(r.ex.en)) + "</span></td></tr>").join("") + "</tbody></table></div>" +
    '<p class="small">' + biInline({ fr: "Les équivalences dépendent du contexte et ne sont pas toujours littérales. Les formes en -rais (conditionnel) sont à retenir comme expressions.", en: "Equivalents depend on context and are not always literal. Forms ending in -rais (conditional) are to be learned as set expressions." }) + "</p>";
}
function alphabetHtml(practice) {
  return '<div class="alpha">' + REF.alphabet.map(a => '<button class="letter" data-act="speak" data-say="' + attr(a.say) + '" data-rate="n" aria-label="Lettre ' + a.l + '"><span class="L">' + a.l + '</span><span class="phon"><span class="resp">' + esc(a.resp) + '</span><span class="ipa">' + esc(a.ipa) + "</span></span></button>").join("") + "</div>" +
    (practice ? '<div class="spell"><p>' + biInline({ fr: "Écoute ton nom épelé, puis épelle-le à voix haute : B - U - S - H - R - O - H.", en: "Listen to your name spelled out, then spell it out loud: B - U - S - H - R - O - H." }) + '</p><div class="row">' +
      '<button class="btn" data-act="speak" data-say="bé, u, esse, ache, erre, o, ache" data-rate="s"><span aria-hidden="true">▶</span> ' + F("Bushroh épelé") + "</button></div>" + sayBox({ expected: ["b u s h r o h", "bé u esse ache erre o ache"], model: "bé, u, esse, ache, erre, o, ache" }) + "</div>" : "");
}
function numGrid(max) {
  const list = REF.numbers.filter(x => +x[0].replace(/\s/g, "") <= max);
  return '<div class="numgrid">' + list.map(x => '<button class="num" data-act="speak" data-say="' + attr(x[1]) + '" data-rate="n" aria-label="' + attr(x[1]) + '"><span class="n">' + esc(x[0]) + '</span> <span lang="fr">' + esc(x[1]) + '</span><span class="phon"><span class="resp">' + esc(x[2]) + "</span></span></button>").join("") + "</div>";
}

/* ==========================================================================
   Shadowing guidé
   ========================================================================== */
const SHADOW_STEPS = [
  { fr: "Écouter sans lire, deux ou trois fois.", en: "Listen without reading, two or three times." },
  { fr: "Écouter en lisant : texte, prononciation et traduction.", en: "Listen while reading: text, pronunciation and translation." },
  { fr: "Construire la phrase par la fin : un morceau de plus à chaque fois.", en: "Build the sentence from the end: one more chunk each time." },
  { fr: "Shadowing décalé : répète juste derrière la voix.", en: "Delayed shadowing: repeat just behind the voice." },
  { fr: "Shadowing simultané : parle en même temps que la voix.", en: "Simultaneous shadowing: speak at the same time as the voice." },
  { fr: "Dire seule, sans modèle, avec le retour du micro.", en: "Say it alone, without the model, with microphone feedback." },
  { fr: "Comparer : écoute le modèle puis ta voix.", en: "Compare: listen to the model, then to your voice." },
  { fr: "Varier : change un mot dans « Construire ta phrase ».", en: "Vary: change a word in \"Build your sentence\"." } ];
let SEQ = 0;
async function playSeq(items) {
  const my = ++SEQ;
  for (const it of items) {
    if (my !== SEQ) return;
    await Voice.speak(it.t, { rate: it.r || "normal" });
    if (my !== SEQ) return;
    if (it.p) await sleep(it.p);
  }
}
function stopSeq() { SEQ++; Voice.stop(); }
function gapFor(t) { return Math.max(1300, t.split(/\s+/).length * 520); }
function backchain(t) {
  const w = t.split(/\s+/).filter(Boolean), n = w.length;
  if (n <= 1) return [t];
  const step = n <= 4 ? 1 : Math.ceil(n / 4), out = [];
  for (let k = step; k < n; k += step) out.push(w.slice(n - k).join(" "));
  out.push(t);
  return out;
}
function shadowCard(c, i, total) {
  const id = uid("sh");
  let h = '<article class="card shadow" id="' + id + '"><p class="small muted">' + F("Phrase " + (i + 1) + " / " + total) + "</p>";
  h += '<div class="row">' + speakBtns(c.fr, { id: c.id }) + '<button class="btn ghost" data-act="sh-show" data-sh="' + id + '" aria-expanded="false">' + F("Afficher le texte") + "</button></div>";
  h += '<div class="shtext" hidden><p class="fr big" lang="fr">' + esc(typoFr(c.fr)) + '</p><p class="phon"><span class="resp">' + esc(c.resp) + '</span> <span class="ipa">' + esc(c.ipa) + '</span></p><p class="tr" lang="en">' + esc(typoEn(c.en)) + "</p>" + (c.note ? '<p class="note small" lang="fr">' + esc(typoFr(c.note)) + "</p>" : "") + "</div>";
  h += '<div class="row"><button class="btn" data-act="sh-back" data-say="' + attr(c.fr) + '">' + F("Par la fin") + '</button><button class="btn" data-act="sh-delay" data-say="' + attr(c.fr) + '">' + F("Décalé ×3") + '</button><button class="btn" data-act="sh-simul" data-say="' + attr(c.fr) + '">' + F("Simultané ×3") + '</button><button class="btn ghost" data-act="sh-stop" aria-label="Arrêter - Stop"><span aria-hidden="true">■</span> ' + F("Stop") + "</button></div>";
  h += sayBox({ expected: [c.fr], model: c.fr, id: c.id, label: { fr: "Je dis seule", en: "I say it alone" }, onResult: s => Prog.record(c.id, s) });
  return h + "</article>";
}
function shadowGuide() {
  return '<details class="guide"><summary>' + biInline({ fr: "La méthode en 8 étapes", en: "The 8-step method" }) + '</summary><ol class="steps">' + SHADOW_STEPS.map(s => "<li>" + bi(s, "span") + "</li>").join("") + "</ol>" +
    bi({ fr: "« Par la fin » joue la phrase morceau par morceau, en commençant par la fin. « Décalé » laisse un silence après chaque lecture pour que tu répètes. « Simultané » enchaîne trois lectures pour parler en même temps.", en: "\"Par la fin\" plays the sentence chunk by chunk, starting from the end. \"Décalé\" leaves a silence after each reading so you can repeat. \"Simultané\" plays three readings in a row so you can speak along." }) + "</details>";
}

/* ==========================================================================
   Construire ta phrase
   ========================================================================== */
const BT = {};
function buildTask(t, k) {
  const id = uid("bt");
  BT[id] = { t, order: t.tiles ? shuffle(t.tiles.map((x, i) => i)) : [], picked: [], ok: null };
  return '<div class="task" id="' + id + '">' + btInner(id, k) + "</div>";
}
function btInner(id, k) {
  const b = BT[id], t = b.t;
  let h = '<p class="cue" lang="en"><span class="lbl">' + (k != null ? k + ". " : "") + "</span>" + esc(typoEn(t.cue)) + "</p>";
  if (t.free) {
    h += '<p class="small">' + biInline({ fr: "Construis ta propre phrase avec les cadres du cours, puis dis-la.", en: "Build your own sentence with the lesson frames, then say it." }) + '</p><div class="row"><button class="btn ghost" data-act="speak" data-say="' + attr(t.model) + '" data-rate="n"><span aria-hidden="true">▶</span> ' + F("Écouter un exemple") + "</button></div>";
    return h + sayBox({ expected: t.free.concat([t.model]), model: t.model, label: { fr: "Je dis ma phrase", en: "I say my sentence" } });
  }
  h += '<div class="line" aria-live="polite">' + (b.picked.length ? b.picked.map((ti, j) => '<button class="tile on" data-act="bt-un" data-bt="' + id + '" data-j="' + j + '">' + esc(typoFr(t.tiles[ti])) + "</button>").join("") : '<span class="muted small">' + biInline({ fr: "Touche les blocs dans l'ordre", en: "Tap the blocks in order" }) + "</span>") + "</div>";
  h += '<div class="tiles">' + b.order.map(ti => '<button class="tile" data-act="bt-pick" data-bt="' + id + '" data-i="' + ti + '"' + (b.picked.indexOf(ti) >= 0 ? " disabled" : "") + ">" + esc(typoFr(t.tiles[ti])) + "</button>").join("") + "</div>";
  h += '<div class="row"><button class="btn main" data-act="bt-check" data-bt="' + id + '">' + F("Vérifier") + '</button><button class="btn ghost" data-act="bt-clear" data-bt="' + id + '">' + F("Effacer") + "</button></div>";
  if (b.ok === true) h += '<div class="msg ok"><p><span aria-hidden="true">✓ </span>' + biInline({ fr: "Bien construit.", en: "Well built." }) + '</p><p class="fr big" lang="fr">' + esc(typoFr(t.ans[0])) + "</p>" + '<p class="small">' + biInline({ fr: "Maintenant, dis-la à voix haute.", en: "Now say it out loud." }) + '</p><div class="row">' + speakBtns(t.ans[0]) + "</div>" + sayBox({ expected: t.ans, model: t.ans[0] }) + "</div>";
  if (b.ok === false) h += '<p class="msg miss"><span aria-hidden="true">× </span>' + biInline({ fr: "Pas encore. " + t.hint.fr, en: "Not yet. " + t.hint.en }) + "</p>";
  return h;
}
function btRefresh(id) { const el = document.getElementById(id); if (el) el.innerHTML = btInner(id); }

/* ==========================================================================
   Quiz des nuances (bilans)
   ========================================================================== */
const QZ = {};
function quizWidget(list) {
  const id = uid("qz"); QZ[id] = { list, ans: {} };
  return '<div class="quiz" id="' + id + '">' + qzInner(id) + "</div>";
}
function qzInner(id) {
  const z = QZ[id];
  let h = '<ol class="qlist">' + z.list.map((q, i) => {
    const a = z.ans[i];
    return "<li>" + bi(q.q, "span") + '<div class="row">' + q.opts.map((o, j) => '<button class="btn choice ' + (a != null ? (j === q.a ? "ok" : (a === j ? "miss" : "")) : "") + '" data-act="qz" data-qz="' + id + '" data-i="' + i + '" data-j="' + j + '"' + (a != null ? " disabled" : "") + '><span lang="fr">' + esc(typoFr(o)) + "</span>" + (a != null && j === q.a ? ' <span aria-hidden="true">✓</span>' : "") + (a === j && j !== q.a ? ' <span aria-hidden="true">×</span>' : "") + "</button>").join("") + "</div>" +
      (a != null ? '<p class="' + (a === q.a ? "okt" : "misst") + '">' + (a === q.a ? "✓ " : "× ") + biInline(q.why) + "</p>" : "") + "</li>";
  }).join("") + "</ol>";
  const done = Object.keys(z.ans).length, good = z.list.filter((q, i) => z.ans[i] === q.a).length;
  if (done === z.list.length) h += '<p class="verdict ' + (good === done ? "ok" : "miss") + '"><span class="ico" aria-hidden="true">' + (good === done ? "✓" : "~") + "</span> " + F("Score : " + good + " / " + done) + '</p><button class="btn" data-act="qz-redo" data-qz="' + id + '">' + F("Recommencer") + "</button>";
  return h;
}

/* ==========================================================================
   Labo des sons : « A ou B ? » et jeu des nombres
   ========================================================================== */
const PG = {};
function pairGame(s) {
  const id = uid("pg"); PG[id] = { s, n: 0, score: 0, cur: null, ans: null };
  return '<div class="game" id="' + id + '">' + pgInner(id) + "</div>";
}
function pgInner(id) {
  const g = PG[id];
  let h = '<p class="lbl">' + biInline({ fr: "Jeu : A ou B ? Écoute et choisis le mot entendu.", en: "Game: A or B? Listen and choose the word you heard." }) + "</p>";
  if (g.n >= 6) return h + '<p class="verdict ' + (g.score >= 5 ? "ok" : "miss") + '"><span class="ico" aria-hidden="true">' + (g.score >= 5 ? "✓" : "~") + "</span> " + F("Score : " + g.score + " / 6") + '</p><button class="btn" data-act="pg-restart" data-pg="' + id + '">' + F("Rejouer") + "</button>";
  h += '<p class="small">' + F("Tirage " + (g.n + 1) + " / 6") + '</p><div class="row"><button class="btn main" data-act="pg-play" data-pg="' + id + '"><span aria-hidden="true">▶</span> ' + F(g.cur ? "Réécouter" : "Écouter un mot") + "</button></div>";
  if (g.cur) {
    h += '<div class="row">' + ["a", "b"].map(k => '<button class="btn choice ' + (g.ans ? (k === g.cur.side ? "ok" : (g.ans === k ? "miss" : "")) : "") + '" data-act="pg-pick" data-pg="' + id + '" data-v="' + k + '"' + (g.ans ? " disabled" : "") + '><span lang="fr">' + esc(g.cur.pair[k]) + "</span>" + (g.ans && k === g.cur.side ? ' <span aria-hidden="true">✓</span>' : "") + "</button>").join("") + "</div>";
    if (g.ans) h += '<p aria-live="polite" class="' + (g.ans === g.cur.side ? "okt" : "misst") + '">' + (g.ans === g.cur.side ? "✓ " + biInline({ fr: "Bien entendu", en: "Well heard" }) : "× " + biInline({ fr: "C'était « " + g.cur.pair[g.cur.side] + " »", en: "It was \"" + g.cur.pair[g.cur.side] + "\"" })) + '</p><button class="btn" data-act="pg-next" data-pg="' + id + '">' + F("Suivant") + "</button>";
  }
  return h;
}
const NG = {};
function rndNum(max) { if (max <= 100) return Math.floor(Math.random() * (max + 1)); return pick([100, 150, 200, 250, 300, 400, 450, 500, 600, 700, 750, 800, 900, 1000]); }
function numbersGame(max) {
  const id = uid("ng"); NG[id] = { max, n: null, typed: "", ok: null, say: rndNum(max) };
  return '<div class="game" id="' + id + '">' + ngInner(id) + "</div>";
}
function ngInner(id) {
  const g = NG[id];
  let h = "<h4>" + biInline({ fr: "Jeu des nombres", en: "Numbers game" }) + "</h4>";
  h += "<p>" + biInline({ fr: "1. Écoute un nombre et tape-le en chiffres.", en: "1. Listen to a number and type it in digits." }) + "</p>";
  h += '<div class="row"><button class="btn main" data-act="ng-play" data-ng="' + id + '"><span aria-hidden="true">▶</span> ' + F(g.n == null ? "Écouter un nombre" : "Réécouter") + "</button>";
  if (g.n != null) h += '<label class="sr" for="' + id + '-in">Nombre entendu</label><input id="' + id + '-in" class="inp num-in" inputmode="numeric" autocomplete="off" value="' + attr(g.typed) + '" data-ng="' + id + '"><button class="btn" data-act="ng-check" data-ng="' + id + '">' + F("Vérifier") + "</button>";
  h += "</div>";
  if (g.ok != null) h += '<p aria-live="polite" class="' + (g.ok ? "okt" : "misst") + '">' + (g.ok ? "✓ " + biInline({ fr: "Exact : " + nombreEnLettres(g.n), en: "Correct" }) : "× " + biInline({ fr: "C'était " + g.n + " (" + nombreEnLettres(g.n) + ")", en: "It was " + g.n })) + "</p>";
  h += "<p>" + biInline({ fr: "2. Dis ce nombre à voix haute.", en: "2. Say this number out loud." }) + '</p><p class="bignum" lang="fr">' + g.say + '</p><div class="row"><button class="btn" data-act="ng-new" data-ng="' + id + '">' + F("Autre nombre") + "</button></div>";
  h += sayBox({ expected: [nombreEnLettres(g.say)], model: nombreEnLettres(g.say) });
  return h;
}

/* ==========================================================================
   Écrire puis parler : exercices avec indices + générateur
   ========================================================================== */
const MARKERS = { PC: ["Hier", "Avant-hier", "Hier soir"], PR: ["Aujourd'hui", "En ce moment", "Maintenant"], FU: ["Demain", "La semaine prochaine", "Bientôt", "Demain soir"] };
const MARK_EN = { "Hier": "Yesterday", "Avant-hier": "The day before yesterday", "Hier soir": "Last night", "Hier matin": "Yesterday morning", "Hier à midi": "Yesterday at noon", "Aujourd'hui": "Today", "En ce moment": "At the moment", "Maintenant": "Now", "Demain": "Tomorrow", "Demain matin": "Tomorrow morning", "La semaine prochaine": "Next week", "Bientôt": "Soon", "Demain soir": "Tomorrow night" };
const COMPL = {
  "être": [["au marché", "at the market"], ["à la maison", "at home"], ["en retard", "late"], ["au restaurant", "at the restaurant"]],
  "avoir": [["de la monnaie", "change"], ["une question", "a question"], ["de la visite", "visitors"]],
  "faire": [["la cuisine", "the cooking"], ["le ménage", "the housework"], ["une vidéo", "a video", null, 1]],
  "aller": [["au marché", "to the market"], ["à la maison", "home"], ["chez la voisine", "to the neighbour's house"], ["au centre-ville", "downtown"]],
  "venir": [["chez moi", "to my place", [0, 3]], ["au café", "to the café"], ["à la fête", "to the party"]],
  "parler": [["avec la voisine", "with the neighbour"], ["anglais", "English"], ["français", "French"]],
  "habiter": [["au Bénin", "in Benin"], ["à Cotonou", "in Cotonou"], ["près d'ici", "near here"]],
  "aimer": [["la musique", "music"], ["la cuisine béninoise", "Beninese food"], ["le Bénin", "Benin"]],
  "vouloir": [["un jus", "a juice"], ["de l'eau", "some water"], ["des mangues", "some mangoes"]],
  "pouvoir": [["parler français", "speak French"], ["payer en espèces", "pay in cash"], ["prendre un zemidjan", "take a zemidjan"]],
  "devoir": [["parler français", "speak French"], ["payer en espèces", "pay in cash"], ["prendre un zemidjan", "take a zemidjan"]],
  "savoir": [["où est le marché", "where the market is"], ["parler un peu français", "how to speak a little French"]],
  "connaître": [["le quartier", "the neighbourhood"], ["ma voisine", "my neighbour"], ["Cotonou", "Cotonou"]],
  "prendre": [["un zemidjan", "a zemidjan"], ["un taxi", "a taxi"], ["le bus", "the bus"], ["du riz", "some rice"]],
  "donner": [["un cadeau à ma voisine", "a gift to my neighbour"], ["mon numéro", "my number", [1, 2, 3, 4, 5]]],
  "dire": [["bonjour à tout le monde", "hello to everyone"], ["au revoir", "goodbye"]],
  "voir": [["ma voisine", "my neighbour"], ["le marché", "the market"], ["des tomates", "some tomatoes"]],
  "manger": [["du riz", "rice"], ["du poisson", "fish"], ["des mangues", "mangoes"]],
  "boire": [["de l'eau", "water"], ["du jus", "juice"], ["un thé", "a tea"]],
  "dormir": [["chez des amis", "at some friends' house"], ["tard", "late"], ["bien", "well"]]
};
const PC_EXCL = { "savoir": true, "connaître": true };
const PC_ETRE_ONLY = { "être": ["en retard"] };
const NOUN_SUBJ = { 2: [["mon voisin", "my neighbour"], ["le chauffeur", "the driver"]], 5: [["mes amis", "my friends"]] };
const EN_SUBJ = ["I", "you", "he", "we", "you", "they"];
function subjectsFor(n) { let s = [0]; REF.subjectsFrom.forEach(x => { if (n >= x[0]) s = x[1]; }); return s; }
function tensesFor(n) { const t = []; if (n >= REF.tensePart.PR) t.push("PR"); if (n >= REF.tensePart.PC) t.push("PC"); if (n >= REF.tensePart.FU) t.push("FU"); return t; }
function canGenerate(n) { return tensesFor(n).length && REF.verbs.some(v => !v.extra && (REF.verbPart[v.inf] || 99) <= n); }
function genItem(n) {
  const verbs = REF.verbs.filter(v => !v.extra && (REF.verbPart[v.inf] || 99) <= n && COMPL[v.inf]);
  const tenses = tensesFor(n), subs = subjectsFor(n);
  if (!verbs.length || !tenses.length) return null;
  for (let tries = 0; tries < 80; tries++) {
    const v = pick(verbs), t = pick(tenses);
    if (t === "PC" && PC_EXCL[v.inf]) continue;
    if (t === "PC" && v.aux === "être" && n < REF.tensePart.PCE) continue;
    let si = pick(subs);
    if (t === "PC" && v.aux === "être") { const ok = [0, 2, 5].filter(x => subs.indexOf(x) >= 0); if (!ok.length) continue; si = pick(ok); }
    const c = pick(COMPL[v.inf]);
    if (Array.isArray(c[2]) && c[2].indexOf(si) >= 0) continue;
    if (t === "PC" && PC_ETRE_ONLY[v.inf] && PC_ETRE_ONLY[v.inf].indexOf(c[0]) < 0) continue;
    const k = t === "PC" ? "pc" : t === "PR" ? "pr" : "fu";
    const form = v[k][si], enForm = v["en" + k[0].toUpperCase() + k[1]][si];
    const mk = pick(MARKERS[t]);
    const m = form.match(/^(j')(.*)$/) || form.match(/^(\S+\s)(.*)$/);
    let subjFr = m[1], ans = m[2], subjEn = EN_SUBJ[si];
    let enVerb = enForm.replace(/^\S+\s/, "");
    if (/ \/ /.test(enVerb)) { const alt = enVerb.split(" / "); const head = alt[0].split(" "); const last = head.pop(); const alts = [last].concat(alt.slice(1)); enVerb = head.concat([alts[c[3] || 0] || last]).join(" "); }
    if (NOUN_SUBJ[si] && Math.random() < 0.4) { const ns = pick(NOUN_SUBJ[si]); subjFr = ns[0] + " "; subjEn = ns[1]; }
    return { id: "gen-" + v.inf + "-" + t + "-" + si + "-" + COMPL[v.inf].indexOf(c) + "-" + mk, gen: true, t, verb: v.inf, pre: mk + ", " + subjFr, ans, post: " " + c[0] + ".", en: (MARK_EN[mk] + " " + subjEn + " " + enVerb + " " + c[1] + ".").replace(/\s+/g, " ") };
  }
  return null;
}
const EX = {};
function exPool(part) {
  const won = Store.get("ex", {});
  let own = part.exItems.slice(), refNow = [], refBefore = [];
  if (part.bilan) PARTS.filter(p => p.bloc === part.bloc && !p.bilan).forEach(p => own = own.concat(p.exItems));
  REF.exercises.forEach(e => { if (won[e.id]) return; if (e.part === part.n) refNow.push(e); else if (e.part < part.n) refBefore.push(e); });
  if (part.bilan) { refNow = refNow.concat(refBefore); refBefore = []; }
  return shuffle(own).concat(shuffle(refNow), shuffle(refBefore).slice(0, 6));
}
function exWidget(part) {
  const id = uid("ex");
  EX[id] = { part, queue: exPool(part), item: null, last: null, hints: 0, solved: false, corr: false, msg: null, val: "", count: 0 };
  exNext(id, true);
  return '<div class="exw" id="' + id + '">' + exInner(id) + "</div>";
}
function exNext(id, silent) {
  const x = EX[id];
  let it = null;
  if (!x.queue.length && !canGenerate(x.part.n)) x.queue = exPool(x.part).filter(e => e.id !== x.last);
  while (x.queue.length && !it) { const c = x.queue.shift(); if (!x.last || c.id !== x.last) it = c; }
  if (!it && canGenerate(x.part.n)) { for (let k = 0; k < 10 && !it; k++) { const g = genItem(x.part.n); if (g && g.id !== x.last) it = g; } }
  x.item = it; x.last = it ? it.id : null; x.hints = 0; x.solved = false; x.corr = false; x.msg = null; x.val = ""; x.count++;
  if (!silent) { const el = document.getElementById(id); if (el) { el.innerHTML = exInner(id); const i = el.querySelector("input"); if (i) i.focus(); } }
}
const T_NAME = { PC: { fr: "passé composé", en: "passé composé (past)" }, PR: { fr: "présent", en: "present" }, FU: { fr: "futur simple", en: "future" } };
const markerOf = pre => pre.split(",")[0].trim();
function maskAns(a) {
  return a.split(" ").map(w => w.length === 1 ? "_" : w.length === 2 ? w[0] + "_" : w.split("").map((ch, i) => (i === 0 || i === w.length - 1 || ch === "'" || ch === "-") ? ch : "_").join("")).join("   ");
}
function hint(x, n) {
  const it = x.item;
  if (n === 3) return { fr: "Réponse : " + maskAns(it.ans), en: "Answer: first and last letters shown." };
  if (it.h && it.h[n - 1]) return it.h[n - 1];
  const mk = markerOf(it.pre);
  if (n === 1) {
    const why = { PC: { fr: "l'action est finie", en: "the action is finished" }, PR: { fr: "l'action se passe maintenant", en: "the action is happening now" }, FU: { fr: "l'action est à venir", en: "the action is still to come" } }[it.t];
    return { fr: "« " + mk + " » = " + T_NAME[it.t].fr + " : " + why.fr + ".", en: "\"" + mk + "\" (" + (MARK_EN[mk] || "") + ") = " + T_NAME[it.t].en + ": " + why.en + "." };
  }
  if (it.t === "PC") { const aux = it.ans.split(" ")[0]; return { fr: "Auxiliaire : « " + aux + " », puis le participe passé de « " + it.verb + " ».", en: "Auxiliary: \"" + aux + "\", then the past participle of \"" + it.verb + "\"." }; }
  if (it.t === "FU") { const m = it.ans.match(/^(.*?)(ai|as|a|ons|ez|ont)$/); const st = m ? m[1] : it.ans; return { fr: "Radical du futur : « " + st + "- », puis la terminaison pour ce sujet.", en: "Future stem: \"" + st + "-\", then the ending for this subject." }; }
  const inf = it.verb;
  if (/er$/.test(inf) && it.ans.indexOf(inf.slice(0, -2)) === 0) { const st = inf.slice(0, -2); return { fr: "Radical « " + st + "- », terminaison « -" + it.ans.slice(st.length) + " ».", en: "Stem \"" + st + "-\", ending \"-" + it.ans.slice(st.length) + "\"." }; }
  let k = 0; while (k < it.ans.length && k < inf.length && it.ans[k] === inf[k]) k++;
  if (k >= 3) return { fr: "Radical « " + it.ans.slice(0, k) + "- », terminaison « -" + it.ans.slice(k) + " ».", en: "Stem \"" + it.ans.slice(0, k) + "-\", ending \"-" + it.ans.slice(k) + "\"." };
  return { fr: "Forme irrégulière : elle commence par « " + it.ans.slice(0, 2) + " ».", en: "Irregular form: it starts with \"" + it.ans.slice(0, 2) + "\"." };
}
const normAns = s => String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:«»]/g, " ").replace(/\s*-\s*/g, "-").replace(/\s+/g, " ").trim();
function exCheck(id) {
  const x = EX[id], it = x.item; const inp = document.querySelector("#" + id + " input"); x.val = inp ? inp.value : x.val;
  const v = normAns(x.val), a = normAns(it.ans);
  if (!v) x.msg = { cls: "miss", fr: "Écris d'abord ta réponse.", en: "First write your answer." };
  else if (v === a) { x.solved = true; x.msg = { cls: "ok", fr: "Bravo, c'est juste.", en: "Well done, that's right." }; if (!it.gen) { const w = Store.get("ex", {}); w[it.id] = true; Store.set("ex", w); } }
  else if (stripAccents(v) === stripAccents(a)) x.msg = { cls: "miss", ico: "~", fr: "Presque : regarde l'accent.", en: "Almost: check the accent." };
  else if (v + "e" === a || v + "e" === a.replace(/s$/, "")) x.msg = { cls: "miss", ico: "~", fr: "Presque : avec « être », le participe s'accorde. Tu es une femme : ajoute un e.", en: "Almost: with \"être\", the participle agrees. You are a woman: add an e." };
  else x.msg = { cls: "miss", fr: "Pas encore. Relis la situation et le sujet, ou ouvre un indice.", en: "Not yet. Reread the situation and the subject, or open a hint." };
  exRefresh(id);
}
function exRefresh(id) { const el = document.getElementById(id); if (!el) return; const f = document.activeElement && document.activeElement.tagName === "INPUT" && document.activeElement.closest("#" + id); el.innerHTML = exInner(id); if (f) { const i = el.querySelector("input"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } }
function exInner(id) {
  const x = EX[id], it = x.item;
  if (!it) return "<p>" + biInline({ fr: "Aucune phrase disponible ici.", en: "No sentence available here." }) + "</p>";
  const full = it.pre + it.ans + it.post;
  let h = '<p class="small muted">' + F("Phrase " + x.count) + (it.gen ? " " + F("(phrase générée)") : "") + "</p>";
  h += '<p class="cue" lang="en"><span class="lbl">Situation :</span> ' + esc(typoEn(it.en)) + "</p>";
  if (it.verb) h += '<p class="chips">' + (it.t ? '<span class="chip">' + F("Marqueur : " + markerOf(it.pre)) + "</span> " : "") + '<span class="chip">' + F("Verbe : " + it.verb) + "</span></p>";
  h += '<p class="gap" lang="fr">' + esc(typoFr(it.pre)) + (x.solved || x.corr ? '<strong class="filled">' + esc(typoFr(it.ans)) + "</strong>" : '<span class="blank">______</span>') + esc(typoFr(it.post)) + (it.verb ? ' <span class="muted">(' + esc(it.verb) + ")</span>" : "") + "</p>";
  if (!x.solved && !x.corr) {
    h += '<div class="answer"><label for="' + id + '-in">' + biInline({ fr: "Ta réponse", en: "Your answer" }) + '</label><input id="' + id + '-in" class="inp" type="text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" lang="fr" value="' + attr(x.val) + '" data-ex="' + id + '">' +
      '<div class="acc" role="group" aria-label="Accents">' + "é è ê à â ç î ï ô û ù œ".split(" ").map(c => '<button class="btn tiny" data-act="ex-acc" data-ex="' + id + '" data-ch="' + c + '" aria-label="Insérer ' + c + '">' + c + "</button>").join("") + "</div>" +
      '<div class="row"><button class="btn main" data-act="ex-check" data-ex="' + id + '">' + F("Vérifier") + "</button>" +
      [1, 2, 3].map(n => '<button class="btn" data-act="ex-hint" data-ex="' + id + '" data-n="' + n + '"' + (x.hints >= n - 1 ? "" : " disabled") + (x.hints >= n ? ' aria-pressed="true"' : "") + ">" + F("Indice " + n) + "</button>").join("") +
      '<button class="btn ghost" data-act="ex-corr" data-ex="' + id + '">' + F("Voir la correction") + "</button></div></div>";
  }
  if (x.msg) h += '<p class="msg ' + x.msg.cls + '" aria-live="polite"><span aria-hidden="true">' + (x.msg.ico || (x.msg.cls === "ok" ? "✓" : "×")) + " </span>" + biInline(x.msg) + "</p>";
  if (x.hints) h += '<ol class="hints">' + [1, 2, 3].filter(n => n <= x.hints).map(n => "<li>" + bi(hint(x, n), "span") + "</li>").join("") + "</ol>";
  if (x.solved || x.corr) {
    h += '<div class="corr"><p class="fr big" lang="fr">' + esc(typoFr(full)) + '</p><p class="tr" lang="en">' + esc(typoEn(it.en)) + "</p>";
    h += '<p class="lbl">' + biInline({ fr: "Maintenant, parle : écoute la phrase, puis dis-la en entier.", en: "Now speak: listen to the sentence, then say all of it." }) + "</p>";
    h += '<div class="row">' + speakBtns(full) + "</div>" + sayBox({ expected: [full], model: full });
    h += '<div class="row"><button class="btn main" data-act="ex-next" data-ex="' + id + '">' + F("Nouvelle phrase") + "</button></div></div>";
  }
  return h;
}

/* ==========================================================================
   Jeu de rôle
   ========================================================================== */
const RP = {};
function rpWidget(part) {
  const id = uid("rp"); RP[id] = { part, i: 0, fails: 0, log: [], full: false, showTr: {}, showHint: false };
  return '<div class="rpw" id="' + id + '">' + rpInner(id) + "</div>";
}
function rpRefresh(id) { const el = document.getElementById(id); if (el) el.innerHTML = rpInner(id); }
function rpInner(id) {
  const r = RP[id], rp = r.part.rp, turns = rp.turnsN;
  let h = '<p class="who">' + biInline(rp.who) + "</p>" + bi(rp.setting);
  h += '<ol class="dlg">';
  r.log.forEach((L, k) => {
    if (L.who === "page") h += '<li class="page"><p class="fr" lang="fr">' + esc(typoFr(L.t.fr)) + '</p><div class="row">' + tinyPlay(L.t.say || L.t.fr).replace('data-rate="n"', 'data-rate="n" data-pitch="1.15"') + '<button class="btn tiny" data-act="rp-tr" data-rp="' + id + '" data-k="' + k + '">' + F("Traduire") + "</button></div>" + (r.showTr[k] ? '<p class="tr" lang="en">' + esc(typoEn(L.t.en)) + "</p>" : "") + "</li>";
    else h += '<li class="me ' + (L.ok ? "ok" : "miss") + '"><p class="fr" lang="fr">' + esc(typoFr(L.t.model)) + ' <span class="ico" aria-hidden="true">' + (L.ok ? "✓" : "~") + '</span></p><p class="tr" lang="en">' + esc(typoEn(L.t.en)) + "</p></li>";
  });
  h += "</ol>";
  const t = turns[r.i];
  if (!t) {
    h += '<p class="verdict ok"><span class="ico" aria-hidden="true">✓</span> ' + biInline({ fr: "Dialogue terminé", en: "Dialogue complete" }) + "</p>";
    h += '<div class="row"><button class="btn" data-act="rp-restart" data-rp="' + id + '">' + F("Recommencer") + '</button><button class="btn" data-act="rp-full" data-rp="' + id + '">' + F(r.full ? "Masquer le dialogue" : "Voir le dialogue complet") + "</button></div>";
    if (r.full) h += tableHtml([{ fr: "Français", en: "French" }, { fr: "Anglais", en: "English" }], turns.map(x => [{ fr: (x.who === "page" ? "" : "Bushroh : ") + (x.fr || x.model), speak: true, say: x.say || x.fr || x.model }, { en: x.en }]));
    return h;
  }
  if (t.who === "page") {
    h += '<div class="turn page"><p class="fr big" lang="fr">' + esc(typoFr(t.fr)) + '</p><div class="row"><button class="btn main" data-act="rp-play" data-rp="' + id + '"><span aria-hidden="true">▶</span> ' + F(r.i === 0 ? "Écouter et commencer" : "Écouter et continuer") + "</button></div></div>";
  } else {
    h += '<div class="turn me"><p class="cue" lang="en"><span class="lbl">' + F("À toi") + " :</span> " + esc(t.cue) + "</p>";
    h += '<div class="row"><button class="btn tiny" data-act="rp-hint" data-rp="' + id + '">' + F(r.showHint ? "Masquer l'indice" : "Indice") + "</button></div>";
    if (r.showHint) h += '<p class="hintline" lang="fr">' + esc(typoFr(t.hint)) + "</p>";
    if (r.fails >= 2) {
      h += '<div class="msg miss"><p>' + biInline({ fr: "Écoute la phrase modèle. Elle est notée « à retravailler » pour la révision.", en: "Listen to the model sentence. It is marked \"needs work\" for review." }) + '</p><p class="fr big" lang="fr">' + esc(typoFr(t.model)) + "</p>" +
        '<div class="row">' + speakBtns(t.model) + '<button class="btn main" data-act="rp-next" data-rp="' + id + '" data-ok="0">' + F("Continuer") + "</button></div></div>";
    } else {
      h += sayBox({ expected: t.accept.concat([t.model]), model: t.model, label: { fr: "Je réponds", en: "I answer" }, onResult: s => rpResult(id, s) });
      if (!Mic.recognitionOn()) h += '<div class="row">' + speakBtns(t.model) + '<button class="btn" data-act="rp-next" data-rp="' + id + '" data-ok="1">' + F("Continuer") + "</button></div>";
    }
    h += "</div>";
  }
  return h;
}
function rpResult(id, s) {
  const r = RP[id];
  if (s >= 0.6) setTimeout(() => rpAdvance(id, true), 900);
  else { r.fails++; if (r.fails >= 2) { Prog.flagTurn(r.part.n + "#" + r.i); setTimeout(() => rpRefresh(id), 900); } }
}
function rpAdvance(id, ok) {
  const r = RP[id], t = r.part.rp.turnsN[r.i]; if (!t) return;
  r.log.push({ who: t.who, t, ok }); r.i++; r.fails = 0; r.showHint = false;
  rpRefresh(id);
}

/* ==========================================================================
   Défi oral, mission, enregistreur
   ========================================================================== */
const CH = {};
function analyse(text) {
  const tk = tokens(text), joined = " " + tk.join(" ") + " ";
  const markers = { "hier": /\s(hier|avant hier)\s/.test(joined), "aujourd'hui": /\saujourd hui\s|\sen ce moment\s|\smaintenant\s/.test(joined), "demain": /\sdemain\s|\sla semaine prochaine\s|\sbientôt\s/.test(joined) };
  const found = new Set();
  REF.verbs.forEach(v => ["pc", "pr", "fu"].forEach(k => v[k].forEach(f => { const ft = tokens(f.replace(/\(e\)|\(s\)/g, "")).slice(1).join(" "); if (ft && joined.indexOf(" " + ft + " ") >= 0) found.add(v.inf); })));
  if (/\s(vais|vas|va|allons|allez|vont)\s\w+(er|ir|re)\s/.test(joined)) found.add("aller");
  return { markers, verbs: Array.from(found), neg: /\s(ne|n)\s.*\s(pas|plus|jamais)\s|\spas\s/.test(joined), question: /\?/.test(text) || /\sest ce que\s|\squ est ce que\s|\soù\s|\scomment\s|\scombien\s|\spourquoi\s|\squand\s/.test(joined) };
}
const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function challengeWidget(part) {
  const c = part.chal, id = uid("ch"), key = "p" + part.n;
  CH[id] = { part, sec: c.sec || 60, left: c.sec || 60, timer: null, rec: null, url: null, text: "", sr: null };
  const checks = Store.get("check", {})[key] || {};
  let h = '<div class="chw" id="' + id + '"><h4>' + biInline(c.title) + "</h4>";
  h += '<ul class="checks">' + c.list.map((x, i) => '<li><label><input type="checkbox" data-chk="' + key + ":" + i + '"' + (checks[i] ? " checked" : "") + "> " + bi(x, "span") + "</label></li>").join("") + "</ul>";
  h += '<div class="timer"><span class="clock" id="' + id + '-clock">' + fmt(CH[id].left) + '</span><button class="btn main" data-act="ch-go" data-ch="' + id + '">' + F("Démarrer") + "</button></div>";
  h += '<p class="small">' + biInline({ fr: "Démarrer lance le minuteur et l'enregistrement" + (Mic.SR ? ", avec la transcription." : "."), en: "Start runs the timer and the recording" + (Mic.SR ? ", with the transcript." : ".") }) + "</p>";
  h += '<div id="' + id + '-out"></div>';
  const self = Store.get("self", {})[key];
  h += '<p class="lbl">' + biInline({ fr: "Comment c'était ?", en: "How was it?" }) + '</p><div class="row">' + [["facile", "Facile", "Easy"], ["moyen", "Moyen", "Medium"], ["difficile", "Difficile", "Hard"]].map(x => '<button class="btn self ' + (self === x[0] ? "sel" : "") + '" data-act="ch-self" data-key="' + key + '" data-v="' + x[0] + '" aria-pressed="' + (self === x[0]) + '">' + F(x[1]) + "</button>").join("") + "</div>";
  return h + "</div>";
}
async function chToggle(id, btn) {
  const c = CH[id];
  if (c.timer) return chStop(id);
  stopSeq();
  c.left = c.sec; c.text = ""; c.url = null;
  btn.innerHTML = F("Arrêter");
  c.timer = setInterval(() => { c.left--; const el = document.getElementById(id + "-clock"); if (el) el.textContent = fmt(Math.max(0, c.left)); if (c.left <= 0) chStop(id); }, 1000);
  if (Mic.recognitionOn()) {
    const r = new Mic.SR(); r.lang = "fr-FR"; r.continuous = true; r.interimResults = true;
    let final = "";
    r.onresult = e => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) final += e.results[i][0].transcript + " "; else interim += e.results[i][0].transcript; } c.text = final; chOut(id, final + interim); };
    r.onerror = e => { if (e.error === "not-allowed") App.micBlocked(); };
    r.onend = () => { if (c.timer && c.sr === r) { try { r.start(); } catch (e) {} } };
    c.sr = r; try { r.start(); } catch (e) {}
  }
  if (Mic.canRecord && (Mic.parallel || !Mic.recognitionOn())) { try { c.rec = await Mic.record(); } catch (e) { c.rec = null; } }
}
async function chStop(id) {
  const c = CH[id]; clearInterval(c.timer); c.timer = null;
  const btn = document.querySelector('[data-act="ch-go"][data-ch="' + id + '"]'); if (btn) btn.innerHTML = F("Démarrer");
  if (c.sr) { const r = c.sr; c.sr = null; try { r.stop(); } catch (e) {} }
  if (c.rec) { c.url = await c.rec.stop(); c.rec = null; }
  chOut(id, c.text, true);
}
function chOut(id, text, done) {
  const c = CH[id], el = document.getElementById(id + "-out"); if (!el) return;
  let h = "";
  if (text) h += '<p class="heard"><span class="lbl">' + biInline({ fr: "Transcription", en: "Transcript" }) + " :</span> " + F(text) + "</p>";
  if (done && c.url) h += '<div class="row"><button class="btn" data-act="play-url" data-url="' + attr(c.url) + '">' + F("Réécouter mon défi") + "</button></div>";
  if (done && c.part.chal.analysis && text) {
    const a = analyse(text);
    h += '<div class="analysis"><p class="lbl">' + biInline({ fr: "Analyse indicative (le micro peut se tromper)", en: "Indicative analysis (the microphone can be wrong)" }) + "</p><ul>" +
      Object.keys(a.markers).map(k => '<li class="' + (a.markers[k] ? "okt" : "misst") + '">' + (a.markers[k] ? "✓ " : "× ") + F("Marqueur « " + k + " »") + "</li>").join("") +
      '<li class="' + (a.verbs.length >= 5 ? "okt" : "misst") + '">' + (a.verbs.length >= 5 ? "✓ " : "~ ") + F(a.verbs.length + " verbe(s) de la liste : " + (a.verbs.join(", ") || "-")) + "</li>" +
      '<li class="' + (a.neg ? "okt" : "misst") + '">' + (a.neg ? "✓ " : "× ") + F("Négation (ne ... pas)") + '</li><li class="' + (a.question ? "okt" : "misst") + '">' + (a.question ? "✓ " : "× ") + F("Question") + "</li></ul></div>";
  }
  el.innerHTML = h;
}
const HW = {};
function recorderWidget() {
  const id = uid("hw"); HW[id] = { rec: null, url: null };
  return '<div class="recw" id="' + id + '">' + hwInner(id) + "</div>";
}
function hwInner(id) {
  const w = HW[id];
  if (!Mic.canRecord) return '<p class="small">' + biInline({ fr: "L'enregistrement n'est pas disponible ici : utilise le dictaphone de ton téléphone.", en: "Recording is not available here: use your phone's voice recorder." }) + "</p>";
  return '<div class="row"><button class="btn main mic ' + (w.rec ? "on" : "") + '" data-act="hw-rec" data-hw="' + id + '">' + (w.rec ? '<span aria-hidden="true">■</span> ' + F("Arrêter") : '<span aria-hidden="true">●</span> ' + F("M'enregistrer")) + "</button>" + (w.url ? '<button class="btn" data-act="play-url" data-url="' + attr(w.url) + '">' + F("Réécouter") + "</button>" : "") + "</div>";
}

/* ==========================================================================
   Pages
   ========================================================================== */
const WARMUP = [
  { fr: "Souris très fort en disant « i », puis arrondis les lèvres en disant « ou ». Fais-le cinq fois.", en: "Smile widely while saying \"i\", then round your lips while saying \"ou\". Do it five times.", say: "i, ou, i, ou, i, ou" },
  { fr: "Garde les lèvres arrondies et dis « i » : tu obtiens « u ». Alterne i, u, ou.", en: "Keep your lips rounded and say \"i\": you get \"u\". Alternate i, u, ou.", say: "i, u, ou. i, u, ou." },
  { fr: "Pose la pointe de la langue derrière les dents du bas et fais un léger gargarisme : c'est le r. Dis « ra, ri, rou ».", en: "Put the tip of your tongue behind your lower teeth and do a light gargle: that is the r. Say \"ra, ri, rou\".", say: "ra, ri, rou" },
  { fr: "Dis « bon, bain, banc » en laissant passer l'air par le nez, sans prononcer le n.", en: "Say \"bon, bain, banc\" letting air pass through your nose, without pronouncing the n.", say: "bon, bain, banc" } ];
function blocksOf(p) {
  const L = [{ key: "wake", title: p.n === 1 ? { fr: "Échauffement de la bouche", en: "Mouth warm-up" } : { fr: "Réveil vocal", en: "Voice wake-up" } }];
  if ((p.sounds && p.sounds.length) || p.alphabet || p.numbers) L.push({ key: "lab", title: { fr: "Labo des sons", en: "Sound lab" } });
  L.push({ key: "shadow", title: p.bilan ? { fr: "Marathon de shadowing", en: "Shadowing marathon" } : { fr: "Shadowing : écouter, répéter, parler", en: "Shadowing: listen, repeat, speak" } });
  if (p.bilan && p.quiz) L.push({ key: "quiz", title: { fr: "Quiz des nuances anglais-français", en: "English-French nuances quiz" } });
  if (p.build) L.push({ key: "build", title: { fr: "Construire ta phrase", en: "Build your sentence" } });
  L.push({ key: "write", title: { fr: "Écrire puis parler", en: "Write then speak" } });
  if (p.rp) L.push({ key: "rp", title: { fr: "Jeu de rôle", en: "Role-play" } });
  L.push({ key: "chal", title: { fr: "Défi oral", en: "Speaking challenge" } });
  L.push({ key: "mission", title: { fr: "Mission terrain", en: "Real-life mission" } });
  return L;
}
function partComplete(p) { return blocksOf(p).every(b => isDone(p.id + ":" + b.key)); }
function blockWrap(p, b, intro, inner) {
  const key = p.id + ":" + b.key, done = isDone(key);
  return '<section class="block" id="blk-' + b.key + '"><h3>' + biInline(b.title) + "</h3>" + (intro ? bi(intro) : "") + inner +
    '<div class="row end"><button class="btn ' + (done ? "sel" : "ghost") + '" data-act="done" data-key="' + key + '" aria-pressed="' + done + '">' + (done ? '<span aria-hidden="true">✓</span> ' + F("Terminé") : F("Marquer comme terminé")) + "</button></div></section>";
}
function nuanceHtml(nu) {
  if (!nu) return "";
  return '<div class="nuance"><p class="lbl">' + biInline({ fr: "Nuance anglais-français", en: "English-French nuance" }) + "</p>" + bi(nu) +
    (nu.ex ? tableHtml([{ fr: "En anglais", en: "In English" }, { fr: "En français", en: "In French" }], nu.ex.map(x => [{ en: x[0] }, { fr: x[1], speak: true, say: x[1].replace(/\s*\(.*\)\s*/g, " ") }])) : "") + "</div>";
}
function framesHtml(b) {
  if (!b || !b.frames) return "";
  return '<div class="frames">' + b.frames.map(f => '<div class="frame"><p class="pattern" lang="fr">' + esc(typoFr(f.fr)) + '</p><p><span lang="fr">' + esc(typoFr(f.ex[0])) + "</span> " + tinyPlay(f.ex[0]) + ' <span class="en small" lang="en">' + esc(typoEn(f.ex[1])) + "</span></p>" + (f.note ? bi(f.note) : "") + "</div>").join("") + "</div>";
}
function partVerbsHtml(p) {
  const vs = (p.verbs || []).map(v => IDX.verb[v]).filter(Boolean);
  if (!vs.length) return "";
  const tenses = p.n >= REF.tensePart.FU ? ["pc", "pr", "fu"] : p.n >= REF.tensePart.PC ? ["pc", "pr"] : ["pr"];
  return vs.map(v => '<details class="verb"><summary><strong lang="fr">' + esc(v.inf) + "</strong> " + E(v.en) + (v.extra ? ' <span class="chip small">' + F("verbe ajouté") + "</span>" : "") + "</summary>" + verbTable(v, tenses) + "</details>").join("");
}
function renderCours(p) {
  let h = '<section class="block"><h3>' + biInline({ fr: "Le cours", en: "The lesson" }) + "</h3>" + p.recall.map(r => bi(r)).join("") + "</section>";
  if (p.nuance) h += '<section class="block">' + nuanceHtml(p.nuance) + "</section>";
  if (p.build) h += '<section class="block"><h3>' + biInline({ fr: "Construire ta phrase : les cadres", en: "Build your sentence: the frames" }) + "</h3>" + bi({ fr: "Chaque phrase est un cadre fixe avec une case à remplir. Change la case pour fabriquer ta propre phrase.", en: "Each sentence is a fixed frame with a slot to fill. Change the slot to make your own sentence." }) + framesHtml(p.build) + "</section>";
  if (p.cards.length) h += '<section class="block"><h3>' + biInline({ fr: "Phrases clés", en: "Key sentences" }) + '</h3><div class="cards">' + p.cards.map(c => cardHtml(c, { compact: true })).join("") + "</div></section>";
  if (p.imparfait) h += '<section class="block"><h3>' + biInline({ fr: "Passé composé et imparfait : à l'écoute seulement", en: "Passé composé and imparfait: listening only" }) + "</h3>" + bi({ fr: "Le passé composé raconte une action finie à un moment précis. L'imparfait décrit une situation ou une habitude du passé. Tu n'utilises pas l'imparfait dans les exercices : écoute-le pour le reconnaître.", en: "The passé composé tells a finished action at a set time. The imparfait describes a past situation or habit. You don't use the imparfait in the exercises: listen to it to recognise it." }) +
    tableHtml([{ fr: "Passé composé", en: "Passé composé" }, { fr: "Imparfait (écoute)", en: "Imparfait (listen)" }, { fr: "Anglais", en: "English" }], p.imparfait.map(r => [{ fr: r[0], speak: true }, { fr: r[1], speak: true }, { en: r[2] }])) + "</section>";
  if (p.modals) h += '<section class="block"><h3>' + biInline({ fr: "Les modaux anglais en français", en: "English modals in French" }) + "</h3>" + modalsHtml() + "</section>";
  if (p.alphabet) h += '<section class="block"><h3>' + biInline({ fr: "L'alphabet", en: "The alphabet" }) + "</h3>" + alphabetHtml(false) + "</section>";
  if (p.numbers) h += '<section class="block"><h3>' + biInline({ fr: "Les nombres", en: "Numbers" }) + "</h3>" + numGrid(p.numbers) + "</section>";
  if (p.sounds && p.sounds.length) h += '<section class="block"><h3>' + biInline({ fr: "Les sons de la partie", en: "Sounds of this part" }) + "</h3>" + p.sounds.map(id => IDX.sound[id] ? soundHtml(IDX.sound[id]) : "").join("") + "</section>";
  if (p.verbs && p.verbs.length) h += '<section class="block"><h3>' + biInline({ fr: "Les verbes de la partie", en: "Verbs of this part" }) + "</h3>" + partVerbsHtml(p) + "</section>";
  h += '<p class="more"><button class="btn main" data-act="sub" data-part="' + p.n + '" data-sub="pratique">' + biInline({ fr: "Passer à la pratique", en: "Go to practice" }) + "</button></p>";
  return h;
}
function renderPractice(p) {
  const B = {}; blocksOf(p).forEach(b => B[b.key] = b);
  let h = '<div class="recall"><p class="lbl">' + biInline({ fr: "Rappel du cours", en: "Lesson reminder" }) + "</p>" + p.recall.slice(0, 2).map(r => bi(r)).join("") + '<p><button class="linkbtn" data-act="sub" data-part="' + p.n + '" data-sub="cours">' + biInline({ fr: "Revoir le cours complet", en: "See the full lesson" }) + "</button></p></div>";
  /* 1. Réveil vocal */
  if (p.n === 1) h += blockWrap(p, B.wake, { fr: "Avant de parler, réveille ta bouche. Écoute chaque exercice, puis fais-le à voix haute.", en: "Before speaking, wake up your mouth. Listen to each exercise, then do it out loud." }, '<ol class="warm">' + WARMUP.map(w => "<li>" + bi(w, "span") + '<div class="row">' + speakBtns(w.say) + "</div></li>").join("") + "</ol>");
  else { const due = Prog.due(p.n); h += blockWrap(p, B.wake, { fr: "Des phrases des parties précédentes reviennent. Une phrase réussie revient plus tard, une phrase difficile revient demain.", en: "Sentences from previous parts come back. A sentence you get right comes back later; a hard one comes back tomorrow." }, due.length ? '<div class="cards">' + due.map(c => cardHtml(c, { practice: true })).join("") + "</div>" : '<p class="msg ok"><span aria-hidden="true">✓ </span>' + biInline({ fr: "Rien à réviser aujourd'hui.", en: "Nothing to review today." }) + "</p>"); }
  /* 2. Labo des sons */
  if (B.lab) h += blockWrap(p, B.lab, { fr: "Écoute, compare les paires de mots, puis dis chaque mot.", en: "Listen, compare the word pairs, then say each word." },
    (p.sounds || []).map(id => IDX.sound[id] ? soundHtml(IDX.sound[id], { lab: true }) : "").join("") + (p.alphabet ? '<article class="sound"><h4>' + biInline({ fr: "L'alphabet", en: "The alphabet" }) + "</h4>" + alphabetHtml(true) + "</article>" : "") + (p.numbers ? '<article class="sound">' + numbersGame(p.numbers) + "</article>" : ""));
  /* 3. Shadowing */
  let shCards = p.cards;
  if (p.bilan) { shCards = []; PARTS.filter(x => x.bloc === p.bloc && !x.bilan).forEach(x => shCards = shCards.concat(x.cards)); shCards = shuffle(shCards).slice(0, 12); }
  h += blockWrap(p, B.shadow, { fr: "Pour chaque phrase : écoute sans lire, affiche le texte, construis la phrase par la fin, répète en décalé puis en même temps, dis-la seule et compare avec le modèle.", en: "For each sentence: listen without reading, show the text, build it from the end, repeat with a delay then at the same time, say it alone and compare with the model." },
    shadowGuide() + '<div class="cards">' + shCards.map((c, i) => shadowCard(c, i, shCards.length)).join("") + "</div>");
  /* 4. Quiz (bilans) */
  if (B.quiz) h += blockWrap(p, B.quiz, { fr: "Choisis la bonne réponse, puis dis-la à voix haute.", en: "Choose the right answer, then say it out loud." }, quizWidget(p.quiz));
  /* 5. Construire ta phrase */
  if (B.build) h += blockWrap(p, B.build, { fr: "Touche les blocs dans l'ordre pour construire la phrase demandée en anglais, puis dis-la.", en: "Tap the blocks in order to build the sentence asked for in English, then say it." }, framesHtml(p.build) + p.build.tasks.map((t, i) => buildTask(t, i + 1)).join(""));
  /* 6. Écrire puis parler */
  h += blockWrap(p, B.write, { fr: "Complète la phrase. Les indices s'ouvrent un par un. Quand la phrase est trouvée, dis-la en entier.", en: "Complete the sentence. Hints open one at a time. Once you find the sentence, say all of it." }, exWidget(p));
  /* 7. Jeu de rôle */
  if (B.rp) h += blockWrap(p, B.rp, { fr: "La page joue l'interlocuteur. Écoute, puis réponds à voix haute.", en: "The page plays the other person. Listen, then answer out loud." }, "<h4>" + biInline(p.rp.title) + "</h4>" + rpWidget(p));
  /* 8. Défi */
  h += blockWrap(p, B.chal, { fr: "Coche ce que tu as réussi à dire. Le minuteur t'aide à parler sans t'arrêter.", en: "Tick what you managed to say. The timer helps you speak without stopping." }, challengeWidget(p));
  /* 9. Mission */
  const mdone = !!Store.get("mission", {})[p.id];
  h += blockWrap(p, B.mission, null, bi(p.mission) + '<label class="chk"><input type="checkbox" data-mission="' + p.id + '"' + (mdone ? " checked" : "") + "> " + biInline({ fr: "Mission faite", en: "Mission done" }) + "</label>" + bi({ fr: "Tu peux t'enregistrer juste après pour garder une trace.", en: "You can record yourself right after to keep a trace." }) + recorderWidget());
  return h;
}
const STATE = { sub: Store.get("sub", {}) };
function renderPart(n) {
  const p = IDX.part[n]; if (!p) return renderProgramme();
  const bl = REF.blocs[p.bloc - 1];
  let h = '<header class="phead"><p class="kicker">' + F("Partie " + n + " sur 30 · Bloc " + p.bloc) + ' <span class="en" lang="en">Part ' + n + " of 30</span>" + (p.bilan ? ' <span class="chip">' + F(p.final ? "Défi final" : "Bilan oral") + "</span>" : "") + "</p><h2>" + biInline(p.title) + "</h2>" +
    '<p class="small muted">' + biInline(bl.title) + "</p>";
  h += '<div class="goals"><p class="lbl">' + biInline({ fr: "À la fin de cette partie, tu sais...", en: "By the end of this part, you can..." }) + "</p><ul>" + p.goals.map(g => "<li>" + bi(g, "span") + "</li>").join("") + "</ul></div></header>";
  const sub = STATE.sub[n] || "cours";
  h += '<div class="subtabs" role="tablist">' + [["cours", "Cours", "Lesson"], ["pratique", "Pratique", "Practice"]].map(x =>
    '<button role="tab" class="subtab ' + (sub === x[0] ? "on" : "") + '" aria-selected="' + (sub === x[0]) + '" data-act="sub" data-part="' + n + '" data-sub="' + x[0] + '">' + F(x[1]) + ' <span class="en small" lang="en">' + x[2] + "</span></button>").join("") + "</div>";
  h += '<div class="subpanel" role="tabpanel">' + (sub === "cours" ? renderCours(p) : renderPractice(p)) + "</div>";
  h += '<nav class="pager" aria-label="Parties">' + (n > 1 ? '<a class="btn" href="#p' + (n - 1) + '">← ' + F("Partie " + (n - 1)) + "</a>" : "<span></span>") + '<a class="btn ghost" href="#programme">' + F("Programme") + "</a>" + (n < PARTS.length ? '<a class="btn" href="#p' + (n + 1) + '">' + F("Partie " + (n + 1)) + " →</a>" : "<span></span>") + "</nav>";
  return h;
}
function renderProgramme() {
  const last = Store.get("lastPart", 0);
  let h = '<header class="phead"><p class="kicker">' + F("Programme d'un mois") + ' <span class="en" lang="en">One-month programme</span></p><h2>' + biInline({ fr: "Parler français au quotidien", en: "Speaking French every day" }) + "</h2>";
  h += bi({ fr: "Trente parties pour parler français au Bénin : saluer, se présenter, faire ses courses, se déplacer, raconter sa journée. Chaque partie a un cours, puis une pratique centrée sur l'oral. Avance à ton rythme : passe à la partie suivante quand tu as réussi le défi oral.", en: "Thirty parts to speak French in Benin: greeting, introducing yourself, shopping, getting around, telling about your day. Each part has a lesson, then speaking-focused practice. Go at your own pace: move on when you have passed the speaking challenge." });
  if (last) h += '<p><a class="btn main" href="#p' + last + '">' + biInline({ fr: "Reprendre : partie " + last, en: "Continue: part " + last }) + "</a></p>";
  h += "</header>";
  h += '<section class="block"><h3>' + biInline({ fr: "La méthode : le shadowing", en: "The method: shadowing" }) + "</h3>" + bi({ fr: "Chaque phrase nouvelle suit le même chemin, de l'écoute à la parole libre. L'écriture n'arrive qu'à la fin, comme appui.", en: "Every new sentence follows the same path, from listening to free speech. Writing only comes at the end, as support." }) + '<ol class="steps">' + SHADOW_STEPS.map(s => "<li>" + bi(s, "span") + "</li>").join("") + "</ol></section>";
  REF.blocs.forEach(bl => {
    h += '<section class="block"><h3>' + biInline({ fr: "Bloc " + bl.n + " · " + bl.title.fr, en: bl.title.en }) + '</h3><ol class="plist">' + PARTS.filter(p => p.bloc === bl.n).map(p =>
      '<li><a href="#' + p.id + '" class="pitem' + (p.bilan ? " bilan" : "") + '"><span class="pn">' + p.n + '</span><span class="pt">' + F(p.title.fr) + ' <span class="en small" lang="en">' + esc(typoEn(p.title.en)) + "</span></span>" + (partComplete(p) ? '<span class="tick" aria-label="terminée">✓</span>' : "") + "</a></li>").join("") + "</ol></section>";
  });
  return h;
}
const REF_SECTIONS = [
  { id: "ref-sons", title: { fr: "Les sons", en: "Sounds" } },
  { id: "ref-alphabet", title: { fr: "L'alphabet et les accents", en: "Alphabet and accents" } },
  { id: "ref-nombres", title: { fr: "Les nombres", en: "Numbers" } },
  { id: "ref-verbes", title: { fr: "Les verbes", en: "Verbs" } },
  { id: "ref-nuances", title: { fr: "Les nuances anglais-français", en: "English-French nuances" } },
  { id: "ref-modaux", title: { fr: "Les modaux", en: "Modals" } } ];
function renderReference(sec) {
  const cur = REF_SECTIONS.find(s => s.id === sec) || REF_SECTIONS[0];
  let h = '<header class="phead"><p class="kicker">' + F("Référence") + ' <span class="en" lang="en">Reference</span></p><h2>' + biInline(cur.title) + "</h2></header>";
  h += '<nav class="cmenu" aria-label="Sections"><ul>' + REF_SECTIONS.map(s => '<li><a href="#' + s.id + '" class="' + (s.id === cur.id ? "on" : "") + '"' + (s.id === cur.id ? ' aria-current="page"' : "") + ">" + F(s.title.fr) + "</a></li>").join("") + "</ul></nav>";
  h += '<section class="block">';
  if (cur.id === "ref-sons") {
    h += '<div class="msg warn">' + bi({ fr: "Transcriptions phonétiques à faire valider par un francophone. Elles sont un repère pour commencer : écoute toujours le modèle audio.", en: "Phonetic transcriptions to be checked by a French speaker. They are a starting guide: always listen to the audio model." }) + "</div>";
    h += bi({ fr: "Chaque phrase a deux transcriptions. La première est écrite pour une anglophone, en syllabes séparées par des tirets ; la syllabe en majuscules est celle où l'on appuie un peu. La seconde est l'alphabet phonétique international (IPA), entre barres obliques. Le petit ⁿ après une voyelle signale une voyelle nasale : on ne prononce pas le n.", en: "Each sentence has two transcriptions. The first is written for an English speaker, in syllables separated by hyphens; the syllable in capitals is the one you lean on slightly. The second is the International Phonetic Alphabet (IPA), between slashes. The small ⁿ after a vowel marks a nasal vowel: don't pronounce the n." });
    h += tableHtml([{ fr: "Notation", en: "Notation" }, { fr: "Son", en: "Sound" }, { fr: "Exemple", en: "Example" }], [["zh", "/ʒ/", { fr: "je, bonjour", speak: true }], ["sh", "/ʃ/", { fr: "chez", speak: true }], ["oo", "/u/", { fr: "vous, nous", speak: true }], ["ew", "/y/", { fr: "tu, rue", speak: true }], ["uh", "/ə/", { fr: "je, de", speak: true }], ["oh", "/o/", { fr: "vélo", speak: true }], ["aw", "/ɔ/", { fr: "porte", speak: true }], ["eh", "/ɛ/", { fr: "père", speak: true }], ["ay", "/e/", { fr: "café", speak: true }], ["ur", "/ø/ /œ/", { fr: "deux, neuf", speak: true }], ["wah", "/wa/", { fr: "moi, voir", speak: true }], ["ohⁿ", "/ɔ̃/", { fr: "bon", speak: true }], ["ahⁿ", "/ɑ̃/", { fr: "vent", speak: true }], ["aⁿ", "/ɛ̃/", { fr: "pain", speak: true }], ["r", "/ʁ/", { fr: "rue", speak: true }]]);
    h += REF.sounds.map(s => soundHtml(s)).join("");
  } else if (cur.id === "ref-alphabet") {
    h += alphabetHtml(false) + tableHtml([{ fr: "Signe", en: "Sign" }, { fr: "Nom", en: "Name" }, { fr: "Exemple", en: "Example" }], [["é", { fr: "accent aigu", en: "acute accent" }, { fr: "café", speak: true }], ["è", { fr: "accent grave", en: "grave accent" }, { fr: "père", speak: true }], ["ê", { fr: "accent circonflexe", en: "circumflex accent" }, { fr: "tête", speak: true }], ["ë", { fr: "tréma", en: "diaeresis" }, { fr: "Noël", speak: true }], ["ç", { fr: "cédille", en: "cedilla" }, { fr: "français", speak: true }]]);
  } else if (cur.id === "ref-nombres") {
    h += numGrid(1000) + bi({ fr: "Soixante-dix = 60 + 10 ; quatre-vingts = 4 × 20 ; quatre-vingt-dix = 4 × 20 + 10. « Cents » prend un s quand il finit le nombre (cinq cents), « mille » ne prend jamais de s.", en: "Soixante-dix = 60 + 10; quatre-vingts = 4 × 20; quatre-vingt-dix = 4 × 20 + 10. \"Cents\" takes an s when it ends the number (cinq cents), \"mille\" never takes an s." });
  } else if (cur.id === "ref-verbes") {
    h += bi({ fr: "Les 20 verbes du programme, puis 9 verbes fréquents ajoutés pour la conversation. Ouvre un verbe pour voir ses trois temps et écouter chaque forme. Pour toi : je suis allée, je suis venue, je suis rentrée, je suis arrivée.", en: "The 20 programme verbs, then 9 frequent verbs added for conversation. Open a verb to see its three tenses and listen to each form. For you: je suis allée, je suis venue, je suis rentrée, je suis arrivée." });
    h += REF.verbs.map(v => '<details class="verb"><summary><strong lang="fr">' + esc(v.inf) + "</strong> " + E(v.en) + (v.extra ? ' <span class="chip small">' + F("verbe ajouté") + "</span>" : "") + "</summary>" + verbTable(v) + "</details>").join("");
  } else if (cur.id === "ref-nuances") {
    h += PARTS.filter(p => p.nuance).map(p => '<div class="nuref"><h4><a href="#' + p.id + '">' + F("Partie " + p.n + " · " + p.title.fr) + "</a></h4>" + nuanceHtml(p.nuance) + "</div>").join("");
  } else if (cur.id === "ref-modaux") {
    h += modalsHtml();
  }
  return h + "</section>";
}

/* ==========================================================================
   Application : navigation, réglages, actions
   ========================================================================== */
const App = {
  init() {
    normalize();
    window.addEventListener("hashchange", () => this.go());
    document.addEventListener("click", e => this.click(e));
    document.addEventListener("keydown", e => {
      if (e.key === "Enter" && e.target.matches("input[data-ex]")) { e.preventDefault(); exCheck(e.target.dataset.ex); }
      if (e.key === "Enter" && e.target.matches("input[data-ng]")) { e.preventDefault(); this.act["ng-check"].call(this, { dataset: { ng: e.target.dataset.ng } }); }
      if (e.key === "Escape" && !$("#dlg").hidden) this.closeSettings();
    });
    document.addEventListener("input", e => { if (e.target.matches("input[data-ex]")) EX[e.target.dataset.ex].val = e.target.value; if (e.target.matches("input[data-ng]")) NG[e.target.dataset.ng].typed = e.target.value; });
    document.addEventListener("change", e => {
      const t = e.target;
      if (t.matches("input[data-chk]")) { const [k, i] = t.dataset.chk.split(":"); const c = Store.get("check", {}); c[k] = c[k] || {}; c[k][i] = t.checked; Store.set("check", c); }
      if (t.matches("input[data-mission]")) { const m = Store.get("mission", {}); m[t.dataset.mission] = t.checked; Store.set("mission", m); }
      if (t.id === "set-voice") Voice.choose(t.value);
      if (t.id === "set-rn") { Store.set("rateN", +t.value); $("#set-rn-v").textContent = t.value; }
      if (t.id === "set-rs") { Store.set("rateS", +t.value); $("#set-rs-v").textContent = t.value; }
      if (t.id === "set-phon") { Store.set("phon", t.checked); this.applyPrefs(); }
      if (t.id === "set-trad") { Store.set("trad", t.checked); this.applyPrefs(); }
      if (t.name === "set-mode") { Store.set("mode", t.value); this.rerender(); this.renderSettings(); }
    });
    this.applyPrefs();
    this.go();
    if (!Store.get("testSeen", false)) $("#banner").hidden = false;
    if (!Voice.has) this.toast({ fr: "Ton navigateur ne lit pas le texte à voix haute. Essaie Chrome, Edge ou Safari.", en: "Your browser cannot read text aloud. Try Chrome, Edge or Safari." });
  },
  applyPrefs() { document.body.classList.toggle("nophon", !S.phon); document.body.classList.toggle("notrad", !S.trad); },
  nav(cur) {
    const last = Store.get("lastPart", 0);
    const tabs = [{ h: "programme", fr: "Programme" }];
    if (last) tabs.push({ h: "p" + last, fr: "Partie " + last, part: true });
    tabs.push({ h: "reference", fr: "Référence" });
    $("#tabs").innerHTML = tabs.map(t => '<li><a href="#' + t.h + '" class="' + (t.h === cur || (t.part && cur === "part") ? "on" : "") + '"' + (t.h === cur ? ' aria-current="page"' : "") + ">" + F(t.fr) + "</a></li>").join("");
  },
  view() {
    const h = (location.hash || "#programme").slice(1);
    let m;
    if ((m = h.match(/^p(\d{1,2})$/)) && IDX.part[+m[1]]) return { html: renderPart(+m[1]), tab: "part", part: +m[1] };
    if (h === "reference" || /^ref-/.test(h)) return { html: renderReference(h), tab: "reference" };
    return { html: renderProgramme(), tab: "programme" };
  },
  go() {
    stopSeq(); Mic.abort();
    const v = this.view();
    if (v.part) Store.set("lastPart", v.part);
    $("#main").innerHTML = v.html;
    this.nav(v.part ? "p" + v.part : v.tab);
    if (this.scrollTo) { const el = document.getElementById(this.scrollTo); this.scrollTo = null; if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 30); }
    else window.scrollTo(0, 0);
  },
  rerender() { const y = window.scrollY; $("#main").innerHTML = this.view().html; window.scrollTo(0, y); },
  click(e) {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const f = this.act[b.dataset.act]; if (!f) return;
    if (b.tagName === "A") e.preventDefault();
    f.call(this, b, e);
  },
  toast(m) { const t = $("#toast"); t.innerHTML = biInline(m); t.hidden = false; clearTimeout(this._t); this._t = setTimeout(() => t.hidden = true, 6000); },
  micBlocked() { Mic.status = "blocked"; this.toast(Mic.errMsg("not-allowed")); },
  onVoices() { if ($("#dlg") && !$("#dlg").hidden) this.renderSettings(); },
  openSettings() { this.renderSettings(); $("#dlg").hidden = false; $("#dlg .close").focus(); },
  closeSettings() { $("#dlg").hidden = true; stopSeq(); Mic.abort(); $("#btn-set").focus(); },
  renderSettings() {
    const v = Voice.list;
    let h = "<section><h3>" + biInline({ fr: "Voix", en: "Voice" }) + "</h3>";
    if (!Voice.has || !v.length) h += '<div class="msg warn">' + bi({ fr: "Aucune voix française trouvée. Installe une voix française : Android, Paramètres > Langue > Synthèse vocale ; iPhone, Réglages > Accessibilité > Contenu énoncé > Voix ; Windows, Paramètres > Heure et langue > Voix ; Mac, Réglages Système > Accessibilité > Contenu énoncé. Puis recharge la page.", en: "No French voice found. Install a French voice: Android, Settings > Language > Text-to-speech; iPhone, Settings > Accessibility > Spoken Content > Voices; Windows, Settings > Time & language > Speech; Mac, System Settings > Accessibility > Spoken Content. Then reload the page." }) + "</div>";
    else h += '<label for="set-voice">' + biInline({ fr: "Voix française", en: "French voice" }) + '</label><select id="set-voice" class="inp">' + v.map(x => '<option value="' + attr(x.name) + '"' + (Voice.chosen && Voice.chosen.name === x.name ? " selected" : "") + ">" + esc(x.name + " (" + x.lang + ")") + "</option>").join("") + "</select>";
    h += '<div class="rng"><label for="set-rn">' + biInline({ fr: "Vitesse normale", en: "Normal speed" }) + ' <output id="set-rn-v">' + S.rateN + '</output></label><input type="range" id="set-rn" min="0.6" max="1.2" step="0.05" value="' + S.rateN + '"></div>';
    h += '<div class="rng"><label for="set-rs">' + biInline({ fr: "Vitesse lente", en: "Slow speed" }) + ' <output id="set-rs-v">' + S.rateS + '</output></label><input type="range" id="set-rs" min="0.4" max="0.9" step="0.05" value="' + S.rateS + '"></div></section>';
    h += "<section><h3>" + biInline({ fr: "Affichage", en: "Display" }) + "</h3>" +
      '<label class="chk"><input type="checkbox" id="set-phon"' + (S.phon ? " checked" : "") + "> " + biInline({ fr: "Prononciation et IPA", en: "Pronunciation and IPA" }) + "</label>" +
      '<label class="chk"><input type="checkbox" id="set-trad"' + (S.trad ? " checked" : "") + "> " + biInline({ fr: "Traduction anglaise des phrases", en: "English translation of sentences" }) + "</label></section>";
    h += "<section><h3>" + biInline({ fr: "Micro", en: "Microphone" }) + "</h3>";
    h += '<p class="small">' + biInline({ fr: "Reconnaissance vocale : " + (Mic.SR ? "disponible" : "non disponible dans ce navigateur") + ". Enregistrement : " + (Mic.canRecord ? "disponible" : "non disponible") + ". État du micro : " + ({ unknown: "pas encore testé", ok: "fonctionne", blocked: "bloqué" }[Mic.status]) + ".", en: "Speech recognition: " + (Mic.SR ? "available" : "not available in this browser") + ". Recording: " + (Mic.canRecord ? "available" : "not available") + ". Microphone: " + ({ unknown: "not tested yet", ok: "working", blocked: "blocked" }[Mic.status]) + "." }) + "</p>";
    h += "<fieldset><legend>" + biInline({ fr: "Mode", en: "Mode" }) + "</legend>" +
      '<label class="chk"><input type="radio" name="set-mode" value="auto"' + (S.mode !== "rec" ? " checked" : "") + "> " + biInline({ fr: "Automatique : reconnaissance et enregistrement", en: "Automatic: recognition and recording" }) + "</label>" +
      '<label class="chk"><input type="radio" name="set-mode" value="rec"' + (S.mode === "rec" ? " checked" : "") + "> " + biInline({ fr: "Enregistrement seul : je m'écoute et je m'évalue", en: "Recording only: I listen to myself and self-assess" }) + "</label></fieldset>";
    h += "<h4>" + biInline({ fr: "Tester mon micro et ma voix", en: "Test my microphone and voice" }) + "</h4>" +
      '<ol class="test"><li><button class="btn" data-act="test-play"><span aria-hidden="true">▶</span> ' + F("Écouter la voix de référence") + "</button></li>" +
      '<li><button class="btn main" data-act="test-mic"><span aria-hidden="true">●</span> ' + F("Dire « Bonjour »") + '</button> <span id="test-out" aria-live="polite"></span></li></ol>';
    if (Mic.iOS) h += '<p class="small">' + biInline({ fr: "Sur iPhone et iPad, la reconnaissance et l'enregistrement ne fonctionnent pas en même temps : la page utilise la reconnaissance seule. Choisis « Enregistrement seul » pour t'écouter.", en: "On iPhone and iPad, recognition and recording don't work at the same time: the page uses recognition only. Choose \"Recording only\" to hear yourself." }) + "</p>";
    h += "</section>";
    h += "<section><h3>" + biInline({ fr: "Progression", en: "Progress" }) + '</h3><div id="reset-zone"><button class="btn ghost" data-act="reset-ask">' + F("Effacer ma progression") + "</button></div></section>";
    $("#dlg-body").innerHTML = h;
  },
  act: {
    speak(b) { stopSeq(); Voice.speak(b.dataset.say, { rate: b.dataset.rate === "s" ? "slow" : "normal", pitch: b.dataset.pitch ? +b.dataset.pitch : 1, id: b.dataset.id }); },
    sub(b) { STATE.sub[b.dataset.part] = b.dataset.sub; Store.set("sub", STATE.sub); this.go(); },
    settings() { this.openSettings(); },
    "settings-close"() { this.closeSettings(); },
    "banner-open"() { Store.set("testSeen", true); $("#banner").hidden = true; this.openSettings(); },
    "banner-dismiss"() { Store.set("testSeen", true); $("#banner").hidden = true; },
    hard(b) { Prog.hard(b.dataset.id); b.classList.add("sel"); b.setAttribute("aria-pressed", "true"); b.innerHTML = '<span aria-hidden="true">✓</span> ' + F("À revoir"); },
    done(b) { const d = Store.get("done", {}); d[b.dataset.key] = !d[b.dataset.key]; Store.set("done", d); const on = d[b.dataset.key]; b.className = "btn " + (on ? "sel" : "ghost"); b.setAttribute("aria-pressed", on); b.innerHTML = on ? '<span aria-hidden="true">✓</span> ' + F("Terminé") : F("Marquer comme terminé"); },
    "sh-show"(b) { const box = document.querySelector("#" + b.dataset.sh + " .shtext"); const open = box.hidden; box.hidden = !open; b.setAttribute("aria-expanded", open); b.innerHTML = F(open ? "Masquer le texte" : "Afficher le texte"); },
    "sh-back"(b) { const t = b.dataset.say; playSeq(backchain(t).map(x => ({ t: x, r: "slow", p: gapFor(x) }))); },
    "sh-delay"(b) { const t = b.dataset.say, g = gapFor(t) + 400; playSeq([{ t, r: "slow", p: g }, { t, p: g }, { t, p: g }]); },
    "sh-simul"(b) { const t = b.dataset.say; playSeq([{ t, p: 500 }, { t, p: 500 }, { t }]); },
    "sh-stop"() { stopSeq(); },
    "bt-pick"(b) { const x = BT[b.dataset.bt]; const i = +b.dataset.i; if (x.picked.indexOf(i) < 0) x.picked.push(i); x.ok = null; btRefresh(b.dataset.bt); },
    "bt-un"(b) { const x = BT[b.dataset.bt]; x.picked.splice(+b.dataset.j, 1); x.ok = null; btRefresh(b.dataset.bt); },
    "bt-clear"(b) { const x = BT[b.dataset.bt]; x.picked = []; x.ok = null; btRefresh(b.dataset.bt); },
    "bt-check"(b) { const x = BT[b.dataset.bt]; const got = tokens(x.picked.map(i => x.t.tiles[i]).join(" ")).join(" "); x.ok = x.t.ans.some(a => tokens(a).join(" ") === got); btRefresh(b.dataset.bt); },
    qz(b) { const z = QZ[b.dataset.qz]; z.ans[+b.dataset.i] = +b.dataset.j; document.getElementById(b.dataset.qz).innerHTML = qzInner(b.dataset.qz); const q = z.list[+b.dataset.i]; Voice.speak(q.opts[q.a], {}); },
    "qz-redo"(b) { QZ[b.dataset.qz].ans = {}; document.getElementById(b.dataset.qz).innerHTML = qzInner(b.dataset.qz); },
    "sb-listen"(b) { stopSeq(); sbListen(b.dataset.sb); },
    "sb-rec"(b) { stopSeq(); sbRec(b.dataset.sb); },
    "sb-me"(b) { const s = SB[b.dataset.sb]; if (s.myUrl) play(s.myUrl); },
    async "sb-modelme"(b) { const s = SB[b.dataset.sb]; await Voice.speak(s.model, { id: s.id }); if (s.myUrl) await play(s.myUrl); },
    "sb-self"(b) { const s = SB[b.dataset.sb]; s.self = b.dataset.v; if (s.onResult) s.onResult(+b.dataset.v, s); sbRefresh(b.dataset.sb); },
    "sb-skip"(b) { const s = SB[b.dataset.sb]; const el = document.getElementById(b.dataset.sb); if (el) el.querySelector(".fb").insertAdjacentHTML("afterbegin", '<p class="msg miss">' + biInline({ fr: "Phrase passée, non comptée comme réussie. Tu la reverras.", en: "Sentence skipped, not counted as a success. You will see it again." }) + "</p>"); if (s.onResult) s.onResult(0.3, s); },
    "ex-check"(b) { exCheck(b.dataset.ex); },
    "ex-hint"(b) { const x = EX[b.dataset.ex], n = +b.dataset.n; if (n <= x.hints + 1) x.hints = Math.max(x.hints, n); const i = document.querySelector("#" + b.dataset.ex + " input"); if (i) x.val = i.value; exRefresh(b.dataset.ex); },
    "ex-corr"(b) { const x = EX[b.dataset.ex]; x.corr = true; x.msg = null; exRefresh(b.dataset.ex); },
    "ex-next"(b) { exNext(b.dataset.ex); },
    "ex-acc"(b) { const i = document.querySelector("#" + b.dataset.ex + " input"); if (!i) return; const s = i.selectionStart == null ? i.value.length : i.selectionStart, e2 = i.selectionEnd == null ? s : i.selectionEnd; i.value = i.value.slice(0, s) + b.dataset.ch + i.value.slice(e2); EX[b.dataset.ex].val = i.value; i.focus(); i.setSelectionRange(s + 1, s + 1); },
    "pg-play"(b) { const g = PG[b.dataset.pg]; if (!g.cur || g.ans) { const p = pick(g.s.pairs); g.cur = { pair: p, side: Math.random() < 0.5 ? "a" : "b" }; g.ans = null; } Voice.speak(g.cur.pair[g.cur.side], {}); document.getElementById(b.dataset.pg).innerHTML = pgInner(b.dataset.pg); },
    "pg-pick"(b) { const g = PG[b.dataset.pg]; if (!g.cur || g.ans) return; g.ans = b.dataset.v; if (g.ans === g.cur.side) g.score++; document.getElementById(b.dataset.pg).innerHTML = pgInner(b.dataset.pg); },
    "pg-next"(b) { const g = PG[b.dataset.pg]; g.n++; g.cur = null; g.ans = null; document.getElementById(b.dataset.pg).innerHTML = pgInner(b.dataset.pg); },
    "pg-restart"(b) { const g = PG[b.dataset.pg]; g.n = 0; g.score = 0; g.cur = null; g.ans = null; document.getElementById(b.dataset.pg).innerHTML = pgInner(b.dataset.pg); },
    "ng-play"(b) { const g = NG[b.dataset.ng]; if (g.n == null || g.ok != null) { g.n = rndNum(g.max); g.ok = null; g.typed = ""; } Voice.speak(nombreEnLettres(g.n), {}); document.getElementById(b.dataset.ng).innerHTML = ngInner(b.dataset.ng); const i = document.querySelector("#" + b.dataset.ng + " input"); if (i) i.focus(); },
    "ng-check"(b) { const g = NG[b.dataset.ng]; if (g.n == null) return; const i = document.querySelector("#" + b.dataset.ng + " input"); g.typed = i ? i.value : g.typed; g.ok = parseInt(String(g.typed).replace(/\s/g, ""), 10) === g.n; document.getElementById(b.dataset.ng).innerHTML = ngInner(b.dataset.ng); },
    "ng-new"(b) { const g = NG[b.dataset.ng]; let n; do { n = rndNum(g.max); } while (n === g.say); g.say = n; document.getElementById(b.dataset.ng).innerHTML = ngInner(b.dataset.ng); },
    async "rp-play"(b) { const r = RP[b.dataset.rp], t = r.part.rp.turnsN[r.i]; rpAdvance(b.dataset.rp, true); await Voice.speak(t.say || t.fr, { pitch: 1.15 }); },
    "rp-next"(b) { rpAdvance(b.dataset.rp, b.dataset.ok === "1"); },
    "rp-hint"(b) { RP[b.dataset.rp].showHint = !RP[b.dataset.rp].showHint; rpRefresh(b.dataset.rp); },
    "rp-tr"(b) { const r = RP[b.dataset.rp]; r.showTr[b.dataset.k] = !r.showTr[b.dataset.k]; rpRefresh(b.dataset.rp); },
    "rp-restart"(b) { const r = RP[b.dataset.rp]; r.i = 0; r.fails = 0; r.log = []; r.full = false; rpRefresh(b.dataset.rp); },
    "rp-full"(b) { RP[b.dataset.rp].full = !RP[b.dataset.rp].full; rpRefresh(b.dataset.rp); },
    "ch-go"(b) { chToggle(b.dataset.ch, b); },
    "ch-self"(b) { const s = Store.get("self", {}); s[b.dataset.key] = b.dataset.v; Store.set("self", s); b.parentNode.querySelectorAll("button").forEach(x => { const on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on); }); },
    "play-url"(b) { play(b.dataset.url); },
    async "hw-rec"(b) { const w = HW[b.dataset.hw]; if (w.rec) { w.url = await w.rec.stop(); w.rec = null; } else { try { w.rec = await Mic.record(); } catch (e) { this.micBlocked(); } } document.getElementById(b.dataset.hw).innerHTML = hwInner(b.dataset.hw); },
    "test-play"() { Voice.speak("Bonjour, je suis votre voix de référence.", {}); },
    async "test-mic"() {
      const out = $("#test-out");
      if (!Mic.SR) { out.innerHTML = biInline({ fr: "Pas de reconnaissance vocale dans ce navigateur. Utilise l'enregistrement seul.", en: "No speech recognition in this browser. Use recording only." }); return; }
      out.innerHTML = F("J'écoute... dis « Bonjour »");
      try { const alts = await Mic.recognize(t => out.textContent = t); const r = compare(["bonjour"], alts); out.innerHTML = (r.score >= 0.85 ? "✓ " : "~ ") + F("Compris : « " + alts[0] + " »"); }
      catch (e) { out.innerHTML = "× " + biInline(Mic.errMsg(e)); if (e === "not-allowed") Mic.status = "blocked"; }
    },
    "reset-ask"() { $("#reset-zone").innerHTML = '<p class="msg miss">' + biInline({ fr: "Effacer toute la progression et les réglages de cet appareil ?", en: "Erase all progress and settings on this device?" }) + '</p><div class="row"><button class="btn main" data-act="reset-yes">' + F("Oui, effacer") + '</button><button class="btn" data-act="reset-no">' + F("Annuler") + "</button></div>"; },
    "reset-yes"() { Store.clear(); STATE.sub = {}; this.closeSettings(); this.applyPrefs(); this.go(); this.toast({ fr: "Progression effacée.", en: "Progress erased." }); },
    "reset-no"() { this.renderSettings(); }
  }
};

/* Accès pour les tests automatisés */
window.FP = { REF, PARTS, IDX, tokens, compare, genItem, nombreEnLettres, phonKey, exPool, normalize, canGenerate, analyse, backchain };

/* ==========================================================================
   Initialisation
   ========================================================================== */
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => App.init()); else App.init();
})();
