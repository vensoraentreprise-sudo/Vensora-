/* VENSORA — script unique. Aucun innerHTML : tout le texte passe par textContent. */
(function () {
  var C = window.VENSORA || {};
  function $(s) { return document.querySelector(s); }
  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function norm(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function httpsUrl(u) { try { var x = new URL(u); return x.protocol === "https:" ? x.href : null; } catch (e) { return null; } }
  /* Lien d'achat valide = https + domaine Chariow autorisé (config.js). Sinon : null. */
  function chariowUrl(u) {
    var x = httpsUrl(u); if (!x) return null;
    var h = new URL(x).hostname.toLowerCase();
    var ok = (C.chariowHosts || ["mychariow.market", "chariow.com"]).some(function (s) { return h === s || h.slice(-(s.length + 1)) === "." + s; });
    return ok ? x : null;
  }
  function price(p) {
    if (typeof p.price !== "number") return "";
    return p.price.toLocaleString("fr-FR") + " " + (p.currency || "");
  }

  /* --- Contact (WhatsApp et e-mail) --- */
  function setupContact() {
    var digits = String(C.whatsapp || "").replace(/\D/g, "");
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      if (digits.length >= 8) {
        a.href = "https://wa.me/" + digits + "?text=" + encodeURIComponent(C.waMessage || "");
        a.target = "_blank"; a.rel = "noopener";
      } else {
        a.removeAttribute("href"); a.setAttribute("aria-disabled", "true");
        a.textContent = "WhatsApp : bientôt disponible";
      }
    });
    document.querySelectorAll("[data-mail]").forEach(function (a) {
      a.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Question VENSORA");
    });
  }

  /* --- Catalogue --- */
  function load() {
    return fetch("/products.json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (d) {
      var list = (d.products || []).filter(function (p) {
        return p && p.slug && p.name && ((p.status === "publie" && chariowUrl(p.chariow_url)) || p.status === "indisponible");
      });
      return { divisions: d.divisions || [], products: list };
    });
  }
  function divName(data, slug) {
    var d = data.divisions.filter(function (x) { return x.slug === slug; })[0];
    return d ? d.name : "";
  }
  function card(data, p) {
    var a = el("a", "card"); a.href = "/boutique/" + encodeURIComponent(p.slug);
    var c = el("div", "cover");
    var src = p.cover && (p.cover.charAt(0) === "/" ? p.cover : httpsUrl(p.cover));
    if (src) { var i = el("img"); i.src = src; i.alt = "Couverture : " + p.name; i.loading = "lazy"; c.appendChild(i); }
    else c.textContent = p.name.charAt(0).toUpperCase();
    a.appendChild(c);
    if (p.demo) a.appendChild(el("span", "badge soon", "Démonstration"));
    if (p.status === "indisponible") a.appendChild(el("span", "badge soon", "Indisponible"));
    a.appendChild(el("h3", "", p.name));
    a.appendChild(el("p", "", p.description || ""));
    var pr = price(p); if (pr) a.appendChild(el("div", "price", pr));
    return a;
  }
  function show(box, nodes, emptyTitle, emptyText) {
    box.replaceChildren();
    if (!nodes.length) {
      var e = el("div", "empty"); e.appendChild(el("h3", "", emptyTitle)); e.appendChild(el("p", "", emptyText)); box.appendChild(e); return;
    }
    nodes.forEach(function (n) { box.appendChild(n); });
  }

  function shop(data) {
    var box = $("#list"), q = $("#q"), fd = $("#fdiv"), fc = $("#fcat"), n = $("#count");
    data.divisions.forEach(function (d) { var o = el("option", "", d.name); o.value = d.slug; fd.appendChild(o); });
    var cats = {}; data.products.forEach(function (p) { if (p.category) cats[p.category] = 1; });
    Object.keys(cats).sort().forEach(function (c) { var o = el("option", "", c); o.value = c; fc.appendChild(o); });
    function render() {
      var t = norm(q.value.trim());
      var res = data.products.filter(function (p) {
        if (fd.value && p.division !== fd.value) return false;
        if (fc.value && p.category !== fc.value) return false;
        if (!t) return true;
        return norm([p.name, p.description, p.category, (p.keywords || []).join(" ")].join(" ")).indexOf(t) > -1;
      });
      n.textContent = data.products.length ? res.length + " produit(s)" : "";
      if (!data.products.length) show(box, [], "Notre catalogue arrive bientôt.", "Les premières ressources seront publiées ici.");
      else show(box, res.map(function (p) { return card(data, p); }), "Aucun produit trouvé.", "Essayez un autre mot ou retirez un filtre.");
    }
    [q, fd, fc].forEach(function (x) { x.addEventListener("input", render); });
    render();
  }

  function featured(data) {
    var box = $("#featured"); if (!data.products.length) return;
    show(box, data.products.slice(0, 3).map(function (p) { return card(data, p); }), "", "");
  }

  function product(data) {
    var box = $("#product");
    var m = location.pathname.match(/\/boutique\/([^\/]+)/);
    var slug = m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get("slug");
    var p = data.products.filter(function (x) { return x.slug === slug; })[0];
    box.replaceChildren();
    if (!p) {
      var meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex"; document.head.appendChild(meta);
      document.title = "Produit introuvable — VENSORA";
      var e = el("div", "empty"); e.appendChild(el("h3", "", "Produit introuvable"));
      e.appendChild(el("p", "", "Ce produit n'existe pas ou n'est plus disponible."));
      var b = el("a", "btn", "Voir la boutique"); b.href = "/boutique/"; e.appendChild(b); box.appendChild(e); return;
    }
    document.title = p.name + " — VENSORA";
    var u = location.origin + "/boutique/" + encodeURIComponent(p.slug);
    var cn = $('link[rel="canonical"]'); if (cn) cn.href = u;
    [["og:title", p.name + " — VENSORA"], ["og:description", p.description || ""], ["og:url", u]].forEach(function (k) { var m = $('meta[property="' + k[0] + '"]'); if (m) m.content = k[1]; });
    var md = $('meta[name="description"]'); if (md) md.content = p.description || "";
    var c = el("div", "cover");
    var src = p.cover && (p.cover.charAt(0) === "/" ? p.cover : httpsUrl(p.cover));
    if (src) { var i = el("img"); i.src = src; i.alt = "Couverture : " + p.name; c.appendChild(i); } else c.textContent = p.name.charAt(0).toUpperCase();
    var side = el("div");
    if (p.demo) side.appendChild(el("span", "badge soon", "Démonstration"));
    if (divName(data, p.division)) side.appendChild(el("span", "eyebrow", divName(data, p.division)));
    side.appendChild(el("h1", "", p.name));
    side.appendChild(el("p", "lead", p.description || ""));
    var pr = price(p); if (pr) side.appendChild(el("div", "price", pr));
    var link = chariowUrl(p.chariow_url);
    if (p.status === "publie" && link) { var buy = el("a", "btn", "Acheter maintenant"); buy.href = link; buy.rel = "noopener"; buy.style.marginTop = "14px"; side.appendChild(buy); side.appendChild(el("p", "", "Paiement sécurisé traité par Chariow.")); }
    else { var no = el("a", "btn", "Indisponible"); no.setAttribute("aria-disabled", "true"); no.style.marginTop = "14px"; side.appendChild(no); }
    var top = el("div", "two"); top.appendChild(c); top.appendChild(side); box.appendChild(top);
    if ((p.benefits || []).length) { box.appendChild(el("h2", "", "Bénéfices")); var ul = el("ul"); p.benefits.forEach(function (x) { ul.appendChild(el("li", "", x)); }); box.appendChild(ul); }
    if (p.format) { box.appendChild(el("h2", "", "Contenu et format")); box.appendChild(el("p", "", p.format)); }
  }

  setupContact();
  var needs = $("#list") || $("#featured") || $("#product");
  if (needs) load().then(function (d) {
    if ($("#list")) shop(d);
    if ($("#featured")) featured(d);
    if ($("#product")) product(d);
  }).catch(function () {
    var box = needs; box.replaceChildren();
    var e = el("div", "empty"); e.appendChild(el("h3", "", "Catalogue momentanément indisponible"));
    e.appendChild(el("p", "", "Réessayez dans un instant.")); box.appendChild(e);
  });
})();
