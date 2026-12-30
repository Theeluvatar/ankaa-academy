/* Ankaa Academy: accounts (Supabase) and progress sync.
   Runs before the app. The app keeps its state in localStorage keys "ankaaAcad_*";
   this file copies them to the learner's row in public.progress and back. */
(function () {
  "use strict";
  var CFG = window.ACAD_SUPABASE || {};
  var PREFIX = "ankaaAcad_";
  var TS_KEY = "ankaaAcad___ts";
  var HERE = location.origin + location.pathname.replace(/index\.html$/, "");
  var LS = window.localStorage;
  var rawSet = Storage.prototype.setItem;
  var rawRemove = Storage.prototype.removeItem;
  var client = null, user = null, pushTimer = null, pulled = false;

  window.ACAD_AUTH = { email: null, ready: false };

  function lang() {
    try { var v = JSON.parse(LS.getItem(PREFIX + "lang")); if (v === "fr" || v === "en") return v; } catch (e) {}
    return ((navigator.language || "en").toLowerCase().indexOf("fr") === 0) ? "fr" : "en";
  }
  var TXT = {
    en: {
      tagline: "Professional training in sustainability, supply chain, AI and operations.",
      in_h: "Sign in", up_h: "Create your account", fg_h: "Reset your password", np_h: "Choose a new password",
      email: "Email", pw: "Password", pw2: "New password (8 characters or more)", name: "First name",
      in_b: "Sign in", up_b: "Create my account", fg_b: "Send the reset link", np_b: "Save the new password",
      to_up: "New here? Create an account", to_in: "Already have an account? Sign in", to_fg: "Forgot your password?",
      consent: "I agree to the <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">privacy notice</a>: Ankaa Academy keeps my email, first name and learning progress to run my account.",
      need_consent: "Please accept the privacy notice to create an account.",
      sent_up: "Check your inbox: we sent a link to confirm your email. Open it on this device, then sign in.",
      sent_fg: "If an account exists for this email, a reset link is on its way.",
      np_ok: "Password saved. You are signed in.",
      bad_login: "Email or password not recognised.", unconfirmed: "Your email isn’t confirmed yet. Open the link we sent you (check spam too), then sign in.",
      weak: "Use at least 8 characters.", exists: "An account already exists for this email. Sign in instead.",
      rate: "Too many attempts. Wait a few minutes and try again.", generic: "Something went wrong. Please try again.",
      offline: "The account service cannot be reached. You can keep learning; your progress stays on this device.",
      busy: "Please wait…", resend: "Resend the confirmation email", resent: "Sent. Check your inbox and spam folder, then open the link on this device.", cont: "Continue on this device", lang_sw: "Français"
    },
    fr: {
      tagline: "Formation professionnelle en durabilité, supply chain, IA et opérations.",
      in_h: "Connexion", up_h: "Créer votre compte", fg_h: "Réinitialiser le mot de passe", np_h: "Choisir un nouveau mot de passe",
      email: "E-mail", pw: "Mot de passe", pw2: "Nouveau mot de passe (8 caractères ou plus)", name: "Prénom",
      in_b: "Se connecter", up_b: "Créer mon compte", fg_b: "Envoyer le lien", np_b: "Enregistrer le mot de passe",
      to_up: "Nouveau ? Créez un compte", to_in: "Déjà inscrit ? Connectez-vous", to_fg: "Mot de passe oublié ?",
      consent: "J’accepte la <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">politique de confidentialité</a> : Ankaa Academy conserve mon e-mail, mon prénom et ma progression pour gérer mon compte.",
      need_consent: "Acceptez la politique de confidentialité pour créer un compte.",
      sent_up: "Consultez votre boîte de réception : un lien vous attend pour confirmer votre e-mail. Ouvrez-le sur cet appareil, puis connectez-vous.",
      sent_fg: "Si un compte existe pour cet e-mail, un lien de réinitialisation vous a été envoyé.",
      np_ok: "Mot de passe enregistré. Vous êtes connecté.",
      bad_login: "E-mail ou mot de passe non reconnu.", unconfirmed: "Votre e-mail n’est pas encore confirmé. Ouvrez le lien reçu (vérifiez aussi les spams), puis connectez-vous.",
      weak: "Utilisez au moins 8 caractères.", exists: "Un compte existe déjà pour cet e-mail. Connectez-vous.",
      rate: "Trop de tentatives. Patientez quelques minutes.", generic: "Une erreur est survenue. Réessayez.",
      offline: "Le service de compte est injoignable. Vous pouvez continuer ; votre progression reste sur cet appareil.",
      busy: "Patientez…", resend: "Renvoyer l’e-mail de confirmation", resent: "Envoyé. Vérifiez votre boîte de réception et vos spams, puis ouvrez le lien sur cet appareil.", cont: "Continuer sur cet appareil", lang_sw: "English"
    }
  };
  function T(k) { return TXT[lang()][k]; }

  /* ---------- progress snapshot ---------- */
  function localTs() { return Number(LS.getItem(TS_KEY) || 0); }
  function snapshot() {
    var d = {};
    for (var i = 0; i < LS.length; i++) {
      var k = LS.key(i);
      if (k && k.indexOf(PREFIX) === 0 && k !== TS_KEY) d[k.slice(PREFIX.length)] = LS.getItem(k);
    }
    return d;
  }
  function hasLocalProgress() {
    // Returning learners (lessons done or leaves earned) see "Sign in" first; newcomers see "Create your account".
    try {
      var done = JSON.parse(LS.getItem(PREFIX + "done") || "{}"), pts = JSON.parse(LS.getItem(PREFIX + "pts") || "0");
      return Object.keys(done || {}).length > 0 || pts > 0 || LS.getItem(PREFIX + "everSigned") === "1";
    } catch (e) { return false; }
  }
  function clearLocal() {
    var ks = [];
    for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && k.indexOf(PREFIX) === 0 && k !== PREFIX + "lang") ks.push(k); }
    ks.forEach(function (k) { rawRemove.call(LS, k); });
  }
  function applyRemote(data, ts) {
    clearLocal();
    Object.keys(data || {}).forEach(function (k) { if (k !== "_ts") rawSet.call(LS, PREFIX + k, data[k]); });
    rawSet.call(LS, TS_KEY, String(ts || Date.now()));
  }

  // Every change the app saves marks the time and queues an upload.
  function touched(key) {
    if (typeof key !== "string" || key.indexOf(PREFIX) !== 0 || key === TS_KEY) return;
    rawSet.call(LS, TS_KEY, String(Date.now()));
    schedulePush();
  }
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === LS) touched(k); };
  Storage.prototype.removeItem = function (k) { rawRemove.call(this, k); if (this === LS) touched(k); };

  function schedulePush() {
    if (!client || !user || !pulled) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 2500);
  }
  function push() {
    if (!client || !user) return Promise.resolve();
    clearTimeout(pushTimer);
    var data = snapshot(); data._ts = localTs() || Date.now();
    return client.from("progress").upsert({ user_id: user.id, data: data, updated_at: new Date().toISOString() })
      .then(function (r) { if (r.error) console.warn("[academy] save failed", r.error.message); });
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && pulled) push(); });

  // After sign-in, device and account progress are MERGED, never overwritten: lessons done are united,
  // scores keep the best value, collections are united. (Before 5 Dec 2026 the newer side replaced the
  // other, so a fresh browser, whose start-up writes looked newer, could wipe an account.)
  function J(v, d) { try { return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function S_(v) { return JSON.stringify(v); }
  function mergeData(R, Lc) {
    R = R || {}; Lc = Lc || {};
    var out = {}, keys = {};
    Object.keys(R).concat(Object.keys(Lc)).forEach(function (k) { if (k !== "_ts") keys[k] = 1; });
    var rNewer = Number(R._ts || 0) >= localTs();
    Object.keys(keys).forEach(function (k) {
      var r = R[k], l = Lc[k];
      if (r == null) { out[k] = l; return; }
      if (l == null) { out[k] = r; return; }
      var rv = J(r, null), lv = J(l, null);
      if (k === "done" || k === "coll" || k === "cardAns" || k === "hid") {
        out[k] = S_(Object.assign({}, lv || {}, rv || {}, (function () { var o = {}; [lv, rv].forEach(function (x) { Object.keys(x || {}).forEach(function (i) { if (x[i]) o[i] = x[i]; }); }); return o; })()));
      } else if (k === "quiz" || k === "exam" || k === "last") {
        var o = Object.assign({}, lv || {});
        Object.keys(rv || {}).forEach(function (i) { var a = Number(o[i]), b2 = Number(rv[i]); o[i] = isNaN(a) ? rv[i] : Math.max(a, b2); });
        out[k] = S_(o);
      } else if (k === "pts") {
        out[k] = S_(Math.max(Number(lv) || 0, Number(rv) || 0));
      } else if (k === "cardLog" || k === "ints") {
        var seen = {}, arr = [];
        (Array.isArray(rv) ? rv : []).concat(Array.isArray(lv) ? lv : []).forEach(function (x) { var key = JSON.stringify(x); if (!seen[key]) { seen[key] = 1; arr.push(x); } });
        out[k] = S_(arr);
      } else if (k === "name") {
        out[k] = (lv ? l : r);
        if (!lv && rv) out[k] = r;
      } else if (k === "welcomed") {
        out[k] = S_(!!(lv || rv));
      } else {
        out[k] = rNewer ? r : l;   // settings: the most recently saved side wins
      }
    });
    return out;
  }
  function sync() {
    return client.from("progress").select("data").eq("user_id", user.id).maybeSingle().then(function (r) {
      if (r.error) { console.warn("[academy] load failed", r.error.message); pulled = true; return false; }
      pulled = true;
      var remote = r.data && r.data.data;
      var local = snapshot();
      if (!remote) return push().then(function () { return false; });
      var merged = mergeData(remote, local);
      var ts = Math.max(Number(remote._ts || 0), localTs(), Date.now());
      var changedLocal = Object.keys(merged).some(function (k) { return merged[k] !== local[k]; });
      var changedRemote = Object.keys(merged).some(function (k) { return merged[k] !== remote[k]; });
      if (changedLocal) applyRemote(merged, ts); else rawSet.call(LS, TS_KEY, String(ts));
      // Wait for the upload before a reload can cut it off
      return (changedRemote ? push() : Promise.resolve()).then(function () { return changedLocal; });
    });
  }

  /* ---------- screen: day = garden gate, night = night garden (follows the app's day/night setting) ---------- */
  function night() {
    var p = "auto"; try { p = JSON.parse(LS.getItem(PREFIX + "themePref")) || "auto"; } catch (e) {}
    if (p === "day" || p === "night") return p === "night";
    var h = new Date().getHours(); return !(h >= 7 && h < 19);
  }
  var COPY = {
    en: {
      day: { in: ["Your garden", "is waiting", "Sign in to tend it from any device."], up: ["Your garden", "starts with a seed", "Create your account and plant your first course."] },
      night: { in: ["Welcome back", "to your garden", "Your progress waits under the stars."], up: ["A garden", "under the stars", "Create your account and plant your first seed tonight."] },
      fg: ["Lost the key", "to your garden?", "Enter your email and we’ll send a new one."],
      np: ["A new key", "for your garden", "Choose a password you’ll remember."],
      btn: { in: "Enter my garden", up: "Plant my first seed", fg: "Send me a new key", np: "Save and enter" },
      to_up: "New here? Plant your first seed", to_in: "Already have a garden? Sign in"
    },
    fr: {
      day: { in: ["Votre jardin", "vous attend", "Connectez-vous pour le cultiver sur tous vos appareils."], up: ["Votre jardin", "commence par une graine", "Créez votre compte et plantez votre premier cours."] },
      night: { in: ["Bon retour", "dans votre jardin", "Votre progression vous attend sous les étoiles."], up: ["Un jardin", "sous les étoiles", "Créez votre compte et plantez votre première graine ce soir."] },
      fg: ["Perdu la clé", "de votre jardin ?", "Indiquez votre e-mail, nous vous en envoyons une nouvelle."],
      np: ["Une nouvelle clé", "pour votre jardin", "Choisissez un mot de passe facile à retenir."],
      btn: { in: "Entrer dans mon jardin", up: "Planter ma première graine", fg: "Recevoir une nouvelle clé", np: "Enregistrer et entrer" },
      to_up: "Nouveau ? Plantez votre première graine", to_in: "Déjà un jardin ? Connectez-vous"
    }
  };
  function C() { return COPY[lang()]; }
  function head(m) { var c = C(); return (m === "fg" || m === "np") ? c[m] : c[night() ? "night" : "day"][m]; }

  function scene(bg, fg) {
    return '<svg class="aasc" viewBox="0 0 400 210" preserveAspectRatio="none" aria-hidden="true">' + bg + '</svg>'
      + '<svg class="aasc" viewBox="0 0 400 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + fg + '</svg>';
  }
  var SCENE_DAY = scene(
    '<rect width="400" height="210" fill="#DCEAF5"/><path d="M0 158 Q110 118 215 146 T400 134 V210 H0Z" fill="#B9D3A6"/><path d="M0 182 Q150 158 400 176 V210 H0Z" fill="#9EC18A"/>',
    '<g class="aasun"><circle cx="300" cy="84" r="22" fill="#F3C14F"/><g stroke="#F3C14F" stroke-width="3" stroke-linecap="round"><line x1="300" y1="48" x2="300" y2="40"/><line x1="336" y1="84" x2="344" y2="84"/><line x1="264" y1="84" x2="256" y2="84"/><line x1="325" y1="59" x2="331" y2="53"/><line x1="275" y1="59" x2="269" y2="53"/><line x1="325" y1="109" x2="331" y2="115"/></g></g>'
    + '<ellipse cx="200" cy="170" rx="44" ry="9" fill="#7A5A3A"/>'
    + '<g class="aasprout"><path d="M200 168 v-20" stroke="#3E8E6A" stroke-width="3" stroke-linecap="round"/><path d="M200 154 q-12 -9 -19 -3 q8 8 19 3z M200 149 q12 -10 19 -4 q-8 9 -19 4z" fill="#5FA36F"/></g>');
  var SCENE_NIGHT = scene(
    '<rect width="400" height="210" fill="#0E1A3A"/><path d="M0 162 Q120 128 225 154 T400 144 V210 H0Z" fill="#1E3A3A"/><path d="M0 186 Q160 166 400 182 V210 H0Z" fill="#17302F"/>',
    '<g fill="#E8ECF5"><circle cx="40" cy="28" r="1.4"/><circle cx="96" cy="58" r="1.1"/><circle cx="150" cy="20" r="1.6"/><circle cx="250" cy="40" r="1.1"/><circle cx="340" cy="24" r="1.4"/><circle cx="372" cy="86" r="1.1"/><circle cx="62" cy="98" r="1"/><circle cx="300" cy="104" r="1"/></g>'
    + '<g transform="translate(200 72)"><circle r="30" fill="#1C2B52"/><path d="M0 -27 L5 -5 L27 0 L5 5 L0 27 L-5 5 L-27 0 L-5 -5Z" fill="#F3D58A"/><circle r="4" fill="#0E1A3A"/></g>'
    + '<g class="aasprout"><path d="M200 182 v-16" stroke="#6FA06F" stroke-width="3" stroke-linecap="round"/><path d="M200 171 q-10 -8 -16 -3 q7 7 16 3z M200 167 q10 -8 16 -3 q-7 7 -16 3z" fill="#8CC08C"/></g>');

  var css = "#acadAuth{position:fixed;inset:0;z-index:99999;overflow:auto;font-family:var(--sans,Inter),system-ui,-apple-system,Segoe UI,sans-serif;background:#FBF6EE;color:#162546}"
    + "#acadAuth.nt{background:#0E1A3A;color:#F4EFE4}"
    + "#acadAuth .aaw{max-width:460px;margin:0 auto}"
    + "#acadAuth .aatop{position:relative;height:230px}@media(min-width:900px){#acadAuth .aatop{height:300px}#acadAuth .aabrand{left:max(24px,calc(50% - 46vw))}#acadAuth .aalang{right:max(20px,calc(50% - 46vw))}#acadAuth .aabody{padding-top:20px}}"
    + "#acadAuth .aasc{position:absolute;inset:0;width:100%;height:100%}"
    + "#acadAuth .aabrand{position:absolute;top:18px;left:20px;display:flex;align-items:flex-end;gap:8px}"
    + "#acadAuth .aabrand small{font-size:9px;letter-spacing:.32em;color:#6B7590;margin-bottom:3px}#acadAuth.nt .aabrand small{color:#A6B0C8}"
    + "#acadAuth .aabrand img{height:28px;width:auto;display:block}"
    + "#acadAuth .aalang{position:absolute;top:14px;right:16px;background:rgba(255,255,255,.7);border:0;border-radius:999px;padding:7px 14px;font-size:13px;color:#162546;cursor:pointer}"
    + "#acadAuth.nt .aalang{background:rgba(255,255,255,.1);color:#F4EFE4}"
    + "#acadAuth .aabody{padding:8px 24px 32px;flex:1}"
    + "#acadAuth h1{font-family:var(--serif,Georgia),Georgia,serif;font-weight:700;font-size:32px;line-height:1.08;margin:6px 0 8px}"
    + "#acadAuth h1 em{display:block;font-style:italic;color:#A0701A}"
    + "#acadAuth.nt h1 em{color:#F3D58A}"
    + "#acadAuth .aasub{color:#6B7590;font-size:15px;line-height:1.5;margin:0 0 14px}"
    + "#acadAuth.nt .aasub{color:#A6B0C8}"
    + "#acadAuth label{display:block;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#6B7590;margin:12px 0 6px}"
    + "#acadAuth.nt label{color:#8F9BBB}"
    + "#acadAuth input[type=email],#acadAuth input[type=password],#acadAuth input[type=text]{width:100%;box-sizing:border-box;padding:14px 16px;border:1px solid #E6DCCB;border-radius:16px;font-size:16px;background:#fff;color:#162546}"
    + "#acadAuth.nt input[type=email],#acadAuth.nt input[type=password],#acadAuth.nt input[type=text]{background:rgba(255,255,255,.06);border-color:#2C3D68;color:#F4EFE4}"
    + "#acadAuth input:focus{outline:2px solid #D9B45A;border-color:#D9B45A}"
    + "#acadAuth .aack{text-transform:none;letter-spacing:0;display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.45;margin:16px 0 4px;color:#3B4663}"
    + "#acadAuth.nt .aack{color:#C3CAE0}"
    + "#acadAuth .aack input{margin-top:2px;width:18px;height:18px;flex:none;accent-color:#B8860B}"
    + "#acadAuth a{color:#8A5A0B}#acadAuth.nt a{color:#F3D58A}"
    + "#acadAuth .aago{width:100%;margin-top:20px;padding:16px 20px;border:0;border-radius:999px;background:#F3C14F;color:#162546;font-weight:700;font-size:16px;cursor:pointer;display:flex;justify-content:space-between;align-items:center}"
    + "#acadAuth.nt .aago{background:#F3D58A;color:#0E1A3A}"
    + "#acadAuth .aago[disabled]{opacity:.6;cursor:default}"
    + "#acadAuth .aalinks{display:flex;flex-direction:column;gap:12px;margin-top:18px;text-align:center}"
    + "#acadAuth .aalinks button{background:none;border:0;color:#8A5A0B;font-size:14px;cursor:pointer;padding:2px}"
    + "#acadAuth.nt .aalinks button{color:#F3D58A}"
    + "#acadAuth .aamsg{margin-top:14px;font-size:14px;line-height:1.45;padding:10px 12px;border-radius:12px;display:none}"
    + "#acadAuth .aamsg.err{display:block;background:#FBEBEB;color:#8E2F1F}"
    + "#acadAuth .aamsg.ok{display:block;background:#E5F4E4;color:#245C3E}"
    + "#acadAuth .aasprout{transform-origin:200px 170px;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}"
    + "#acadAuth.grow .aasprout{transform:scale(1.9)}"
    + "#acadAuth.grow{transition:opacity .35s .45s;opacity:0}"
    + "@media (prefers-reduced-motion:reduce){#acadAuth .aasprout,#acadAuth.grow{transition:none}}";

  var root = null, mode = "in";
  function showScreen(m, note) {
    mode = m || mode;
    if (!root) {
      var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
      root = document.createElement("div"); root.id = "acadAuth"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Ankaa Academy");
      (document.body || document.documentElement).appendChild(root);
      root.addEventListener("submit", onSubmit);
      root.addEventListener("click", onClick);
    }
    var nt = night(); root.className = nt ? "nt" : "";
    var h = head(mode), c = C();
    var f = "";
    if (mode === "up") f += '<label for="aaName">' + T("name") + '</label><input id="aaName" type="text" autocomplete="given-name" required maxlength="60">';
    if (mode !== "np") f += '<label for="aaEmail">' + T("email") + '</label><input id="aaEmail" type="email" autocomplete="email" required>';
    if (mode === "in" || mode === "up") f += '<label for="aaPw">' + T("pw") + '</label><input id="aaPw" type="password" minlength="8" required autocomplete="' + (mode === "up" ? "new-password" : "current-password") + '">';
    if (mode === "np") f += '<label for="aaPw">' + T("pw2") + '</label><input id="aaPw" type="password" minlength="8" required autocomplete="new-password">';
    if (mode === "up") f += '<label class="aack"><input id="aaOk" type="checkbox"><span>' + T("consent") + "</span></label>";
    var links = "";
    if (mode === "in") links = '<button type="button" data-aa="up">' + c.to_up + '</button><button type="button" data-aa="fg">' + T("to_fg") + "</button>";
    else if (mode !== "np") links = '<button type="button" data-aa="in">' + c.to_in + "</button>";
    root.innerHTML = '<div class="aatop">' + (nt ? SCENE_NIGHT : SCENE_DAY)
      + '<div class="aabrand"><img src="assets/' + (nt ? "ankaa-logo-light.png" : "ankaa-logo-dark.png") + '" alt="Ankaa"><small>ACADEMY</small></div>'
      + '<button type="button" class="aalang" data-aa="lang">' + T("lang_sw") + "</button></div><div class=\"aaw\">"
      + '<form class="aabody" novalidate><h1>' + h[0] + "<em>" + h[1] + '</em></h1><p class="aasub">' + h[2] + "</p>" + f
      + '<button class="aago" type="submit"><span>' + c.btn[mode] + '</span><span aria-hidden="true">→</span></button><div class="aamsg" id="aaMsg" aria-live="polite"></div><div class="aalinks">' + links + "</div></form></div>";
    if (note) say(note[0], note[1]);
    var first = root.querySelector("input"); if (first && window.matchMedia("(min-width:700px)").matches) setTimeout(function () { try { first.focus(); } catch (e) {} }, 50);
  }
  function hideScreen() {
    if (!root) return; var r = root; root = null;
    r.classList.add("grow"); setTimeout(function () { r.remove(); }, 850);
  }
  function say(kind, text) { var m = root && root.querySelector("#aaMsg"); if (m) { m.className = "aamsg " + kind; m.textContent = text; } }
  function val(id) { var e = root.querySelector("#" + id); return e ? e.value.trim() : ""; }
  function errText(e) {
    var s = ((e && (e.code || "")) + " " + (e && e.message || "")).toLowerCase();
    if (s.indexOf("not confirmed") >= 0 || s.indexOf("email_not_confirmed") >= 0) return T("unconfirmed");
    if (s.indexOf("invalid") >= 0 && s.indexOf("credential") >= 0) return T("bad_login");
    if (s.indexOf("already") >= 0) return T("exists");
    if (s.indexOf("rate") >= 0 || s.indexOf("too many") >= 0) return T("rate");
    if (s.indexOf("password") >= 0 && (s.indexOf("6") >= 0 || s.indexOf("8") >= 0 || s.indexOf("weak") >= 0)) return T("weak");
    if (s.indexOf("fetch") >= 0 || s.indexOf("network") >= 0) return T("offline");
    return T("generic");
  }
  function onClick(ev) {
    var b = ev.target.closest("[data-aa]"); if (!b) return;
    var a = b.getAttribute("data-aa");
    if (a === "lang") { rawSet.call(LS, PREFIX + "lang", JSON.stringify(lang() === "fr" ? "en" : "fr")); showScreen(mode); return; }
    if (a === "skip") { hideScreen(); return; }
    if (a === "resend") {
      var em = val("aaEmail"); b.disabled = true;
      client.auth.resend({ type: "signup", email: em, options: { emailRedirectTo: HERE } })
        .then(function (r) { if (r.error) throw r.error; say("ok", T("resent")); }, function () {})
        .catch(function (e) { b.disabled = false; say("err", errText(e)); });
      return;
    }
    showScreen(a);
  }
  function onSubmit(ev) {
    ev.preventDefault();
    var btn = root.querySelector(".aago"), email = val("aaEmail"), pw = (root.querySelector("#aaPw") || {}).value || "";
    if ((mode === "up" || mode === "np") && pw.length < 8) return say("err", T("weak"));
    if (mode === "up" && !root.querySelector("#aaOk").checked) return say("err", T("need_consent"));
    btn.disabled = true; btn.firstChild.textContent = T("busy");
    var done = function () { if (root) { btn.disabled = false; btn.firstChild.textContent = C().btn[mode]; } };
    var p;
    if (mode === "in") p = client.auth.signInWithPassword({ email: email, password: pw }).then(function (r) { if (r.error) throw r.error; });
    else if (mode === "up") {
      var name = val("aaName");
      p = client.auth.signUp({ email: email, password: pw, options: { emailRedirectTo: HERE, data: { first_name: name, lang: lang(), consent_at: new Date().toISOString() } } })
        .then(function (r) {
          if (r.error) throw r.error;
          if (r.data && r.data.user && r.data.user.identities && r.data.user.identities.length === 0) throw { message: "already registered" };
          if (name) rawSet.call(LS, PREFIX + "name", JSON.stringify(name));
          if (!r.data.session) { showScreen("in", ["ok", T("sent_up")]); var e = root.querySelector("#aaEmail"); if (e) e.value = email; }
        });
    }
    else if (mode === "fg") p = client.auth.resetPasswordForEmail(email, { redirectTo: HERE }).then(function (r) { if (r.error) throw r.error; say("ok", T("sent_fg")); });
    else if (mode === "np") p = client.auth.updateUser({ password: pw }).then(function (r) { if (r.error) throw r.error; recovering = false; afterSignIn(r.data.user, T("np_ok")); });
    p.then(done, function (e) {
      done(); var t = errText(e); say("err", t);
      if (t === T("unconfirmed") && !root.querySelector('[data-aa="resend"]')) root.querySelector(".aalinks").insertAdjacentHTML("afterbegin", '<button type="button" data-aa="resend">' + T("resend") + "</button>");
      if (t === T("offline") && !root.querySelector('[data-aa="skip"]')) root.querySelector(".aalinks").insertAdjacentHTML("afterbegin", '<button type="button" data-aa="skip">' + T("cont") + "</button>");
    });
  }

  /* ---------- session ---------- */
  var recovering = /type=recovery/.test(location.hash);
  function afterSignIn(u) {
    user = u; window.ACAD_AUTH.email = u.email; window.ACAD_AUTH.ready = true; window.ACAD_AUTH.user = u; window.ACAD_AUTH.client = client;
    try { document.dispatchEvent(new CustomEvent("acad-auth")); } catch (e) {}
    var meta = u.user_metadata || {};
    if (meta.first_name && !LS.getItem(PREFIX + "name")) rawSet.call(LS, PREFIX + "name", JSON.stringify(meta.first_name));
    if (recovering) return showScreen("np");
    sync().then(function (reload) {
      if (reload) { location.reload(); return; }
      hideScreen();
      try { if (typeof window.render === "function") window.render(); } catch (e) {}
    });
  }
  function signOut() {
    var go = function () { clearLocal(); rawRemove.call(LS, TS_KEY); rawSet.call(LS, PREFIX + "everSigned", "1"); location.reload(); };
    (pulled ? push() : Promise.resolve()).then(function () { return client.auth.signOut(); }).then(go, go);
  }
  window.ACAD_AUTH.signOut = signOut;
  // Account deletion (Google Play): removes the account and all its data on the server, then everything on this device.
  function deleteAccount() {
    if (!client || !user) return Promise.reject(new Error("not signed in"));
    return client.rpc("delete_my_account").then(function (r) {
      if (r.error) throw r.error;
      clearLocal();
      try { Object.keys(LS).forEach(function (k) { if (k.indexOf(PREFIX) === 0 || /^sb-.*-auth-token$/.test(k)) rawRemove.call(LS, k); }); } catch (e) {}
      return client.auth.signOut({ scope: "local" }).catch(function () {});
    });
  }
  window.ACAD_AUTH.deleteAccount = deleteAccount;
  // Tester questionnaire (tester-feedback.sql): one row per submission, readable only by its author and admins.
  window.ACAD_AUTH.sendFeedback = function (answers, lg) {
    if (!client || !user) return Promise.reject(new Error("not signed in"));
    return client.from("tester_feedback").insert({ user_id: user.id, answers: answers, lang: lg || lang() }).then(function (r) { if (r.error) throw r.error; });
  };
  document.addEventListener("click", function (ev) { if (ev.target.closest && ev.target.closest("[data-signout]")) { ev.preventDefault(); signOut(); } });

  function start() {
    if (!window.supabase || !CFG.url || !CFG.anonKey) {
      console.warn("[academy] accounts unavailable; running on this device only");
      return;
    }
    client = window.supabase.createClient(CFG.url, CFG.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "implicit" } });
    // Show the screen at once unless a session is stored; the stored session is then checked.
    var stored = false;
    try { stored = Object.keys(LS).some(function (k) { return /^sb-.*-auth-token$/.test(k); }); } catch (e) {}
    if (!stored && !/access_token=/.test(location.hash)) showScreen(hasLocalProgress() ? "in" : "up");
    client.auth.onAuthStateChange(function (event, session) {
      if (event === "PASSWORD_RECOVERY") { recovering = true; user = session && session.user; showScreen("np"); return; }
      if ((event === "SIGNED_IN" || event === "INITIAL_SESSION") && session && session.user) {
        if (!user || user.id !== session.user.id) setTimeout(function () { afterSignIn(session.user); }, 0);
        return;
      }
      if (event === "INITIAL_SESSION" && !session) showScreen(root ? mode : (hasLocalProgress() ? "in" : "up"));
      if (event === "SIGNED_OUT") { user = null; window.ACAD_AUTH.email = null; window.ACAD_AUTH.user = null; }
    });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
