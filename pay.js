/* Ankaa Academy: subscriptions (free plan, 14-day trial, founding offer, Stripe on the web).
   Runs only where ACAD_PAY_CONFIG.live is true or on the test version. Never holds a secret key:
   payments go through Stripe payment links, the subscription row is written by a Supabase Edge Function. */
(function () {
  var CFG = window.ACAD_PAY_CONFIG || {};
  var TEST = /\/staging\//.test(location.pathname) || location.protocol === "file:";
  function enabled() { return !!CFG.live || TEST; }
  if (!enabled()) { window.ACAD_PAY = { enabled: function () { return false; }, access: function () { return { full: true, mode: "off" }; } }; return; }

  var SUB = null, LOADED = false, PREVIEW_KEY = "ankaaPay_preview", ENDED_KEY = "ankaaPay_endedSeen";
  function fr() { try { return (typeof L === "function" ? L() : "en") === "fr"; } catch (e) { return false; } }
  function w(en, f) { return fr() ? f : en; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function day(d) { return new Date(d).toLocaleDateString(fr() ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function cad(n) { var s = Number(n) % 1 ? Number(n).toFixed(2) : String(n); return fr() ? s.replace(".", ",") + " $ CA" : "CA$" + s; }
  function user() { return window.ACAD_AUTH && ACAD_AUTH.user; }

  /* ---------- the Android app (Google Play) ---------- */
  try { if (/^android-app:\/\//.test(document.referrer)) sessionStorage.setItem("ankaaTWA", "1"); } catch (e) {}
  function inAndroidApp() { try { return sessionStorage.getItem("ankaaTWA") === "1"; } catch (e) { return false; } }

  /* ---------- price zone, from the device's time zone ---------- */
  var ZA = /^(America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Whitehorse|Yellowknife|Iqaluit|New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky|North_Dakota|Juneau|Adak)|Pacific\/(Honolulu|Auckland)|Europe\/(London|Dublin|Paris|Berlin|Amsterdam|Brussels|Luxembourg|Zurich|Vienna|Copenhagen|Stockholm|Oslo|Helsinki|Monaco|Andorra|Vaduz|Busingen)|Atlantic\/Reykjavik|Asia\/(Dubai|Qatar|Riyadh|Kuwait|Bahrain|Muscat|Tokyo|Singapore|Hong_Kong)|Australia\/)/;
  var ZC = /^(Africa\/(?!Johannesburg)|Asia\/(Kolkata|Calcutta|Karachi|Dhaka|Kathmandu|Colombo|Manila|Jakarta|Ho_Chi_Minh|Saigon|Yangon|Tashkent|Amman|Beirut|Baghdad|Damascus|Gaza|Hebron|Aden|Kabul)|Indian\/)/;
  function zone() { var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {} return ZA.test(tz) ? "A" : ZC.test(tz) ? "C" : "B"; }
  function prices() { return (CFG.prices || {})[zone()] || { month: 15, year: 150, founding: 90 }; }
  function founding() { return !CFG.foundingUntil || new Date(CFG.foundingUntil + "T23:59:59") >= new Date(); }

  /* ---------- who has access ---------- */
  function trialEnd() {
    var u = user(), launch = new Date((CFG.launch || "2027-01-05") + "T00:00:00");
    var start = u && u.created_at ? new Date(Math.max(new Date(u.created_at), launch)) : launch;
    return new Date(start.getTime() + (CFG.trialDays || 14) * 864e5);
  }
  function subActive(s) {
    if (!s) return false;
    if (s.comp) return true;
    if (["active", "trialing", "past_due"].indexOf(s.status) < 0) return false;
    return !s.current_period_end || new Date(s.current_period_end) > new Date();
  }
  function preview() { if (!TEST) return ""; try { return localStorage.getItem(PREVIEW_KEY) || ""; } catch (e) { return ""; } }
  function access() {
    var p = preview(), te = trialEnd();
    if (p === "free" || p === "ended") return { full: false, mode: "free", trialEnd: new Date(Date.now() - 864e5) };
    if (p === "trial") return { full: true, mode: "trial", trialEnd: new Date(Date.now() + 9 * 864e5) };
    if (p === "sub") return { full: true, mode: "sub", sub: { source: "stripe", plan: "founding", status: "active", price_cad: prices().founding, current_period_end: new Date(Date.now() + 300 * 864e5).toISOString() } };
    if (subActive(SUB)) return { full: true, mode: "sub", sub: SUB };
    if (new Date() < te) return { full: true, mode: "trial", trialEnd: te };
    return { full: false, mode: "free", trialEnd: te, sub: SUB };
  }

  function load() {
    var u = user(), c = window.ACAD_AUTH && ACAD_AUTH.client;
    if (!u || !c) return;
    c.from("subscriptions").select("*").eq("user_id", u.id).maybeSingle().then(function (r) {
      SUB = r && !r.error ? r.data : null; LOADED = true; refresh(); maybeEnded();
    }, function () { LOADED = true; });
  }
  document.addEventListener("acad-auth", load);
  if (user()) load();
  function refresh() { try { if (typeof render === "function" && !document.querySelector(".payov")) render(false); } catch (e) {} }

  /* ---------- free plan: module 1 of every course; the rest needs the trial or a subscription ---------- */
  function moduleIndex(mid) {
    var all = window.ACAD_COURSES || {};
    for (var k in all) { var ms = (all[k] && all[k].modules) || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === mid) return i; }
    return -1;
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-lesson],[data-quiz],[data-exam],[data-mock],[data-payshow],[data-pv]");
    if (!el) return;
    if (el.dataset.payshow) { e.preventDefault(); e.stopImmediatePropagation(); show(el.dataset.payshow); return; }
    if (el.dataset.pv) { if (el.dataset.pv === "plans") { e.preventDefault(); e.stopImmediatePropagation(); show("sub"); } return; }
    var a = access(); if (a.full) return;
    try { if (window.ACAD_LEAVES && ACAD_LEAVES.isUnlocked(cur().id)) return; } catch (x) {}
    var mid = el.dataset.lesson ? el.dataset.lesson.split(":")[0] : el.dataset.quiz || null;
    if (mid && moduleIndex(mid) <= 0) return;
    e.preventDefault(); e.stopImmediatePropagation(); show("plans");
  }, true);

  /* ---------- screens ---------- */
  var CHK = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4L19 7"/></svg>';
  var pick = "year";
  function li(t) { return '<div class="payli">' + CHK + "<span>" + t + "</span></div>"; }
  function badge() {
    if (!founding()) return "";
    var end = CFG.foundingUntil ? " · " + w("ENDS ", "JUSQU’AU ") + day(CFG.foundingUntil + "T12:00:00").toUpperCase() : "";
    return '<div class="paybadge">' + w("FOUNDING MEMBER OFFER", "OFFRE MEMBRE FONDATEUR") + esc(end) + "</div>";
  }
  function yearPrice() { var p = prices(); return founding() ? p.founding : p.year; }
  function plansView(ended) {
    var p = prices(), f = founding(), yp = yearPrice(), save = Math.round((1 - yp / (f ? p.year : p.month * 12)) * 100);
    var head = ended
      ? "<h1>" + w("Your 14 free days are over", "Vos 14 jours gratuits sont terminés") + "</h1><p class=\"payp\">" + w("Your garden, leaves, progress and certificates are all kept.", "Votre jardin, vos feuilles, votre progression et vos certificats sont conservés.") + "</p>"
      : badge() + "<h1>" + w("Unlock every course", "Débloquez tous les cours") + "</h1><p class=\"payp\">" + (access().mode === "free" ? w("Module 1 of every course stays free.", "Le module 1 de chaque cours reste gratuit.") : w("Start with 14 days of full access, free.", "Commencez par 14 jours d’accès complet, gratuits.")) + "</p>";
    var yearCard = '<button class="paycard' + (pick === "year" ? " on" : "") + '" role="radio" aria-checked="' + (pick === "year") + '" data-paypick="year"><span class="payrad"></span><span class="paycb">'
      + '<span class="payrow"><b>' + w("Annual", "Annuel") + "</b>" + (save > 0 ? '<span class="paysave">' + w("SAVE ", "−") + save + "%</span>" : "") + "</span>"
      + '<span class="payprice"><span class="payamt">' + cad(yp) + "</span>" + (f ? '<s>' + cad(p.year) + "</s>" : "") + "<span>/ " + w("year", "an") + "</span></span>"
      + (f ? '<span class="paynote">' + w("Your founding price stays " + cad(yp) + " a year for as long as you stay subscribed.", "Votre prix fondateur reste à " + cad(yp) + " par an tant que vous restez abonné.") + "</span>" : "") + "</span></button>";
    var monthCard = '<button class="paycard' + (pick === "month" ? " on" : "") + '" role="radio" aria-checked="' + (pick === "month") + '" data-paypick="month"><span class="payrad"></span><span class="paycb"><span class="payrow"><b>' + w("Monthly", "Mensuel") + '</b><span><span class="payamt sm">' + cad(p.month) + "</span> / " + w("month", "mois") + "</span></span></span></button>";
    var free = ended ? '<div class="card paybox"><div class="num">' + w("STILL FREE FOR YOU", "TOUJOURS GRATUIT") + "</div>" + li(w("Module 1 of every course", "Le module 1 de chaque cours")) + li(w("Your daily card and your garden", "Votre carte du jour et votre jardin")) + li(w("The games", "Les jeux")) + "</div>" : "";
    var incl = '<div class="paygrid">' + li(w("All 50+ courses and tracks", "Plus de 50 cours et parcours")) + li(w("Final exams and certificates", "Examens finaux et certificats")) + li(w("Specialisation diplomas", "Diplômes de spécialisation")) + li(w("English and French", "Anglais et français")) + "</div>";
    var when = pick === "year" ? cad(yp) + " " + w("for the year", "pour l’année") : cad(p.month) + " " + w("a month", "par mois");
    var fine = access().mode === "trial" || ended || access().mode === "free"
      ? w("You pay " + when + ". Cancel anytime in Profile › Subscription. You keep access until the end of the period you paid for.", "Vous payez " + when + ". Résiliez quand vous voulez dans Profil › Abonnement. Votre accès continue jusqu’à la fin de la période payée.")
      : "";
    var cta = '<button class="btn gold paycta" data-paybuy="' + pick + '">' + (ended ? w("Become a founding member", "Devenir membre fondateur") : w("Subscribe", "S’abonner")) + "</button>";
    return head + free + '<div role="radiogroup" aria-label="' + w("Choose a plan", "Choisir une formule") + '" class="paycards">' + yearCard + monthCard + "</div>" + (ended ? "" : incl)
      + '<div class="payfoot">' + cta + '<p class="payfine">' + fine + '</p><button class="paylink" data-payclose="1">' + w("Keep learning for free", "Continuer gratuitement") + "</button></div>";
  }
  // Inside the Android app (Google Play): no prices, no buy button and no link to pay elsewhere.
  function androidView(ended) {
    var head = ended
      ? "<h1>" + w("Your 14 free days are over", "Vos 14 jours gratuits sont terminés") + "</h1><p class=\"payp\">" + w("Your garden, leaves, progress and certificates are all kept.", "Votre jardin, vos feuilles, votre progression et vos certificats sont conservés.") + "</p>"
      : "<h1>" + w("Part of the full plan", "Inclus dans la formule complète") + "</h1><p class=\"payp\">" + w("Module 1 of every course is free.", "Le module 1 de chaque cours est gratuit.") + "</p>";
    var free = '<div class="card paybox"><div class="num">' + w("FREE FOR YOU", "GRATUIT POUR VOUS") + "</div>" + li(w("Module 1 of every course", "Le module 1 de chaque cours")) + li(w("Your daily card and your garden", "Votre carte du jour et votre jardin")) + li(w("The games", "Les jeux")) + "</div>";
    var full = '<div class="card paybox"><div class="num">' + w("IN THE FULL PLAN", "DANS LA FORMULE COMPLÈTE") + "</div>" + li(w("Modules 2 and up of every course", "Les modules 2 et suivants de chaque cours")) + li(w("Final exams and certificates", "Examens finaux et certificats")) + li(w("Specialisation diplomas", "Diplômes de spécialisation")) + "</div>";
    return head + free + full + '<div class="payfoot"><p class="payfine">' + w("Already on the full plan? Sign in with the same account and everything opens here.", "Vous avez déjà la formule complète ? Connectez-vous avec le même compte et tout s’ouvre ici.") + '</p><button class="btn gold paycta" data-payclose="1">' + w("Keep learning for free", "Continuer gratuitement") + "</button></div>";
  }
  function subView() {
    var a = access(), s = a.sub, rows = "", btns = "", note = "";
    if (a.mode === "sub" && s && s.comp) {
      rows = row(w("Plan", "Formule"), w("Complimentary access", "Accès offert"));
    } else if (a.mode === "sub" && s) {
      var plan = s.plan === "month" ? w("Monthly plan", "Formule mensuelle") : w("Annual plan", "Formule annuelle");
      rows = '<div class="payrow" style="padding-bottom:10px"><b style="font-size:17px">' + plan + "</b>" + (s.plan === "founding" ? '<span class="paybadge sm">' + w("FOUNDING MEMBER", "MEMBRE FONDATEUR") + "</span>" : "") + "</div>"
        + (s.price_cad ? row(w("Price", "Prix"), cad(s.price_cad) + " / " + (s.plan === "month" ? w("month", "mois") : w("year", "an")) + (s.plan === "founding" ? w(", locked", ", bloqué") : "")) : "")
        + (s.current_period_end ? row(s.cancel_at_period_end ? w("Access until", "Accès jusqu’au") : w("Next payment", "Prochain paiement"), day(s.current_period_end)) : "")
        + row(w("Paid with", "Payé avec"), s.source === "play" ? "Google Play" : w("Card (Stripe)", "Carte (Stripe)"));
      if (s.source === "play") btns = '<a class="btn line" href="' + esc(CFG.playSubs) + '" target="_blank" rel="noopener">' + w("Manage in Google Play", "Gérer dans Google Play") + "</a>";
      else if (!s.cancel_at_period_end) btns = (CFG.portal ? '<a class="btn line" href="' + esc(CFG.portal) + '" target="_blank" rel="noopener">' + w("Change plan or card", "Changer de formule ou de carte") + "</a>" : "") + '<button class="btn line paycancel" data-paycancel="ask">' + w("Cancel subscription", "Résilier l’abonnement") + "</button>";
      note = s.cancel_at_period_end ? w("Your subscription is cancelled. You keep full access until " + day(s.current_period_end) + ".", "Votre abonnement est résilié. Vous gardez l’accès complet jusqu’au " + day(s.current_period_end) + ".")
        : w("Cancelling stops the next payment. You keep full access until the end of the period you paid for.", "La résiliation arrête le prochain paiement. Vous gardez l’accès complet jusqu’à la fin de la période payée.");
    } else if (a.mode === "trial") {
      rows = row(w("Plan", "Formule"), w("Free trial, full access", "Essai gratuit, accès complet")) + row(w("Trial ends", "Fin de l’essai"), day(a.trialEnd));
      btns = inAndroidApp() ? "" : '<button class="btn gold" data-payshow="plans">' + w("See plans", "Voir les formules") + "</button>";
      note = w("Nothing is charged during the trial. When it ends, module 1 of every course stays free.", "Rien n’est facturé pendant l’essai. Ensuite, le module 1 de chaque cours reste gratuit.");
    } else {
      rows = row(w("Plan", "Formule"), w("Free plan", "Formule gratuite")) + row(w("Included", "Inclus"), w("Module 1 of every course", "Module 1 de chaque cours"));
      btns = inAndroidApp() ? "" : '<button class="btn gold" data-payshow="plans">' + w("See plans", "Voir les formules") + "</button>";
    }
    return "<h1>" + w("Subscription", "Abonnement") + '</h1><div class="card paybox">' + rows + '</div><div class="paybtns">' + btns + "</div>" + (note ? '<p class="payfine" style="text-align:left">' + note + "</p>" : "") + previewTool();
  }
  function row(k, v) { return '<div class="paykv"><span>' + k + "</span><span>" + v + "</span></div>"; }
  function previewTool() {
    if (!TEST) return "";
    var p = preview(), opt = [["", w("Real account", "Compte réel")], ["trial", w("In trial", "En essai")], ["free", w("Free plan", "Gratuit")], ["ended", w("Trial just ended", "Essai terminé")], ["sub", w("Subscriber", "Abonné")]];
    return '<div class="card paytest"><div class="num">' + w("TEST AREA · see the app as", "ZONE DE TEST · voir l’app comme") + '</div><div class="fchips">' + opt.map(function (o) { return '<button class="fchip' + (p === o[0] ? " on" : "") + '" data-paypv="' + o[0] + '">' + o[1] + "</button>"; }).join("") + "</div></div>";
  }
  function cancelSheet(state) {
    var s = access().sub || {}, until = s.current_period_end ? day(s.current_period_end) : "";
    if (state === "done") return '<div class="paysheet" role="dialog" aria-label="' + w("Subscription cancelled", "Abonnement résilié") + '"><h2>' + w("Your subscription is cancelled", "Votre abonnement est résilié") + "</h2><p>" + w("Full access continues until " + until + ". After that, the free plan stays open to you.", "L’accès complet continue jusqu’au " + until + ". Ensuite, la formule gratuite reste ouverte.") + '</p><button class="btn gold" data-payclose="1">' + w("Back to my garden", "Retour au jardin") + "</button></div>";
    var err = state === "err" ? '<p class="paymsg">' + w("That didn’t go through. Nothing was changed. Please try again, or write to contact@ankaapartners.com.", "Cela n’a pas abouti. Rien n’a changé. Réessayez, ou écrivez à contact@ankaapartners.com.") + "</p>" : "";
    return '<div class="paysheet" role="dialog" aria-label="' + w("Cancel your subscription?", "Résilier votre abonnement ?") + '"><h2>' + w("Cancel your subscription?", "Résilier votre abonnement ?") + "</h2><p>" + w("You keep full access until <b>" + until + "</b>. You won’t be charged again.", "Vous gardez l’accès complet jusqu’au <b>" + until + "</b>. Vous ne serez plus prélevé.") + "</p>"
      + (s.plan === "founding" ? '<p class="payfine" style="text-align:left">' + w("Your progress and certificates stay yours. If you come back later, the founding price no longer applies.", "Votre progression et vos certificats restent à vous. Si vous revenez plus tard, le prix fondateur ne s’applique plus.") + "</p>" : "")
      + err + '<button class="btn payconfirm" data-paycancel="go"' + (state === "busy" ? " disabled" : "") + ">" + (state === "busy" ? w("Cancelling…", "Résiliation…") : w("Cancel subscription", "Résilier l’abonnement")) + '</button><button class="btn line" data-paycancel="keep">' + w("Keep my subscription", "Garder mon abonnement") + "</button></div>";
  }

  var OV = null, VIEW = "", SHEET = "";
  function paint() {
    if (!OV) return;
    var body = VIEW === "sub" ? subView() : inAndroidApp() ? androidView(VIEW === "ended") : plansView(VIEW === "ended");
    OV.innerHTML = '<div class="payin"><div class="paytop"><button class="payback" data-payclose="1" aria-label="' + w("Close", "Fermer") + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="paylk"><img class="pnt" src="assets/ui2/em-light.png" alt=""><img class="pdy" src="assets/ui2/em-dark.png" alt=""><span class="paywm"><img class="pnt" src="assets/ui2/wm-light.png" alt="Ankaa"><img class="pdy" src="assets/ui2/wm-dark.png" alt="Ankaa"><span class="payac"><i></i><b>ACADEMY</b><i></i></span></span></span><span style="width:44px"></span></div>' + body + "</div>" + (SHEET ? '<div class="payshade" data-paycancel="keep"></div>' + cancelSheet(SHEET) : "");
  }
  function show(v) { var pn = document.getElementById("paynote"); if (pn) pn.remove(); VIEW = v; SHEET = ""; if (!OV) { OV = document.createElement("div"); OV.className = "payov"; document.body.appendChild(OV); OV.addEventListener("click", onOv); document.body.classList.add("paying"); } paint(); OV.scrollTop = 0; }
  function close() { if (OV) { OV.remove(); OV = null; document.body.classList.remove("paying"); refresh(); setTimeout(notice, 80); } }
  function onOv(e) {
    var t = e.target.closest("[data-payclose],[data-paypick],[data-paybuy],[data-payshow],[data-paycancel],[data-paypv]"); if (!t) return;
    var d = t.dataset;
    if (d.payclose) return close();
    if (d.payshow) { e.stopPropagation(); return show(d.payshow); }
    if (d.paypick) { pick = d.paypick; return paint(); }
    if (d.paypv != null) { try { localStorage.setItem(PREVIEW_KEY, d.paypv); localStorage.removeItem(ENDED_KEY); } catch (x) {} if (d.paypv === "ended") return show("ended"); return paint(); }
    if (d.paybuy) return buy(d.paybuy);
    if (d.paycancel === "ask") { SHEET = "ask"; return paint(); }
    if (d.paycancel === "keep") { SHEET = ""; return paint(); }
    if (d.paycancel === "go") return doCancel();
  }
  function buy(plan) {
    if (inAndroidApp()) return; // never sell inside the Android app
    var z = zone(), L2 = ((TEST ? CFG.links : CFG.linksLive) || {})[z] || {}, url = plan === "year" ? (founding() ? L2.founding : L2.year) : L2.month, u = user();
    if (!url) { var m = OV.querySelector(".payfine"); if (m) m.innerHTML = "<b>" + w("Payments open soon. Nothing is charged yet.", "Les paiements ouvrent bientôt. Rien n’est encore facturé.") + "</b>"; return; }
    if (!u) { var m2 = OV.querySelector(".payfine"); if (m2) m2.innerHTML = "<b>" + w("Sign in first, so the subscription is linked to your account.", "Connectez-vous d’abord, pour lier l’abonnement à votre compte.") + "</b>"; return; }
    location.href = url + (url.indexOf("?") < 0 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(u.id) + "&prefilled_email=" + encodeURIComponent(u.email || "");
  }
  function doCancel() {
    if (preview() === "sub") { SHEET = "done"; return paint(); }
    var c = window.ACAD_AUTH && ACAD_AUTH.client, sb = window.ACAD_SUPABASE || {};
    if (!c) { SHEET = "err"; return paint(); }
    SHEET = "busy"; paint();
    c.auth.getSession().then(function (r) {
      var tok = r && r.data && r.data.session && r.data.session.access_token;
      return fetch(sb.url + "/functions/v1/" + (CFG.cancelFn || "stripe-cancel"), { method: "POST", headers: { Authorization: "Bearer " + tok, apikey: sb.anonKey, "Content-Type": "application/json" }, body: "{}" });
    }).then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(function (j) { if (SUB) { SUB.cancel_at_period_end = true; if (j && j.current_period_end) SUB.current_period_end = j.current_period_end; } SHEET = "done"; paint(); })
      .catch(function () { SHEET = "err"; paint(); });
  }
  function maybeEnded() {
    var a = access(); if (a.mode !== "free") return;
    try { if (localStorage.getItem(ENDED_KEY)) return; localStorage.setItem(ENDED_KEY, "1"); } catch (e) { return; }
    show("ended");
  }

  /* ---------- hooks into the app ---------- */
  // The old "price to be decided" individual plan card becomes the subscription card; the team card stays.
  if (typeof plan === "function") {
    var oldPlan = plan;
    plan = function (h) {
      if (h !== "p_ind") return oldPlan.apply(this, arguments);
      var p = prices(), a = access();
      return '<div class="card plan"><span class="tag">' + (a.mode === "sub" ? w("Subscribed", "Abonné") : a.mode === "trial" ? w("Free trial until ", "Essai gratuit jusqu’au ") + day(a.trialEnd) : w("Free plan", "Formule gratuite")) + "</span><h3>" + w("Ankaa Academy subscription", "Abonnement Ankaa Academy") + "</h3>" + (inAndroidApp() ? "" : '<div class="muted" style="font-size:14px">' + cad(p.month) + " / " + w("month", "mois") + " · " + cad(yearPrice()) + " / " + w("year", "an") + (founding() ? w(" (founding price)", " (prix fondateur)") : "") + "</div>") + "<ul><li>" + w("Every course, exam and certificate", "Tous les cours, examens et certificats") + "</li><li>" + w("Module 1 of every course stays free", "Le module 1 de chaque cours reste gratuit") + '</li></ul><button class="btn gold" data-payshow="sub">' + w("My subscription", "Mon abonnement") + "</button></div>";
    };
  }
  // A short note on a course page when the learner is on the free plan.
  function notice() {
    var old = document.getElementById("paynote");
    if (window.ACAD_LEAVES) { if (old) old.remove(); return; } // the leaf card on the course page replaces this note
    try {
      var ok = route() === "course" && !(S && S.sub) && !document.querySelector(".payov"), a = access(), c = cur();
      if (!ok || a.full || !c || !c.modules || c.modules.length < 2) { if (old) old.remove(); return; }
      if (old && old.dataset.c === c.id + L()) return;
      if (old) old.remove();
      var n = document.createElement("div"); n.id = "paynote"; n.className = "card paynotice"; n.dataset.c = c.id + L();
      n.innerHTML = inAndroidApp()
        ? "<div><b>" + w("Module 1 is free.", "Le module 1 est gratuit.") + "</b> " + w("Modules 2 to " + c.modules.length + ", the exam and the certificate are part of the full plan.", "Les modules 2 à " + c.modules.length + ", l’examen et le certificat font partie de la formule complète.") + "</div>"
        : "<div><b>" + w("Module 1 is free.", "Le module 1 est gratuit.") + "</b> " + w("Subscribe to open modules 2 to " + c.modules.length + ", the exam and the certificate.", "Abonnez-vous pour ouvrir les modules 2 à " + c.modules.length + ", l’examen et le certificat.") + '</div><button class="btn gold" data-payshow="plans">' + w("See plans", "Voir les formules") + "</button>";
      document.body.appendChild(n);
    } catch (e) { if (old) old.remove(); }
  }
  window.addEventListener("hashchange", function () { setTimeout(notice, 80); });
  var nT = null;
  new MutationObserver(function () { clearTimeout(nT); nT = setTimeout(notice, 60); }).observe(document.getElementById("app") || document.body, { childList: true });

  var css = document.createElement("style");
  css.textContent = ".payov{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:#FBF6EE;color:#162546;-webkit-overflow-scrolling:touch}"
    + "[data-theme=night] .payov{background:radial-gradient(120% 60% at 50% 0%,#22356a 0%,#162546 45%,#0B1430 100%) fixed;color:#F4EFE4}"
    + ".payov .muted,.payp,.paynote,.payprice,.payfine,.paykv span:first-child{color:#5E6883}[data-theme=night] .payov .payp,[data-theme=night] .paynote,[data-theme=night] .payprice,[data-theme=night] .payfine,[data-theme=night] .paykv span:first-child{color:#B9C1D3}"
    + "body.paying{overflow:hidden}"
    + ".payin{max-width:480px;margin:0 auto;min-height:100%;box-sizing:border-box;padding:12px 20px 28px;display:flex;flex-direction:column;gap:14px}"
    + "@media(min-width:900px){.payin{max-width:560px;padding-top:28px}}"
    + ".paytop{display:flex;align-items:center;justify-content:space-between;margin:0 -10px}.paylk{display:flex;align-items:center;gap:8px}.paylk>img{height:38px}.paywm{display:flex;flex-direction:column;gap:4px}.paywm img{height:18px;align-self:flex-start}.payac{display:flex;align-items:center;gap:5px}.payac i{flex:1;height:1.2px;background:#E2AE3C}.payac b{font:700 10px 'Cormorant Garamond',Georgia,serif;letter-spacing:.22em;margin-right:-.22em;color:#B7791F}[data-theme=night] .payac b{color:#F2BE45}.pnt{display:none}[data-theme=night] .pnt{display:block}[data-theme=night] .pdy{display:none}"
    + ".payback{all:unset;cursor:pointer;width:44px;height:44px;display:flex;align-items:center;justify-content:center;}"
    + ".payin h1{margin:2px 0 0;font:700 34px/1.08 'Cormorant Garamond',Georgia,serif}"
    + ".payp{margin:-6px 0 0;font-size:15px;line-height:1.45;color:var(--muted,#C9CFDD)}"
    + ".paybadge{align-self:flex-start;font-size:11px;font-weight:800;letter-spacing:.14em;color:#0B1430;background:#F2BE45;border-radius:20px;padding:5px 11px}.paybadge.sm{font-size:10px;padding:4px 9px}"
    + ".paycards{display:flex;flex-direction:column;gap:10px}"
    + ".paycard{all:unset;cursor:pointer;box-sizing:border-box;display:flex;gap:12px;align-items:flex-start;padding:15px 16px;border-radius:18px;background:#FFFFFF;box-shadow:inset 0 0 0 1px rgba(183,121,31,.35)}[data-theme=night] .paycard{background:rgba(255,255,255,.05)}"
    + ".paycard.on{box-shadow:inset 0 0 0 1.5px #E2AE3C,0 10px 26px rgba(0,0,0,.18);background:linear-gradient(160deg,rgba(243,213,138,.16),rgba(243,213,138,.05))}"
    + ".paycard:focus-visible{outline:2px solid #F2BE45;outline-offset:2px}"
    + ".payrad{width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor;opacity:.6;flex-shrink:0;margin-top:2px;position:relative}.paycard.on .payrad{opacity:1;box-shadow:inset 0 0 0 1.5px #E2AE3C}.paycard.on .payrad:after{content:'';position:absolute;inset:5px;border-radius:50%;background:#E2AE3C}"
    + ".paycb{display:flex;flex-direction:column;gap:4px;flex:1}.payrow{display:flex;justify-content:space-between;align-items:center;gap:10px}.payrow b{font-size:16px}"
    + ".paysave{font-size:11px;font-weight:800;letter-spacing:.08em;color:#B7791F}"
    + ".payprice{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:13px;color:var(--muted,#C9CFDD)}.payprice s{opacity:.75}"
    + ".payamt{font:700 30px/1 'Cormorant Garamond',Georgia,serif;color:#B7791F}.payamt.sm{font-size:24px;color:inherit}"
    + "[data-theme=night] .payamt:not(.sm),[data-theme=night] .paysave,[data-theme=night] .paylink,[data-theme=night] .paybox .num,[data-theme=night] .paytest .num{color:#F3D58A}"
    + ".paynote{font-size:12.5px;line-height:1.4;color:var(--muted,#C9CFDD)}"
    + ".paygrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px}.payli{display:flex;gap:7px;align-items:flex-start;font-size:13.5px;line-height:1.35}.payli svg{flex-shrink:0;margin-top:1px;color:#E2AE3C}"
    + ".payov .card{background:#FFFFFF}[data-theme=night] .payov .card{background:rgba(255,255,255,.05)}.paybox{display:flex;flex-direction:column;gap:8px;padding:16px}.paybox .num{color:#B7791F;font-weight:800;letter-spacing:.14em;font-size:12px}"
    + ".paykv{display:flex;justify-content:space-between;gap:12px;font-size:14px;padding:10px 0;border-top:1px solid rgba(183,121,31,.2)}.paykv span:first-child{color:var(--muted,#AEB6C8)}.paykv span:last-child{text-align:right}"
    + ".payfoot{margin-top:auto;display:flex;flex-direction:column;gap:10px}.paycta{width:100%;min-height:54px;font-size:16px}"
    + ".payfine{margin:0;font-size:12px;line-height:1.5;color:var(--muted,#AEB6C8);text-align:center}"
    + ".paylink{all:unset;cursor:pointer;align-self:center;font-size:13px;font-weight:700;color:#B7791F;padding:10px 0;text-decoration:underline}"
    + ".paymsg{font-size:14px;line-height:1.45;padding:12px 14px;border-radius:14px;background:rgba(242,190,69,.14)}"
    + ".paybtns{display:flex;flex-direction:column;gap:10px}.paybtns .btn{width:100%;text-align:center;box-sizing:border-box}"
    + ".paytest{margin-top:8px;border:1.5px dashed #B7791F;display:flex;flex-direction:column;gap:8px;padding:14px}.paytest .num{color:#9A6414;font-weight:700}"
    + ".payshade{position:fixed;inset:0;background:rgba(5,10,25,.6);z-index:2147483001}"
    + ".paysheet{position:fixed;left:0;right:0;bottom:0;z-index:2147483002;max-width:560px;margin:0 auto;border-radius:24px 24px 0 0;background:#FFFFFF;color:#162546;box-shadow:0 -1px 0 rgba(243,213,138,.4),0 -20px 40px rgba(0,0,0,.35);padding:22px 22px 26px;display:flex;flex-direction:column;gap:12px}"
    + "[data-theme=night] .paysheet{background:#13213F;color:#F4EFE4}"
    + ".paysheet h2{margin:0;font:700 27px/1.1 'Cormorant Garamond',Georgia,serif}.paysheet p{margin:0;font-size:15px;line-height:1.5}.paysheet .btn{width:100%}"
    + ".payconfirm{background:#162546;color:#FBF6EE}[data-theme=night] .payconfirm{background:#F4EFE4;color:#0B1430}"
    + ".paynotice{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:0 0 14px;padding:14px 16px;font-size:14px;line-height:1.45}.paynotice .btn{width:auto}"
    + "#paynote{position:fixed;left:16px;right:16px;bottom:92px;z-index:25;max-width:560px;margin:0 auto;padding:10px 12px 10px 16px;font-size:13px;flex-wrap:nowrap;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);background:rgba(255,255,255,.92);box-shadow:inset 0 0 0 1px rgba(183,121,31,.4),0 8px 24px rgba(0,0,0,.18)}"
    + "[data-theme=night] #paynote{background:rgba(19,33,63,.92)}"
    + "#paynote .btn{flex-shrink:0;min-height:40px;padding:0 14px;font-size:13px}"
    + "@media(min-width:900px){#paynote{bottom:24px}}";
  document.head.appendChild(css);

  window.ACAD_PAY = { enabled: enabled, access: access, show: show, zone: zone, reload: load };
})();
