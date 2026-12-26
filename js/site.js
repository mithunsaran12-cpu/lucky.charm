/* ==========================================================================
   LUCKY CHARM – site behaviour
   Renders the shared header/footer, the cinematic intro, category + product
   components, the product popup, the gallery lightbox and Instagram enquiries.
   ========================================================================== */
(function () {
  "use strict";

  var C = window.LC_CONFIG, CATS = window.LC_CATEGORIES, PRODUCTS = window.LC_PRODUCTS;
  var doc = document, root = doc.documentElement, body = doc.body;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return C.currency + Number(n).toLocaleString("en-IN"); }
  function catById(id) { return CATS.filter(function (c) { return c.id === id; })[0]; }
  function productById(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function productsIn(catId) { return PRODUCTS.filter(function (p) { return p.category === catId; }); }
  function catMeta(c) { return c.kind === "service" ? "Standard bracelet price + " + money(C.customizationCharge) : c.meta || ""; }

  var ICON = {
    heart: '<path d="M12 21s-7.5-4.6-9.5-9.4C1 8 3.2 4.8 6.5 4.8c2 0 3.7 1.1 5.500 3.2 1.800-2.100 3.500-3.200 5.500-3.200 3.300 0 5.500 3.200 4 6.800C19.500 16.400 12 21 12 21z"/>',
    sparkle: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/><path d="M19 17v4M17 19h4"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 13h18M12 8c-1.500-3-5-3.500-5-1.500S10 8 12 8zm0 0c1.500-3 5-3.500 5-1.500S14 8 12 8z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16.500 9.500"/>',
    whatsapp: '<path d="M3 21l1.600-4.700A8.500 8.500 0 1112 20.500a8.400 8.400 0 01-4.100-1.100L3 21z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-1 .8c-1-.4-1.900-1.300-2.300-2.300l.8-1-1-2L9 8.500z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>'
  };
  function icon(name, cls) { return '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICON[name] + "</svg>"; }
  window.LC_ICON = icon;

  /* ---------- image fallback (clean placeholder if a photo is missing) ---------- */
  function placeholder(label) {
    return '<div class="img-placeholder" role="img" aria-label="' + esc(label || "Photo coming soon") + '">' + icon("sparkle") + "<span>Photo coming soon</span></div>";
  }
  doc.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && !t.dataset.noFallback) {
      t.insertAdjacentHTML("afterend", placeholder(t.alt));
      t.remove();
    }
  }, true);
  function img(src, alt, opts) {
    opts = opts || {};
    if (!src) return placeholder(alt);
    return '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '"' + (opts.lazy === false ? "" : ' loading="lazy" decoding="async"') + ">";
  }

  /* ---------- scroll lock ---------- */
  var locks = 0;
  function lockScroll() {
    if (locks++ === 0) {
      root.style.setProperty("--sbw", (window.innerWidth - root.clientWidth) + "px");
      root.classList.add("modal-open");
    }
  }
  function unlockScroll() {
    if (--locks <= 0) { locks = 0; root.classList.remove("modal-open"); root.style.removeProperty("--sbw"); }
  }

  /* ---------- header + footer ---------- */
  var NAV_LEFT = [["Home", "index.html", "home"], ["About Us", "about.html", "about"], ["Products", "products.html", "products"], ["Collections", "collections.html", "collections"]];
  var NAV_RIGHT = [["Gallery", "gallery.html", "gallery"], ["Our Team", "our-team.html", "team"], ["Contact Us", "contact.html", "contact"]];
  var current = body.getAttribute("data-nav") || "";

  function navLinks(list, cls) {
    return list.map(function (l) {
      return '<li><a class="' + cls + '" href="' + l[1] + '"' + (l[2] === current ? ' aria-current="page"' : "") + ">" + l[0] + "</a></li>";
    }).join("");
  }

  function renderHeader() {
    var h = $("#site-header");
    if (!h) return;
    h.className = "site-header";
    h.innerHTML =
      '<nav class="nav" aria-label="Main">' +
      '<ul class="nav__list nav__list--left">' + navLinks(NAV_LEFT, "nav__link") + "</ul>" +
      '<a class="nav__logo" href="index.html" aria-label="Lucky Charm – go to the homepage"><img src="assets/images/logo/logo-256.jpg" width="62" height="62" alt="Lucky Charm logo"></a>' +
      '<ul class="nav__list nav__list--right">' + navLinks(NAV_RIGHT, "nav__link") + "</ul>" +
      '<button class="nav__burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      "</nav>" +
      '<div class="mobile-menu" id="mobile-menu"><ul>' + navLinks(NAV_LEFT.concat(NAV_RIGHT), "") + "</ul></div>";

    var burger = $(".nav__burger", h), menu = $("#mobile-menu", h);
    function setMenu(open) {
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
    }
    burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
    doc.addEventListener("click", function (e) { if (menu.classList.contains("is-open") && !h.contains(e.target)) setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });
  }

  function renderFooter() {
    var f = $("#site-footer");
    if (!f) return;
    f.className = "site-footer";
    f.innerHTML =
      '<div class="container footer__grid">' +
      '<div class="footer__brand"><img src="assets/images/logo/logo-256.jpg" width="84" height="84" alt="Lucky Charm logo" loading="lazy">' +
      '<p class="tag">' + esc(C.tagline) + "</p><p>Handmade bracelets, chains and earrings, made with love and packed with care.</p></div>" +
      "<div><h3>Explore</h3><ul>" + NAV_LEFT.concat(NAV_RIGHT).map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h3>Products</h3><ul>" + CATS.map(function (c) { return '<li><a href="' + c.page + '">' + esc(c.name) + "</a></li>"; }).join("") + "</ul></div>" +
      '<div class="footer__contact"><h3>Get in touch</h3><ul>' +
      '<li><a href="' + C.whatsappHref + '" target="_blank" rel="noopener noreferrer">' + icon("whatsapp") + "WhatsApp " + esc(C.phoneDisplay) + "</a></li>" +
      '<li><a href="' + C.instagramUrl + '" target="_blank" rel="noopener noreferrer">' + icon("instagram") + "@" + esc(C.instagram) + "</a></li>" +
      "</ul></div></div>" +
      '<div class="footer__bottom">© ' + new Date().getFullYear() + " Lucky Charm. Handmade with love.</div>";
  }

  /* ---------- components ---------- */
  function categoryCard(c, i) {
    var meta = catMeta(c);
    return '<a class="card reveal" style="--d:' + ((i % 3) * 0.08) + 's" href="' + c.page + '">' +
      '<span class="card__media" style="--pos:' + (c.pos || "50% 50%") + '">' + img(c.image, c.name) + "</span>" +
      '<span class="card__body"><h3>' + esc(c.name) + "</h3>" +
      (meta ? '<span class="card__meta">' + esc(meta) + "</span>" : "") +
      "<p>" + esc(c.blurb) + '</p><span class="btn btn--ghost btn--sm">Explore Collection</span></span></a>';
  }

  function productCard(p, i) {
    var priceHtml = '<span class="price">' + money(p.price) + "</span>";
    return '<article class="card reveal" style="--d:' + ((i % 3) * 0.08) + 's" data-product="' + p.id + '">' +
      '<button class="card__media" type="button" style="--pos:' + (p.pos || "50% 50%") + '" aria-label="View ' + esc(p.name) + ' details">' + img(p.card || p.images[0], p.name) + "</button>" +
      '<div class="card__body"><h3>' + esc(p.name) + "</h3><p>" + esc(p.description) + "</p>" +
      '<div class="card__foot">' + priceHtml + '<button class="btn btn--ghost btn--sm" type="button">View details</button></div></div></article>';
  }

  /* split-screen row for a single product (category pages with one product, limited editions) */
  function featuredProduct(p, reverse) {
    var cat = catById(p.category);
    return '<div class="split split--wide' + (reverse ? " split--reverse" : "") + '">' +
      '<div class="split__media reveal reveal--img"><button class="frame" type="button" data-product="' + p.id + '" aria-label="View ' + esc(p.name) + ' details" style="display:block;width:100%;padding:0;border:0;cursor:zoom-in">' + img(p.images[0], p.name, { lazy: false }) + "</button></div>" +
      '<div class="split__text reveal">' +
      (p.tag ? '<p class="eyebrow">' + esc(p.tag) + "</p>" : '<p class="eyebrow">' + esc(cat ? cat.name : "Lucky Charm") + "</p>") +
      "<h2>" + esc(p.name) + "</h2>" +
      '<p class="price" style="margin-bottom:22px">' + money(p.price) + "</p>" +
      '<div class="prose"><p>' + esc(p.description) + "</p></div>" +
      '<div class="actions"><button class="btn btn--primary" type="button" data-product="' + p.id + '">View details</button>' +
      igLink("Message Us on Instagram", p.name + " (" + money(p.price) + ")", "btn btn--ghost") + "</div></div></div>";
  }

  function igLink(label, subject, cls) {
    return '<a class="' + (cls || "btn btn--primary") + '" href="' + C.instagramUrl + '" target="_blank" rel="noopener noreferrer" data-ig' + (subject ? ' data-ig-subject="' + esc(subject) + '"' : "") + ">" + icon("instagram") + esc(label) + "</a>";
  }
  window.LC_igLink = igLink;

  /* ---------- page renderers ---------- */
  function renderProductsPage() {
    var el = $("[data-category-cards]");
    if (el) el.innerHTML = CATS.map(categoryCard).join("");
  }

  function renderCategoryPage() {
    var main = $("main"), id = body.getAttribute("data-category"), cat = catById(id);
    if (!cat) return;
    var items = productsIn(id);
    var grid = items.length === 1 ? featuredProduct(items[0], false) : '<div class="cards">' + items.map(productCard).join("") + "</div>";
    var customize = cat.kind === "bracelet"
      ? '<section class="section section--tint"><div class="container"><div class="band reveal" style="background:#fff"><p class="eyebrow">Make it yours</p><h2>Customize Your Bracelet</h2><p class="lead">Want a bracelet that is truly yours? Choose your name and your charm. Customization is the standard bracelet price + ' + money(C.customizationCharge) + '.</p><div class="actions"><a class="btn btn--primary" href="customization.html">Customize Your Bracelet</a></div></div></div></section>'
      : "";
    var others = CATS.filter(function (c) { return c.id !== id; }).map(function (c) { return '<a class="chip" href="' + c.page + '">' + esc(c.name) + "</a>"; }).join("");
    main.innerHTML =
      '<section class="page-hero"><div class="container">' +
      '<a class="back-link" href="products.html">' + icon("arrow") + "Back to Products</a>" +
      '<p class="eyebrow">Lucky Charm</p><h1>' + esc(cat.name) + '</h1><p class="lead">' + esc(cat.intro) + "</p></div></section>" +
      '<section class="section"><div class="container">' + grid + "</div></section>" + customize +
      '<section class="section"><div class="container"><div class="band reveal"><h2>Questions about ' + esc(cat.name) + '?</h2><p class="lead">Message us on Instagram and tap <strong>Message</strong> on our profile, or chat with us on WhatsApp.</p>' +
      '<div class="actions">' + igLink("Message Us on Instagram", "", "btn btn--primary") + '<a class="btn btn--ghost" href="' + C.whatsappHref + '" target="_blank" rel="noopener noreferrer">' + icon("whatsapp") + "WhatsApp " + esc(C.phoneDisplay) + "</a></div></div></div></section>" +
      '<section class="section section--tight" style="padding-top:0"><div class="container center"><h2 style="font-size:1.6rem;margin-bottom:28px">Explore more</h2><div class="chips">' + others + '</div><div class="actions" style="justify-content:center"><a class="btn btn--ghost" href="products.html">' + icon("arrow") + "Back to Products</a></div></div></section>";
  }

  function renderLimitedPage() {
    var el = $("[data-limited]");
    if (!el) return;
    var items = productsIn("limited");
    el.innerHTML = items.map(function (p, i) { return (i ? '<div style="height:clamp(56px,8vw,104px)"></div>' : "") + featuredProduct(p, i % 2 === 1); }).join("");
  }

  function renderCustomizationBase() {
    var el = $("[data-base-bracelets]");
    if (!el) return;
    el.innerHTML = CATS.filter(function (c) { return c.kind === "bracelet"; }).map(function (c, i) {
      var p = productsIn(c.id)[0];
      return '<a class="card base-card reveal" style="--d:' + (i * 0.08) + 's" href="' + c.page + '"><h3>' + esc(p.name) + '</h3><p class="price">' + money(p.price) + '</p><p class="plus">+ ' + money(C.customizationCharge) + ' customization charge</p><span class="btn btn--ghost btn--sm">View bracelet</span></a>';
    }).join("");
  }

  function renderTeam() {
    var f = $("[data-founder]");
    function avatar(p) { return '<div class="avatar">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' : esc(p.initials)) + "</div>"; }
    if (f) f.innerHTML = '<div class="person person--founder reveal">' + avatar(C.founder) + '<span class="pill person__tag">Founder</span><h3>' + esc(C.founder.name) + '</h3><p class="person__role">' + esc(C.founder.role) + "</p></div>";
    var t = $("[data-team]");
    if (t) t.innerHTML = C.team.map(function (p, i) { return '<div class="person reveal" style="--d:' + i * 0.08 + 's">' + avatar(p) + "<h3>" + esc(p.name) + '</h3><p class="person__role">' + esc(p.role) + "</p></div>"; }).join("");
    var inv = $("[data-investors]");
    if (inv) inv.innerHTML = C.investors.map(function (p, i) { return '<div class="person person--sm reveal" style="--d:' + i * 0.08 + 's">' + avatar(p) + "<h3>" + esc(p.name) + "</h3></div>"; }).join("");
  }

  function renderStats() {
    $$("[data-stats]").forEach(function (el) {
      el.innerHTML = C.stats.map(function (s, i) { return '<div class="stat reveal" style="--d:' + i * 0.08 + 's"><span class="stat__num">' + esc(s.value) + '</span><span class="stat__label">' + esc(s.label) + "</span></div>"; }).join("");
    });
  }

  function renderGallery() {
    var el = $("[data-gallery]");
    if (!el) return;
    el.innerHTML = C.gallery.map(function (g, i) {
      return '<button class="gallery__item reveal" type="button" data-gallery-index="' + i + '" data-caption="' + esc(g.caption) + '" aria-label="View ' + esc(g.caption) + '">' + img(g.src, g.caption) + "</button>";
    }).join("");
  }

  /* fill [data-*] placeholders so prices/contact come from one place */
  function fillTokens() {
    $$("[data-price]").forEach(function (el) { var p = productById(el.getAttribute("data-price")); if (p) el.textContent = money(p.price); });
    $$("[data-name]").forEach(function (el) { var p = productById(el.getAttribute("data-name")); if (p) el.textContent = p.name; });
    $$("[data-charge]").forEach(function (el) { el.textContent = money(C.customizationCharge); });
    $$("[data-phone]").forEach(function (el) { el.textContent = C.phoneDisplay; });
    $$("[data-phone-link]").forEach(function (el) { el.setAttribute("href", C.whatsappHref); el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener noreferrer"); });
    $$("[data-ig-handle]").forEach(function (el) { el.textContent = "@" + C.instagram; });
    $$("[data-ig-customize]").forEach(function (a) { a.setAttribute("data-ig-subject", "Customize Your Bracelet (Standard bracelet price + " + money(C.customizationCharge) + ")"); });
    $$("[data-ig]").forEach(function (a) { a.setAttribute("href", C.instagramUrl); a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener noreferrer"); });
  }

  /* ---------- Instagram enquiry ---------- */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) { toastEl = doc.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite"); body.appendChild(toastEl); }
    toastEl.textContent = msg;
    void toastEl.offsetWidth;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 7000);
  }
  function enquiryText(subject) { return "Hi Lucky Charm! I'd like to enquire about: " + subject + "."; }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); }); }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = doc.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      body.appendChild(ta); ta.select(); var ok = doc.execCommand("copy"); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  doc.addEventListener("click", function (e) {
    var a = e.target.closest("[data-ig-subject]");
    if (!a) return;
    // the link itself opens the Instagram profile (app when supported); we only prepare the text
    copyText(enquiryText(a.getAttribute("data-ig-subject"))).then(function (ok) {
      toast(ok ? "Enquiry message copied. On Instagram, tap Message, paste it and send it yourself — nothing has been sent yet."
               : "On Instagram, tap Message and tell us which piece you like — nothing has been sent yet.");
    });
  });

  /* ---------- product popup ---------- */
  var modal, lastFocus, activeProduct, activeImage = 0;
  function buildModal() {
    modal = doc.createElement("div");
    modal.className = "modal"; modal.id = "product-modal";
    modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-labelledby", "pm-title");
    modal.innerHTML =
      '<div class="modal__backdrop" data-close></div>' +
      '<div class="modal__dialog"><button class="modal__close" type="button" data-close aria-label="Close">' + icon("close") + "</button>" +
      '<div class="modal__media"><div class="modal__img" id="pm-img"></div><div class="modal__thumbs" id="pm-thumbs"></div></div>' +
      '<div class="modal__body"><p class="modal__cat" id="pm-cat"></p><h2 id="pm-title"></h2><p class="price" id="pm-price"></p><p class="modal__desc" id="pm-desc"></p>' +
      '<p class="modal__note">' + icon("gift") + "<span>Packed individually in Lucky Charm packaging.</span></p>" +
      '<a class="btn btn--primary btn--block" id="pm-ig" href="' + C.instagramUrl + '" target="_blank" rel="noopener noreferrer" data-ig data-ig-subject="">' + icon("instagram") + "Message Us on Instagram</a>" +
      '<p class="modal__msg" id="pm-msg"></p></div></div>';
    body.appendChild(modal);
    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeProduct();
      var t = e.target.closest("[data-thumb]");
      if (t) showImage(+t.getAttribute("data-thumb"));
    });
  }
  function showImage(i) {
    var p = activeProduct; if (!p) return;
    activeImage = i;
    $("#pm-img").innerHTML = img(p.images[i], p.name, { lazy: false });
    $$("#pm-thumbs button").forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
  }
  function fillProduct(p) {
    var cat = catById(p.category);
    activeProduct = p;
    $("#pm-cat").textContent = p.tag || (cat ? cat.name : "");
    $("#pm-title").textContent = p.name;
    $("#pm-price").textContent = money(p.price);
    $("#pm-desc").textContent = p.description;
    var subject = p.name + " (" + money(p.price) + ")";
    $("#pm-ig").setAttribute("data-ig-subject", subject);
    $("#pm-msg").innerHTML = "We’ll copy a ready-made message for you:<br><q>" + esc(enquiryText(subject)) + "</q><br>Open Instagram, tap <strong>Message</strong>, paste it and send it yourself.";
    $("#pm-thumbs").innerHTML = p.images.length > 1 ? p.images.map(function (s, i) { return '<button type="button" data-thumb="' + i + '" aria-label="Photo ' + (i + 1) + '">' + img(s, "", { lazy: false }) + "</button>"; }).join("") : "";
    showImage(0);
  }
  function openProduct(id, fromHistory) {
    var p = productById(id); if (!p) return;
    if (!modal) buildModal();
    lastFocus = doc.activeElement;
    fillProduct(p);
    if (!fromHistory) { try { history.pushState({ lcProduct: id }, "", "#" + id); } catch (e) {} }
    lockScroll();
    modal.classList.add("is-open");
    setTimeout(function () { var c = $(".modal__close", modal); if (c) c.focus(); }, 50);
  }
  function hideProduct() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    unlockScroll();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closeProduct() {
    if (!modal || !modal.classList.contains("is-open")) return;
    if (history.state && history.state.lcProduct) { history.back(); }       // popstate hides it
    else { hideProduct(); if (location.hash) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} } }
  }
  window.addEventListener("popstate", function (e) {
    if (e.state && e.state.lcProduct) openProduct(e.state.lcProduct, true); else hideProduct();
  });
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("[data-product]");
    if (t && !e.target.closest("[data-ig-subject]")) { e.preventDefault(); openProduct(t.getAttribute("data-product")); }
  });

  /* ---------- gallery lightbox ---------- */
  var lb, lbIndex = 0, lbLast;
  function buildLightbox() {
    lb = doc.createElement("div");
    lb.className = "modal lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = '<div class="modal__backdrop" data-close></div><div class="modal__dialog"><button class="modal__close" type="button" data-close aria-label="Close">' + icon("close") + '</button>' +
      '<div class="lightbox__stage"><button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous photo">' + icon("prev") + '</button><img alt=""><button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next photo">' + icon("next") + '</button></div><p class="lightbox__cap"></p></div>';
    body.appendChild(lb);
    lb.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeLightbox();
      else if (e.target.closest(".lightbox__nav--prev")) stepLightbox(-1);
      else if (e.target.closest(".lightbox__nav--next")) stepLightbox(1);
    });
  }
  function showLightbox(i) {
    var n = C.gallery.length; lbIndex = (i + n) % n;
    var g = C.gallery[lbIndex], im = $("img", lb);
    im.dataset.noFallback = "1"; im.src = g.src; im.alt = g.caption;
    $(".lightbox__cap", lb).textContent = g.caption;
  }
  function stepLightbox(d) { showLightbox(lbIndex + d); }
  function openLightbox(i) {
    if (!lb) buildLightbox();
    lbLast = doc.activeElement; showLightbox(i); lockScroll(); lb.classList.add("is-open");
    setTimeout(function () { $(".modal__close", lb).focus(); }, 50);
  }
  function closeLightbox() {
    if (!lb || !lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open"); unlockScroll();
    if (lbLast && lbLast.focus) lbLast.focus({ preventScroll: true });
  }
  doc.addEventListener("click", function (e) {
    var g = e.target.closest("[data-gallery-index]");
    if (g) openLightbox(+g.getAttribute("data-gallery-index"));
  });

  /* keyboard: Escape closes, arrows move through the gallery, Tab stays inside the popup */
  doc.addEventListener("keydown", function (e) {
    var open = (lb && lb.classList.contains("is-open")) ? lb : (modal && modal.classList.contains("is-open") ? modal : null);
    if (!open) return;
    if (e.key === "Escape") { e.preventDefault(); open === lb ? closeLightbox() : closeProduct(); }
    else if (open === lb && e.key === "ArrowLeft") stepLightbox(-1);
    else if (open === lb && e.key === "ArrowRight") stepLightbox(1);
    else if (e.key === "Tab") {
      var f = $$("a[href], button:not([disabled])", open).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- reveal on scroll ---------- */
  var io;
  function initReveal() {
    var els = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- cinematic intro (first visit of the session, home page only) ---------- */
  function runIntro() {
    var intro = $("#intro");
    if (!intro || !root.classList.contains("intro-active")) { initReveal(); return; }
    var finished = false, t1, t2;
    function finish() {
      if (finished) return; finished = true;
      clearTimeout(t1); clearTimeout(t2);
      intro.classList.add("is-leaving");
      root.classList.remove("intro-active");      // header + welcome section fade in underneath
      initReveal();
      setTimeout(function () { intro.remove(); }, 850);
    }
    // logo 1s + tagline 0.7s (starts at 1s) + hold 0.8s  → 2.5s, then 0.8s transition
    t1 = setTimeout(finish, 2500);
    t2 = setTimeout(finish, 6000);                // safety net
    intro.addEventListener("click", finish);
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") finish(); });
  }

  /* ---------- init ---------- */
  if (!("CSSViewTransitionRule" in window)) root.classList.add("no-vt");
  renderHeader();
  renderFooter();
  var page = body.getAttribute("data-page");
  if (page === "products") renderProductsPage();
  if (page === "category") renderCategoryPage();
  if (page === "limited") renderLimitedPage();
  if (page === "customization") renderCustomizationBase();
  if (page === "team") renderTeam();
  if (page === "gallery") renderGallery();
  renderStats();
  fillTokens();
  runIntro();

  // open a product directly if the URL carries its id (e.g. glass-bead-bracelets.html#glass-bead-bracelet)
  if (location.hash && productById(location.hash.slice(1))) openProduct(location.hash.slice(1), true);
})();
