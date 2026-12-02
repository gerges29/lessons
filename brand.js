/* هوية مدرسة القيادة والإرسالية - شعار وأيقونات ورسومات (SVG بالكود) */
(function () {
  var NS = "http://www.w3.org/2000/svg";

  // ---------- الأيقونات (24x24) ----------
  var ICONS = {
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H19v-3"/><path d="M9 7.5h6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
    bolt: '<path d="M13 2.5L5 14h6l-1 7.5L19 10h-6z"/>',
    chat: '<path d="M4 5h16v11H9.5L4 20z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.2c2.7.2 4.5 2.4 4.5 5.8"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 2 6 7 6z"/><path d="M12 14c0-3 2.5-5 6-5 0 3.5-2 5-6 5z"/>',
    flame: '<path d="M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2.2-4.8C9.5 9.8 11 8 12 3z"/>',
    multiply: '<circle cx="12" cy="6" r="2.6"/><circle cx="6" cy="17" r="2.6"/><circle cx="18" cy="17" r="2.6"/><path d="M12 8.6v3.2M10 12.6l-2.8 2M14 12.6l2.8 2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    crown: '<path d="M4 18L3 8l5 4 4-7 4 7 5-4-1 10z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    pen: '<path d="M4 20l1.2-4.8L16.5 4a1.8 1.8 0 0 1 2.5 0l1 1a1.8 1.8 0 0 1 0 2.5L8.8 18.8z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    megaphone: '<path d="M4 10v4h3l7 4V6l-7 4z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
    ripple: '<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.7 4.7a10.4 10.4 0 0 0 0 14.6M19.3 4.7a10.4 10.4 0 0 1 0 14.6"/>',
    cross: '<path d="M12 3v18M6 9h12"/>',
    pray: '<g stroke-width="1.2"><path d="M12 20.500C7.500 20.500 4 18 3 14V8.500a1 1 0 0 1 2 0v3.200M5.400 11.700V6.800a1 1 0 0 1 2 0v4.900M7.800 11.700V7.600a1 1 0 0 1 2 0v4.100M10.200 11.700V10a.9.9 0 0 1 1.800 0V14"/><g transform="translate(24 0) scale(-1 1)"><path d="M12 20.500C7.500 20.500 4 18 3 14V8.500a1 1 0 0 1 2 0v3.200M5.400 11.700V6.800a1 1 0 0 1 2 0v4.900M7.800 11.700V7.600a1 1 0 0 1 2 0v4.100M10.200 11.700V10a.9.9 0 0 1 1.800 0V14"/></g><path d="M12 14v6.500"/></g>',
    answer: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'
  };

  window.icon = function (name) {
    var p = ICONS[name] || "";
    return (
      '<svg xmlns="' + NS + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"
    );
  };

  // يملأ كل عنصر عليه data-icon بالأيقونة
  window.fillIcons = function (root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
      el.innerHTML = window.icon(el.getAttribute("data-icon"));
    });
  };

  // ---------- الشعار: شمس طالعة فوق الأرض ومعاها ناس ----------
  window.brandMark = function (size) {
    var s = size || 40;
    return (
      '<svg xmlns="' + NS + '" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" role="img" aria-label="مدرسة القيادة والإرسالية">' +
      '<defs><clipPath id="bm-clip"><circle cx="32" cy="32" r="31"/></clipPath></defs>' +
      '<g clip-path="url(#bm-clip)">' +
      '<rect width="64" height="64" fill="#0b1630"/>' +
      '<circle cx="32" cy="42" r="26" fill="#14275a"/>' +
      '<circle cx="32" cy="42" r="19" fill="#213f86"/>' +
      '<g stroke="#f6c453" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M32 23V15M40.5 25.3L44 19.2M23.5 25.3L20 19.2M46.7 31.5l6-3.5M17.3 31.5l-6-3.5"/></g>' +
      '<path d="M20 42a12 12 0 0 1 24 0z" fill="#f6c453"/>' +
      '<path d="M0 42c10-4 20-4 32-2s22 1 32-2v26H0z" fill="#0a1535"/>' +
      '<g fill="#e8a317"><circle cx="23" cy="50" r="2.2"/><circle cx="32" cy="53" r="2.2"/><circle cx="41" cy="50" r="2.2"/></g>' +
      "</g>" +
      '<circle cx="32" cy="32" r="30.5" fill="none" stroke="#e8a317" stroke-width="1.5"/>' +
      "</svg>"
    );
  };

  // ---------- مساعدات للرسم ----------
  function rays(count, spread, radius, fill, opacity) {
    var out = "";
    for (var i = 0; i < count; i++) {
      var a = (i * 360) / count;
      var a1 = ((a - spread) * Math.PI) / 180;
      var a2 = ((a + spread) * Math.PI) / 180;
      var x1 = Math.round(radius * Math.cos(a1));
      var y1 = Math.round(radius * Math.sin(a1));
      var x2 = Math.round(radius * Math.cos(a2));
      var y2 = Math.round(radius * Math.sin(a2));
      out += '<path d="M0 0L' + x1 + " " + y1 + "L" + x2 + " " + y2 + 'z" fill="' + fill + '" opacity="' + opacity + '"/>';
    }
    return out;
  }

  function stars(n, w, h) {
    var out = "";
    for (var i = 1; i <= n; i++) {
      var x = (i * 211) % w;
      var y = 14 + ((i * 97) % h);
      var r = [1, 1.6, 1.2, 0.9][i % 4];
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" opacity="' + [0.35, 0.6, 0.45, 0.25][i % 4] + '"/>';
    }
    return out;
  }

  function person(x, y, s) {
    return (
      '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
      '<circle cx="0" cy="-34" r="5.5"/><path d="M-6.5 0v-19a6.5 6.5 0 0 1 13 0v19z"/></g>'
    );
  }

  // ---------- الرسمة الكبيرة (الهيرو + الدخول) ----------
  window.heroArt = function () {
    var cx = 720, cy = 620;
    var figs = "";
    [[640, 1], [668, 0.92], [700, 1.08], [734, 0.96], [764, 1], [796, 0.9]].forEach(function (p) {
      figs += person(p[0], 622, p[1] * 0.95);
    });
    return (
      '<svg xmlns="' + NS + '" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<g class="b-stars">' + stars(34, 1440, 360) + "</g>" +
      '<g class="b-halo">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="760" fill="#0e1b3d"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="600" fill="#12234f"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="460" fill="#182f69"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="340" fill="#213f86"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="240" fill="#3157a8"/>' +
      "</g>" +
      '<g transform="translate(' + cx + " " + cy + ')"><g class="b-rays">' + rays(18, 3.2, 1100, "#f6c453", 0.08) + "</g></g>" +
      '<g class="b-sun"><circle cx="' + cx + '" cy="' + cy + '" r="136" fill="#f6c453"/><circle cx="' + cx + '" cy="' + cy + '" r="98" fill="#ffe08f"/></g>' +
      '<path d="M0 668C160 632 330 650 520 640S700 628 760 630 980 650 1160 628 1360 640 1440 622V800H0z" fill="#162b63"/>' +
      '<g fill="#0a1535">' + figs + "</g>" +
      '<path d="M0 712C220 676 460 702 700 688S1100 694 1260 676 1400 684 1440 680V800H0z" fill="#0f2050"/>' +
      '<path d="M0 752C260 730 520 748 760 736S1180 742 1440 726V800H0z" fill="#0a1535"/>' +
      "</svg>"
    );
  };

  // ---------- الرسمة الصغيرة (أعلى الصفحات الداخلية) ----------
  window.miniArt = function () {
    var cx = 170, cy = 158;
    return (
      '<svg xmlns="' + NS + '" viewBox="0 0 800 160" preserveAspectRatio="xMinYMax slice" aria-hidden="true">' +
      '<g class="b-stars">' + stars(16, 800, 90) + "</g>" +
      '<circle cx="' + cx + '" cy="' + cy + '" r="230" fill="#0e1b3d"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="180" fill="#12234f"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="136" fill="#182f69"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="94" fill="#213f86"/>' +
      '<g transform="translate(' + cx + " " + cy + ')"><g class="b-rays-mini">' + rays(14, 2.6, 420, "#f6c453", 0.09) + "</g></g>" +
      '<circle cx="' + cx + '" cy="' + cy + '" r="50" fill="#f6c453"/>' +
      '<path d="M0 140C120 128 260 140 400 134S660 126 800 134V160H0z" fill="#162b63"/>' +
      '<g fill="#0a1535">' + person(150, 134, 0.55) + person(172, 134, 0.6) + person(194, 134, 0.52) + "</g>" +
      '<path d="M0 150C200 142 420 150 800 144V160H0z" fill="#0a1535"/>' +
      "</svg>"
    );
  };

  // ---------- يلاحظ ظهور العنصر على الشاشة مرة واحدة ----------
  window.onSeen = function (el, cls) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add(cls); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { el.classList.add(cls); io.disconnect(); }
      });
    }, { threshold: 0.35 });
    io.observe(el);
  };
})();
