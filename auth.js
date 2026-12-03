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
      consent: "I agree to the <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">privacy notice</a>: Ankaa Partners stores my email, name and learning progress to run my account.",
      need_consent: "Please accept the privacy notice to create an account.",
      sent_up: "Check your inbox: we sent a link to confirm your email. Open it on this device, then sign in.",
      sent_fg: "If an account exists for this email, a reset link is on its way.",
      np_ok: "Password saved. You are signed in.",
      bad_login: "Email or password not recognised.", unconfirmed: "Please confirm your email first: open the link we sent you.",
      weak: "Use at least 8 characters.", exists: "An account already exists for this email. Sign in instead.",
      rate: "Too many attempts. Wait a few minutes and try again.", generic: "Something went wrong. Please try again.",
      offline: "The account service cannot be reached. You can keep learning; your progress stays on this device.",
      busy: "Please wait…", cont: "Continue on this device", lang_sw: "Français"
    },
    fr: {
      tagline: "Formation professionnelle en durabilité, supply chain, IA et opérations.",
      in_h: "Connexion", up_h: "Créer votre compte", fg_h: "Réinitialiser le mot de passe", np_h: "Choisir un nouveau mot de passe",
      email: "E-mail", pw: "Mot de passe", pw2: "Nouveau mot de passe (8 caractères ou plus)", name: "Prénom",
      in_b: "Se connecter", up_b: "Créer mon compte", fg_b: "Envoyer le lien", np_b: "Enregistrer le mot de passe",
      to_up: "Nouveau ? Créez un compte", to_in: "Déjà inscrit ? Connectez-vous", to_fg: "Mot de passe oublié ?",
      consent: "J’accepte la <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">politique de confidentialité</a> : Ankaa Partners conserve mon e-mail, mon prénom et ma progression pour gérer mon compte.",
      need_consent: "Acceptez la politique de confidentialité pour créer un compte.",
      sent_up: "Consultez votre boîte de réception : un lien vous attend pour confirmer votre e-mail. Ouvrez-le sur cet appareil, puis connectez-vous.",
      sent_fg: "Si un compte existe pour cet e-mail, un lien de réinitialisation vous a été envoyé.",
      np_ok: "Mot de passe enregistré. Vous êtes connecté.",
      bad_login: "E-mail ou mot de passe non reconnu.", unconfirmed: "Confirmez d’abord votre e-mail en ouvrant le lien reçu.",
      weak: "Utilisez au moins 8 caractères.", exists: "Un compte existe déjà pour cet e-mail. Connectez-vous.",
      rate: "Trop de tentatives. Patientez quelques minutes.", generic: "Une erreur est survenue. Réessayez.",
      offline: "Le service de compte est injoignable. Vous pouvez continuer ; votre progression reste sur cet appareil.",
      busy: "Patientez…", cont: "Continuer sur cet appareil", lang_sw: "English"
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

  // After sign-in: the newer of device and account wins; an empty account takes the device's progress.
  function sync() {
    return client.from("progress").select("data").eq("user_id", user.id).maybeSingle().then(function (r) {
      if (r.error) { console.warn("[academy] load failed", r.error.message); pulled = true; return false; }
      var remote = r.data && r.data.data;
      var rts = remote ? Number(remote._ts || 0) : 0;
      pulled = true;
      if (remote && rts > localTs()) {
        applyRemote(remote, rts);
        return true; // reload needed
      }
      if (!remote || rts < localTs()) push();
      return false;
    });
  }

  /* ---------- screen ---------- */
  var css = "#acadAuth{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;background:linear-gradient(180deg,#DCEAF5 0%,#F6EEE2 100%);font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:#162546;overflow:auto}"
    + "#acadAuth .aaw{width:100%;max-width:400px}"
    + "#acadAuth .aalogo{display:block;height:46px;margin:0 auto 10px}"
    + "#acadAuth .aatag{text-align:center;color:#6B7590;font-size:14px;line-height:1.5;margin:0 0 22px}"
    + "#acadAuth .aabox{border-left:1px solid #EDE5D6!important;background:#fff;border:1px solid #EDE5D6;border-radius:24px;padding:24px;box-shadow:0 10px 30px -18px rgba(22,37,70,.35)}"
    + "#acadAuth h1{font-family:Georgia,'Times New Roman',serif;font-size:26px;margin:0 0 16px;font-weight:700}"
    + "#acadAuth label{display:block;font-size:13px;color:#6B7590;margin:12px 0 6px}"
    + "#acadAuth input[type=email],#acadAuth input[type=password],#acadAuth input[type=text]{width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid #DCD3C2;border-radius:14px;font-size:16px;background:#FBF6EE;color:#162546}"
    + "#acadAuth input:focus{outline:2px solid #D9B45A;border-color:#D9B45A}"
    + "#acadAuth .aack{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.45;color:#3B4663;margin:16px 0 4px}"
    + "#acadAuth .aack input{margin-top:2px;width:18px;height:18px;flex:none;accent-color:#B8860B}"
    + "#acadAuth a{color:#8A5A0B}"
    + "#acadAuth .aago{width:100%;margin-top:18px;padding:15px;border:0;border-radius:999px;background:#F3C14F;color:#162546;font-weight:700;font-size:16px;cursor:pointer}"
    + "#acadAuth .aago[disabled]{opacity:.6;cursor:default}"
    + "#acadAuth .aalinks{display:flex;flex-direction:column;gap:10px;margin-top:16px;text-align:center}"
    + "#acadAuth .aalinks button{background:none;border:0;color:#8A5A0B;font-size:14px;cursor:pointer;padding:2px}"
    + "#acadAuth .aamsg{margin-top:14px;font-size:14px;line-height:1.45;padding:10px 12px;border-radius:12px;display:none}"
    + "#acadAuth .aamsg.err{display:block;background:#FBEBEB;color:#8E2F1F}"
    + "#acadAuth .aamsg.ok{display:block;background:#E5F4E4;color:#245C3E}"
    + "#acadAuth .aalang{display:block;margin:18px auto 0;background:none;border:1px solid #DCD3C2;border-radius:999px;padding:7px 16px;color:#162546;cursor:pointer;font-size:13px}";

  var root = null, mode = "in";
  function showScreen(m, note) {
    mode = m || mode;
    if (!root) {
      var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
      root = document.createElement("div"); root.id = "acadAuth"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true");
      (document.body || document.documentElement).appendChild(root);
      root.addEventListener("submit", onSubmit);
      root.addEventListener("click", onClick);
    }
    var f = "";
    if (mode === "up") f += '<label for="aaName">' + T("name") + '</label><input id="aaName" type="text" autocomplete="given-name" required maxlength="60">';
    if (mode !== "np") f += '<label for="aaEmail">' + T("email") + '</label><input id="aaEmail" type="email" autocomplete="email" required>';
    if (mode === "in" || mode === "up") f += '<label for="aaPw">' + T("pw") + '</label><input id="aaPw" type="password" minlength="8" required autocomplete="' + (mode === "up" ? "new-password" : "current-password") + '">';
    if (mode === "np") f += '<label for="aaPw">' + T("pw2") + '</label><input id="aaPw" type="password" minlength="8" required autocomplete="new-password">';
    if (mode === "up") f += '<label class="aack"><input id="aaOk" type="checkbox"><span>' + T("consent") + "</span></label>";
    var links = "";
    if (mode === "in") links = '<button type="button" data-aa="up">' + T("to_up") + '</button><button type="button" data-aa="fg">' + T("to_fg") + "</button>";
    else if (mode !== "np") links = '<button type="button" data-aa="in">' + T("to_in") + "</button>";
    root.innerHTML = '<div class="aaw"><img class="aalogo" src="assets/ankaa-logo-dark.png" alt="Ankaa Academy" onerror="this.style.display=\'none\'"><p class="aatag">' + T("tagline") + '</p>'
      + '<form class="aabox" novalidate><h1>' + T(mode + "_h") + "</h1>" + f
      + '<button class="aago" type="submit">' + T(mode + "_b") + '</button><div class="aamsg" id="aaMsg" aria-live="polite"></div><div class="aalinks">' + links + "</div></form>"
      + '<button type="button" class="aalang" data-aa="lang">' + T("lang_sw") + "</button></div>";
    if (note) say(note[0], note[1]);
    var first = root.querySelector("input"); if (first) setTimeout(function () { try { first.focus(); } catch (e) {} }, 50);
  }
  function hideScreen() { if (root) { root.remove(); root = null; } }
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
    showScreen(a);
  }
  function onSubmit(ev) {
    ev.preventDefault();
    var btn = root.querySelector(".aago"), email = val("aaEmail"), pw = (root.querySelector("#aaPw") || {}).value || "";
    if ((mode === "up" || mode === "np") && pw.length < 8) return say("err", T("weak"));
    if (mode === "up" && !root.querySelector("#aaOk").checked) return say("err", T("need_consent"));
    btn.disabled = true; btn.textContent = T("busy");
    var done = function () { if (root) { btn.disabled = false; btn.textContent = T(mode + "_b"); } };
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
      if (t === T("offline") && !root.querySelector('[data-aa="skip"]')) root.querySelector(".aalinks").insertAdjacentHTML("afterbegin", '<button type="button" data-aa="skip">' + T("cont") + "</button>");
    });
  }

  /* ---------- session ---------- */
  var recovering = /type=recovery/.test(location.hash);
  function afterSignIn(u) {
    user = u; window.ACAD_AUTH.email = u.email; window.ACAD_AUTH.ready = true;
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
      if (event === "SIGNED_OUT") { user = null; window.ACAD_AUTH.email = null; }
    });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
