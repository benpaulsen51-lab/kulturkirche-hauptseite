/* Feste Texte aus inhalt/texte.json einsetzen (bearbeitbar in Pages CMS → "Texte der Webseite").
   Leere Felder lassen den gelben Platzhalter stehen. */
(function () {
  fetch("inhalt/texte.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (d) {
    document.querySelectorAll("[data-feld]").forEach(function (el) {
      var v = d[el.dataset.feld];
      if (v != null && String(v).trim() !== "") { el.textContent = v; el.classList.remove("platzhalter"); }
      else if (el.dataset.feld === "spenden_hinweis" && d.hinweise_anzeigen === false) { el.remove(); }
    });
    document.querySelectorAll("[data-md]").forEach(function (el) {
      var v = d[el.dataset.md];
      if (v && String(v).trim() && window.Termine) el.innerHTML = Termine.markdown(v);
    });
    document.querySelectorAll('[data-md="kirche_text"], [data-md="verein_text"]').forEach(function (b) { var p = b.querySelector("p"); if (p) p.classList.add("einleitung"); });
    if (d.hinweise_anzeigen === false) document.querySelectorAll("[data-hinweis]").forEach(function (el) { el.remove(); });
    if (d.email && d.email.indexOf("@") > 0) {
      var t = d.email.split("@");
      document.querySelectorAll("a.email").forEach(function (a) { a.dataset.u = t[0]; a.dataset.d = t[1]; a.href = "mailto:" + d.email; a.textContent = d.email; });
    }
  }).catch(function () {});
})();
