/* Ankaa Academy: courses unlocked with leaves (docs/LEAVES.md).
   Price = 2 x the leaves a course can give. At most 19 courses. An unlock stays for good and can be
   undone, with every leaf back, while no lesson of the course has been completed since.
   Unlocks are recorded on the server (leaf-unlocks.sql, Edge Function "leaf-unlock"). */
(function () {
  "use strict";
  var MAX = 19, GRADED = { mcq: 1, multi: 1, sort: 1, order: 1, match: 1, fill: 1, num: 1, spot: 1 };
  var UNL = {}, LOADED = false, BUSY = false, MSG = "";
  function fr() { try { return S.lang === "fr"; } catch (e) { return false; } }
  function w(en, f) { return fr() ? f : en; }
  function nf(n) { return Number(n || 0).toLocaleString(fr() ? "fr-FR" : "en-CA"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function user() { return window.ACAD_AUTH && ACAD_AUTH.user; }
  // Unlocking needs the server step (leaf-unlocks.sql + Edge Function leaf-unlock). On the live app it stays off
  // until pay-config.js says leavesUnlock: true; the test version always has it.
  function unlockOn() { var cfg = window.ACAD_PAY_CONFIG || {}; return cfg.leavesUnlock === true || /\/staging\//.test(location.pathname) || location.protocol === "file:"; }
  function pay() { return window.ACAD_PAY; }
  function android() { try { return sessionStorage.getItem("ankaaTWA") === "1"; } catch (e) { return false; } }
  function title(c) { try { return typeof tx === "function" ? tx(c.t) : (c.t.en || c.t); } catch (e) { return ""; } }
  var LEAF = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 14C2 7 6 2 14 2c0 8-5 12-12 12z" fill="#4E9A5B"/><path d="M2.5 13.5 10 6" stroke="#E8F3E4" stroke-width="1.1"/></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.6"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/><circle cx="12" cy="15.6" r="1.2" fill="currentColor" stroke="none"/></svg>';

  /* ---------- what a course is worth ---------- */
  function value(c) {
    var v = 0;
    (c.modules || []).forEach(function (m) { (m.lessons || []).forEach(function (l) { v += 10; (l.steps || []).forEach(function (s) { if (GRADED[s.k]) v += 5; }); }); });
    return v;
  }
  function price(c) { return Math.max(50, Math.round((2 * value(c)) / 50) * 50); }
  function earned(c) {
    var v = 0;
    (c.modules || []).forEach(function (m) {
      (m.lessons || []).forEach(function (l) {
        var done = S.done && S.done[l.id], rec = false;
        (l.steps || []).forEach(function (s, i) { var x = S.exl && S.exl[l.id + ":" + i]; if (x) { v += x; rec = true; } });
        if (done) { v += 10; if (!rec) (l.steps || []).forEach(function (s) { if (GRADED[s.k]) v += 5; }); }
      });
    });
    return Math.min(v, value(c));
  }
  function spent() { var t = 0; for (var k in UNL) t += UNL[k].cost || 0; return t; }
  function balance() { try { return Math.max(0, (S.pts || 0) - spent()); } catch (e) { return 0; } }
  function count() { return Object.keys(UNL).length; }
  function isUnlocked(id) { return !!UNL[id]; }
  function canUndo(c) { var u = UNL[c.id]; if (!u) return false; var last = S.last && S.last[c.id]; return !(last && last > new Date(u.created_at).getTime()); }

  /* ---------- server ---------- */
  function load() {
    var u = user(), cl = window.ACAD_AUTH && ACAD_AUTH.client;
    if (!u || !cl) return;
    cl.from("leaf_unlocks").select("course_id,cost,created_at").eq("user_id", u.id).is("undone_at", null).then(function (r) {
      if (r && !r.error) { UNL = {}; (r.data || []).forEach(function (x) { UNL[x.course_id] = x; }); }
      LOADED = true; redraw();
    }, function () { LOADED = true; });
  }
  document.addEventListener("acad-auth", load);
  if (user()) load();
  function call(action, c) {
    var cl = ACAD_AUTH.client, url = (window.SUPABASE_URL || (window.ACAD_SUPABASE && ACAD_SUPABASE.url) || "");
    return (ACAD_AUTH.push ? ACAD_AUTH.push() : Promise.resolve()).then(function () { return cl.auth.getSession(); }).then(function (s) {
      var tok = s && s.data && s.data.session && s.data.session.access_token;
      return cl.functions.invoke("leaf-unlock", { body: { action: action, course: c.id }, headers: tok ? { Authorization: "Bearer " + tok } : {} });
    }).then(function (r) {
      if (r.error) {
        return Promise.resolve(r.error.context && r.error.context.json ? r.error.context.json() : {}).then(function (b) { throw b && b.error ? b : { error: "network" }; }, function () { throw { error: "network" }; });
      }
      return r.data;
    });
  }

  /* ---------- course page ---------- */
  function rt() { try { return typeof route === "function" ? route() : ""; } catch (e) { return ""; } }
  function course() { try { return typeof cur === "function" ? cur() : null; } catch (e) { return null; } }
  function locks(on) {
    var path = document.querySelector(".u2path"); if (!path) return;
    var kids = [].slice.call(path.children).reverse(), m = 0;
    kids.forEach(function (el) {
      if (el.classList.contains("u2band")) {
        var s = el.querySelector("small"), mm = s && s.textContent.match(/(\d+)/); if (mm) m = +mm[1];
        var tag = el.querySelector(".lvtag");
        if (on && m > 1 && !tag) s.insertAdjacentHTML("beforeend", '<span class="lvtag">' + LOCK + w("FULL PLAN", "FORMULE COMPLÈTE") + "</span>");
        if (!on && tag) tag.remove();
      } else if (el.classList.contains("u2node")) {
        var b = el.querySelector(".lvlock");
        if (on && m > 1) { el.classList.add("lvl"); if (!b) el.insertAdjacentHTML("beforeend", '<span class="lvlock">' + LOCK + "</span>"); }
        else { el.classList.remove("lvl"); if (b) b.remove(); }
      }
    });
  }
  function card(c) {
    var p = price(c), bal = balance(), n = count(), last = c.modules.length;
    var plans = android() ? "" : '<button class="btn gold lvbtn" data-payshow="plans">' + w("See plans", "Voir les formules") + "</button>";
    if (!unlockOn()) return '<div class="lvk">' + LOCK + w("MODULES 2 TO " + last + " · FULL PLAN", "MODULES 2 À " + last + " · FORMULE COMPLÈTE") + "</div><p>" + w("Module 1 is free. The other modules, the exam and the certificate are part of the full plan.", "Le module 1 est gratuit. Les autres modules, l’examen et le certificat font partie de la formule complète.") + "</p>" + (plans ? '<div class="lvrow">' + plans + "</div>" : "");
    var head = '<div class="lvk">' + LOCK + w("MODULES 2 TO " + last + " · FULL PLAN", "MODULES 2 À " + last + " · FORMULE COMPLÈTE") + "</div>";
    if (!user()) return head + "<p>" + w("Sign in to open this course with your leaves.", "Connectez-vous pour ouvrir ce cours avec vos feuilles.") + '</p><div class="lvrow">' + plans + "</div>";
    if (n >= MAX) return head + "<p>" + w("You have opened " + MAX + " courses with leaves, the most allowed.", "Vous avez ouvert " + MAX + " cours avec des feuilles, le maximum.") + '</p><div class="lvrow">' + plans + "</div>";
    var pc = Math.min(100, Math.round((bal / p) * 100)), ok = bal >= p;
    return head + "<p>" + (android() ? w("Open this course for good with your leaves.", "Ouvrez ce cours pour de bon avec vos feuilles.") : w("Open this course with your leaves, or with the full plan.", "Ouvrez ce cours avec vos feuilles, ou avec la formule complète.")) + "</p>"
      + '<div class="lvbar"><i style="width:' + pc + '%"></i></div><div class="lvsm"><span>' + w("You have ", "Vous avez ") + "<b>" + nf(bal) + "</b>" + w(" leaves", " feuilles") + "</span><span>" + w("Unlock costs ", "Coût : ") + "<b>" + nf(p) + "</b></span></div>"
      + (ok ? "" : '<div class="lvhint">' + w("Learn " + nf(p - bal) + " more leaves in the free modules to open it.", "Encore " + nf(p - bal) + " feuilles à gagner dans les modules gratuits pour l’ouvrir.") + "</div>")
      + '<div class="lvrow"><button class="btn lvbtn lvleaf" data-lvopen="1"' + (ok ? "" : " disabled") + ">" + LEAF + w("Unlock", "Débloquer") + "</button>" + plans + "</div>";
  }
  function pills(c, full) {
    var e = earned(c), v = value(c), out = "";
    if (e > 0 || isUnlocked(c.id)) out += '<span class="lvpill">' + LEAF + nf(e) + w(" of ", " sur ") + nf(v) + w(" leaves", " feuilles") + "</span>";
    if (isUnlocked(c.id)) {
      out += '<span class="lvpill lvgold">' + w("Unlocked with leaves", "Débloqué avec des feuilles") + "</span>";
      if (canUndo(c)) out += '<button class="lvundo" data-lvundo="1">' + w("Undo · get " + nf(UNL[c.id].cost) + " back", "Annuler · récupérer " + nf(UNL[c.id].cost)) + "</button>";
    }
    return out;
  }
  function decorate() {
    var box = document.getElementById("lvcard"), row = document.getElementById("lvpills");
    var c = course(), a = pay() && pay().enabled && pay().enabled() ? pay().access() : null;
    if (rt() !== "course" || !c || !c.modules || !a || (S && S.sub) || document.querySelector(".payov")) { if (box) box.remove(); if (row) row.remove(); document.body.classList.remove("lvon"); return; }
    var locked = !a.full && !isUnlocked(c.id) && c.modules.length > 1;
    locks(locked);
    if (!document.querySelector(".u2course")) return;
    var key = [c.id, locked, balance(), count(), MSG, fr(), S.pts].join("|");
    if (locked) {
      if (row) row.remove();
      if (box && box.dataset.k === key) return;
      if (!box) { box = document.createElement("div"); box.id = "lvcard"; box.className = "lvcard"; document.body.appendChild(box); }
      document.body.classList.add("lvon");
      box.dataset.k = key; box.innerHTML = card(c) + (MSG ? '<div class="lvmsg">' + MSG + "</div>" : "");
    } else {
      if (box) box.remove();
      document.body.classList.remove("lvon");
      var html = pills(c, a.full);
        if (!html) { if (row) row.remove(); document.body.classList.remove("lvon"); return; }
      if (row && row.dataset.k === key) return;
      if (!row) { row = document.createElement("div"); row.id = "lvpills"; row.className = "lvpills"; document.body.appendChild(row); }
      document.body.classList.add("lvon");
      row.dataset.k = key; row.innerHTML = html;
    }
  }

  /* ---------- the ribbon under the logo ---------- */
  function ribbon() {
    var old = document.getElementById("lvrib"), hd = document.querySelector("body > header, header"), inCard = false;
    var stub = rt() === "home" && document.querySelector("#app .stub");
    if (stub && stub.parentElement) { hd = stub.parentElement; inCard = true; } // on the garden: the top row of the next-step card
    var a = pay() && pay().enabled && pay().enabled() ? pay().access() : null, r = rt();
    var hide = !a || a.mode === "sub" || !hd || document.querySelector(".payov,.lvsheet") || /course|lesson|quiz|exam|mock|cert|login/.test(r) || (S && S.sub);
    if (hide) { if (old) old.remove(); document.body.classList.remove("lvribon"); return; }
    if (rt() === "home" && !inCard) { if (old) old.remove(); document.body.classList.remove("lvribon"); return; } // garden not drawn yet
    var days = a.mode === "trial" ? Math.max(1, Math.ceil((a.trialEnd - Date.now()) / 864e5)) : 0;
    var label = a.mode === "trial" ? w("Full access · " + days + (days > 1 ? " days left" : " day left"), "Accès complet · " + days + (days > 1 ? " jours restants" : " jour restant")) : w("Free plan · module 1 of every course", "Formule gratuite · module 1 offert");
    if (inCard) label = a.mode === "trial" ? w(days + (days > 1 ? " days of full access" : " day of full access"), days + (days > 1 ? " jours d’accès complet" : " jour d’accès complet")) : w("Free plan", "Formule gratuite");
    var html = '<span class="l">' + (a.mode === "trial" ? "" : LOCK) + label + "</span>" + (android() ? "" : '<span class="g">' + w("See plans", "Voir les formules") + " ›</span>");
    document.body.classList.toggle("lvribon", !inCard);
    if (old && old.dataset.h === html && old.parentElement === hd && (!inCard || hd.firstElementChild === old)) return;
    if (old) old.remove();
    var el = document.createElement(android() ? "div" : "button"); el.id = "lvrib"; el.className = "lvrib"; el.dataset.h = html; if (!android()) { el.dataset.payshow = "plans"; el.type = "button"; } el.innerHTML = html; if (inCard) { el.classList.add("incard"); hd.insertBefore(el, hd.firstChild); } else hd.appendChild(el);
  }

  /* ---------- confirm, unlock, undo ---------- */
  function sheet(c) {
    var p = price(c), bal = balance(), m = c.modules.length, L = 0;
    c.modules.forEach(function (x) { L += (x.lessons || []).length; });
    var d = document.createElement("div"); d.className = "lvsheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.innerHTML = '<div class="lvin"><div class="lvgrab"></div><div class="lvk c">' + w("UNLOCK WITH LEAVES", "DÉBLOQUER AVEC DES FEUILLES") + "</div><h2>" + w("Open " + esc(title(c)) + " for good?", "Ouvrir " + esc(title(c)) + " pour de bon ?") + '</h2><div class="lvbal"><span>' + LEAF + nf(bal) + '</span><span class="ar">→</span><span>' + LEAF + nf(bal - p) + "</span></div><ul><li>"
      + w("All " + m + " modules and " + L + " lessons", "Les " + m + " modules et " + L + " leçons") + "</li><li>" + w("Module quizzes and the final exam", "Les quiz de module et l’examen final") + "</li><li>" + w("The certificate when you pass", "Le certificat quand vous réussissez") + "</li></ul><p>"
      + w("It stays yours for good. Changed your mind? You can undo it and get your " + nf(p) + " leaves back until you finish your first lesson of it.", "Il reste à vous pour de bon. Vous changez d’avis ? Vous pouvez annuler et récupérer vos " + nf(p) + " feuilles tant que vous n’avez pas terminé une leçon de ce cours.")
      + '</p><div class="lverr"></div><button class="btn gold lvgo" data-lvgo="1">' + w("Unlock for " + nf(p) + " leaves", "Débloquer pour " + nf(p) + " feuilles") + '</button><button class="btn lvno" data-lvno="1">' + w("Not now", "Pas maintenant") + "</button></div>";
    document.body.appendChild(d); ribbon();
    d.addEventListener("click", function (e) {
      if (e.target === d || e.target.closest("[data-lvno]")) { d.remove(); ribbon(); return; }
      var go = e.target.closest("[data-lvgo]"); if (!go || BUSY) return;
      BUSY = true; go.disabled = true; go.textContent = w("Unlocking…", "Déblocage…");
      call("unlock", c).then(function (r) {
        UNL[c.id] = { course_id: c.id, cost: r.cost || p, created_at: new Date().toISOString() };
        d.remove(); BUSY = false; MSG = ""; load(); redraw();
      }, function (er) {
        BUSY = false; go.disabled = false; go.textContent = w("Unlock for " + nf(p) + " leaves", "Débloquer pour " + nf(p) + " feuilles");
        var t = er && er.error === "limit" ? w("You have reached the " + MAX + "-course limit.", "Vous avez atteint la limite de " + MAX + " cours.")
          : er && er.error === "not enough" ? w("Your saved leaves are not enough yet. Finish a lesson and try again.", "Vos feuilles enregistrées ne suffisent pas encore. Terminez une leçon et réessayez.")
          : w("That did not work. Check your connection and try again.", "Cela n’a pas marché. Vérifiez votre connexion et réessayez.");
        d.querySelector(".lverr").textContent = t;
      });
    });
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest && e.target.closest("[data-lvopen],[data-lvundo]"); if (!o) return;
    e.preventDefault(); var c = course(); if (!c) return;
    if (o.dataset.lvopen) { if (!o.disabled) sheet(c); return; }
    if (BUSY) return; BUSY = true; o.disabled = true;
    call("undo", c).then(function () { delete UNL[c.id]; BUSY = false; load(); redraw(); }, function (er) {
      BUSY = false; o.disabled = false;
      o.textContent = er && er.error === "started" ? w("You have started it: it stays unlocked", "Cours commencé : il reste débloqué") : w("Try again", "Réessayer");
    });
  });

  function redraw() { try { decorate(); ribbon(); } catch (e) { console.warn("[leaves]", e); } }
  var t = null;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(redraw, 50); }).observe(document.body, { childList: true, subtree: false });
  var app = document.getElementById("app"); if (app) new MutationObserver(function () { clearTimeout(t); t = setTimeout(redraw, 50); }).observe(app, { childList: true });
  window.addEventListener("hashchange", function () { setTimeout(redraw, 90); });
  document.addEventListener("acad-auth", function () { setTimeout(redraw, 300); });
  setTimeout(redraw, 400);

  var css = document.createElement("style");
  css.textContent = ""
    + ".lvlock{position:absolute;top:4px;right:6px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#7A5410;background:radial-gradient(120% 120% at 30% 20%,#FFF1C9,#E8C26A 60%,#C99A3A);box-shadow:0 3px 8px rgba(120,80,10,.28),inset 0 1px 0 rgba(255,255,255,.7);z-index:3;pointer-events:none}"
    + ".u2node.lvl>svg{filter:saturate(.35) opacity(.78)}"
    + ".lvtag{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:2px 8px 2px 6px;border-radius:999px;font:800 10px var(--u2f,Manrope),sans-serif;letter-spacing:.08em;color:#7A5410;background:linear-gradient(180deg,#FFF3D2,#F1D58E);vertical-align:middle}.lvtag svg{width:11px;height:11px}"
    + ".lvcard,.lvpills{position:fixed;left:16px;right:16px;bottom:92px;z-index:25;max-width:560px;margin:0 auto}@media(min-width:900px){.lvcard,.lvpills{bottom:24px}}body.lvon .u2course{padding-bottom:300px}"
    + ".lvcard{padding:14px 16px;border-radius:20px;background:#fff;color:#0E1A3A;box-shadow:0 8px 22px rgba(14,26,58,.12);font:600 13.5px/1.45 var(--u2f,Manrope),sans-serif}"
    + "[data-theme=night] .lvcard{background:#13213F;color:#F4EFE4;box-shadow:inset 0 0 0 1px rgba(217,180,90,.35)}"
    + ".lvk{display:flex;align-items:center;gap:6px;font:800 10.5px var(--u2f,Manrope),sans-serif;letter-spacing:.14em;color:#3E7C4A}.lvk.c{justify-content:center}[data-theme=night] .lvk{color:#9ED3A3}"
    + ".lvcard p{margin:6px 0 0}.lvbar{height:8px;border-radius:8px;background:#E6EFE2;margin:10px 0 6px;overflow:hidden}.lvbar i{display:block;height:100%;background:linear-gradient(90deg,#8CC690,#4E9A5B);border-radius:8px}[data-theme=night] .lvbar{background:rgba(255,255,255,.12)}"
    + ".lvsm{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;color:#5E6883}[data-theme=night] .lvsm{color:#B9C1D3}.lvsm b{color:inherit}"
    + ".lvhint{margin-top:6px;font-size:12.5px;color:#5E6883}[data-theme=night] .lvhint{color:#B9C1D3}"
    + ".lvrow{display:flex;gap:8px;margin-top:10px}.lvbtn{flex:1;min-height:44px;border-radius:12px;font:800 13.5px var(--u2f,Manrope),sans-serif;display:flex;align-items:center;justify-content:center;gap:6px}"
    + ".lvleaf{background:linear-gradient(180deg,#EAF5E6,#D4EBCF);color:#24502E;border:1px solid rgba(78,154,91,.45)}.lvleaf[disabled]{opacity:.55}"
    + ".lvmsg{margin-top:8px;font-size:12.5px;color:#A33}"
    + ".lvpills{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}"
    + ".lvpill{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 11px;border-radius:999px;background:#EAF5E6;color:#24502E;font:800 12px var(--u2f,Manrope),sans-serif;border:1px solid rgba(78,154,91,.35);box-shadow:0 2px 8px rgba(14,26,58,.08)}"
    + ".lvpill.lvgold{background:#FFF3D2;color:#7A5410;border-color:rgba(217,180,90,.6)}"
    + ".lvundo{min-height:30px;padding:0 11px;border-radius:999px;background:#fff;color:#5E6883;font:700 12px var(--u2f,Manrope),sans-serif;border:1px solid #D8CDB6}[data-theme=night] .lvundo{background:#13213F;color:#D7CFBC}"
    + "body.lvribon #app>:first-child{margin-top:40px}.lvrib.incard{position:absolute;left:auto;right:14px;top:-34px;width:auto;max-width:calc(100% - 28px);margin:0;box-shadow:0 6px 16px rgba(14,26,58,.16)}"
    + ".lvrib{position:relative;z-index:6;cursor:pointer;text-align:left;font-family:inherit;margin:6px auto 0;width:calc(100% - 32px);max-width:560px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;padding:4px 5px 4px 13px;border-radius:999px;font:700 12.5px var(--u2f,Manrope),sans-serif;color:#5E4A1E;background:rgba(255,250,238,.94);border:1px solid rgba(217,180,90,.75);box-shadow:0 3px 10px rgba(14,26,58,.08);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}"
    + "[data-theme=night] .lvrib{background:rgba(19,33,63,.9);color:#F3E7C8}"
    + ".lvrib .l{display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lvrib .l svg{flex:none;color:#B8872A}"
    + ".lvrib .g{flex:none;display:flex;align-items:center;min-height:32px;padding:0 12px;border-radius:999px;border:0;background-color:#E3BE66;background-image:linear-gradient(180deg,#F6DC93,#D9B45A);font:800 12px var(--u2f,Manrope),sans-serif;color:#0E1A3A}"
    + ".lvsheet{position:fixed;inset:0;z-index:2147482000;background:rgba(6,12,28,.55);display:flex;align-items:flex-end;justify-content:center}"
    + ".lvin{width:100%;max-width:480px;box-sizing:border-box;background:#FBF6EE;color:#0E1A3A;border-radius:26px 26px 0 0;padding:18px 22px 24px;font-family:var(--u2f,Manrope),sans-serif}[data-theme=night] .lvin{background:#13213F;color:#F4EFE4}"
    + "@media(min-width:900px){.lvsheet{align-items:center}.lvin{border-radius:26px}}"
    + ".lvgrab{width:44px;height:4px;border-radius:4px;background:#D8CDB6;margin:0 auto 14px}"
    + ".lvin h2{font:600 26px/1.12 'Cormorant Garamond',Georgia,serif;margin:6px 0;text-align:center}"
    + ".lvbal{display:flex;align-items:center;justify-content:center;gap:12px;margin:10px 0 12px;font:800 20px var(--u2f,Manrope),sans-serif}.lvbal span{display:flex;align-items:center;gap:5px}.lvbal .ar{color:#9AA3B8}"
    + ".lvin ul{list-style:none;padding:12px 14px;margin:0 0 12px;border:1px solid rgba(217,180,90,.55);border-radius:16px;font:600 13.5px/1.55 var(--u2f,Manrope),sans-serif}.lvin li:before{content:'✓  ';color:#B8872A;font-weight:800}"
    + ".lvin p{font:600 12.5px/1.45 var(--u2f,Manrope),sans-serif;color:#5E6883;text-align:center;margin:0 0 10px}[data-theme=night] .lvin p{color:#B9C1D3}"
    + ".lverr{min-height:0;text-align:center;font-size:12.5px;color:#B33;margin-bottom:4px}"
    + ".lvin .btn{width:100%;min-height:50px;margin-top:8px;font-size:15px}.lvno{background:transparent;color:#5E6883;border:1px solid #D8CDB6}[data-theme=night] .lvno{color:#D7CFBC}";
  document.head.appendChild(css);

  window.ACAD_LEAVES = { isUnlocked: isUnlocked, price: price, value: value, earned: earned, balance: balance, count: count, reload: load, max: MAX };
})();
