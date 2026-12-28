/* Feste Texte und Bilder aus inhalt/texte.json einsetzen.
   - Felder ([data-feld]) und Textblöcke ([data-md]) sind in Pages CMS bearbeitbar.
   - "frei": frei bearbeitete Texte je Element ([data-k]), aus dem Bearbeiten-Modus der Vorschau.
   - "galerie": Reihenfolge der Fotos in „Die Kirche im Bild“.
   - "bilder": welches Foto oben (hero) und bei der Geschichte (kirche) steht.
   Leere Felder lassen den gelben Platzhalter stehen. */
(function () {
  var FOTOS = ["kirche-strasse", "kirche-turm", "kirche-turm-vorn", "kirche-baeume", "kirche-innen-empore", "kirche-innen-schiff", "kirche-kanzelaltar", "kirche-innen-stuehle", "kirche-winter", "kirche-innen-advent", "kirche-gottesdienst", "kirche-nacht", "kirche-blauer-himmel", "kirche-turm-abend", "kirche-fachwerk", "kirche-predigt", "kirche-altar-weihnacht"];

  // Nur einfache Auszeichnung zulassen: fett, kursiv, Zeilenumbruch, Links.
  function sauber(html) {
    var box = document.createElement("div");
    box.innerHTML = String(html == null ? "" : html);
    (function geh(knoten) {
      Array.prototype.slice.call(knoten.childNodes).forEach(function (n) {
        if (n.nodeType === 3) return;
        if (n.nodeType !== 1) { n.remove(); return; }
        var tag = n.tagName.toLowerCase();
        geh(n);
        if (tag === "b") tag = "strong";
        if (tag === "i") tag = "em";
        if (["strong", "em", "br", "a"].indexOf(tag) === -1) {
          if (tag === "div" || tag === "p") n.insertAdjacentHTML("beforebegin", "<br>");
          while (n.firstChild) n.parentNode.insertBefore(n.firstChild, n);
          n.remove(); return;
        }
        var neu = document.createElement(tag);
        if (tag === "a") {
          var h = n.getAttribute("href") || "";
          if (/^(https:|mailto:|tel:|#|[\w.-]+\.html)/i.test(h)) neu.setAttribute("href", h);
          if (/^https:/i.test(h)) { neu.setAttribute("target", "_blank"); neu.setAttribute("rel", "noopener"); }
        }
        while (n.firstChild) neu.appendChild(n.firstChild);
        n.replaceWith(neu);
      });
    })(box);
    return box.innerHTML.replace(/^(<br>)+|(<br>)+$/g, "");
  }

  function fotoSetzen(img, name) {
    if (FOTOS.indexOf(name) === -1) return;
    img.src = "assets/fotos/" + name + ".jpg";
    if (img.hasAttribute("srcset")) img.srcset = "assets/fotos/" + name + "-klein.jpg 800w, assets/fotos/" + name + ".jpg 1600w";
  }

  function galerieOrdnen(reihenfolge) {
    var g = document.querySelector(".galerie");
    if (!g || !Array.isArray(reihenfolge)) return;
    reihenfolge.forEach(function (name) {
      var b = g.querySelector('button[data-gross="assets/fotos/' + name + '.jpg"]');
      if (b) g.appendChild(b);
    });
  }

  function anwenden(d) {
    d = d || {};
    var verbergen = d.hinweise_anzeigen === false && !document.querySelector('script[src$="editor.js"]');
    document.querySelectorAll("[data-feld]").forEach(function (el) {
      var v = d[el.dataset.feld];
      if (v != null && String(v).trim() !== "") { el.textContent = v; el.classList.remove("platzhalter"); }
      else if (verbergen) { (el.closest("[data-zeile]") || el).remove(); }
    });
    document.querySelectorAll("[data-md]").forEach(function (el) {
      var v = d[el.dataset.md];
      if (v && String(v).trim() && window.Termine) {
        el.innerHTML = Termine.markdown(v);
        if (el.dataset.md === "kirche_text" || el.dataset.md === "verein_text") { var p = el.querySelector("p"); if (p) p.classList.add("einleitung"); }
      }
    });
    var frei = d.frei || {};
    document.querySelectorAll("[data-k]").forEach(function (el) {
      if (Object.prototype.hasOwnProperty.call(frei, el.dataset.k) && el !== document.activeElement) el.innerHTML = sauber(frei[el.dataset.k]);
    });
    var bilder = d.bilder || {};
    document.querySelectorAll("img[data-bild]").forEach(function (img) { if (bilder[img.dataset.bild]) fotoSetzen(img, bilder[img.dataset.bild]); });
    galerieOrdnen(d.galerie);
    if (verbergen) document.querySelectorAll("[data-hinweis]").forEach(function (el) { el.remove(); });
    if (d.email && d.email.indexOf("@") > 0) {
      var t = d.email.split("@");
      document.querySelectorAll("a.email").forEach(function (a) { a.dataset.u = t[0]; a.dataset.d = t[1]; a.href = "mailto:" + d.email; a.textContent = d.email; });
    }
  }

  window.KKInhalt = { sauber: sauber, anwenden: anwenden, FOTOS: FOTOS, geladen: null };
  window.KKInhalt.geladen = fetch("inhalt/texte.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .catch(function () { return {}; })
    .then(function (d) { anwenden(d); return d; });
})();
