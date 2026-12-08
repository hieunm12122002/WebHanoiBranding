// Render nội dung từng trang từ data.js. Khung chung (nav, footer) + animation nằm ở main.js.
(function () {
  var L = window.LANDMARKS;
  var byId = {};
  L.forEach(function (l) { byId[l.id] = l; });
  var page = document.body.dataset.page;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function href(l) { return 'landmark.html?id=' + l.id; }

  /* ---------- Canvas theo toạ độ Figma (1 đơn vị = 1px trên artboard 1800px) ---------- */
  function u(n) { return 'calc(' + n + ' * var(--px))'; }
  function boxStyle(b) {
    return 'left:' + u(b[0]) + ';top:' + u(b[1]) + ';width:' + u(b[2]) + (b[3] != null ? ';height:' + u(b[3]) : '');
  }
  // Ảnh màu gốc (nếu có) nằm dưới ảnh halftone; hover thì ảnh halftone mờ đi. Chỉ dùng ở trang di tích.
  function original(src) {
    if (page !== 'landmark') return null;
    var name = src.replace(/^.*\//, '').replace(/\.\w+$/, '');
    return (window.ORIGINALS || []).indexOf(name) > -1 ? src.replace(/[^/]+$/, 'orig/$&') : null;
  }
  function image(img, alt) {
    var orig = original(img.src);
    var c = img.crop;   // khung cắt kiểu Figma: [rộng %, cao %, trái %, trên %]
    var pos = c ? ' style="position:absolute;max-width:none;width:' + c[0] + '%;height:' + c[1] + '%;left:' + c[2] + '%;top:' + c[3] + '%"' :
      img.pos ? ' style="object-position:' + img.pos + '"' : '';
    return '<div class="img-mask' + (orig ? ' has-orig' : '') + '">' +
      (orig ? '<img class="img img-orig" src="' + orig + '" alt=""' + pos + ' loading="lazy">' : '') +
      '<img class="img img-tone" src="' + img.src + '" alt="' + esc(alt) + '"' + pos + ' loading="lazy"></div>' +
      (img.todo ? '<span class="todo-badge">Figma ' + img.todo + '</span>' : '');
  }
  function figure(img, alt, link) {
    var tag = link ? 'a' : 'div';
    return '<' + tag + (link ? ' href="' + link + '"' : '') + ' class="cv-item cv-img' + (img.todo ? ' is-todo' : '') + '" style="' + boxStyle(img.box) + '">' +
      image(img, alt) + '</' + tag + '>';
  }
  function paragraphs(list) {
    return list.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  }

  /* ---------- Trang chủ ---------- */
  function renderHome(root) {
    var H = window.HOME;
    var html = '<div class="canvas" style="height:' + u(H.height) + '">';
    // Logo HÀNỘI: chỗ giữ trong canvas, logo thật cố định để thu nhỏ khi cuộn (main.js)
    html += '<a href="index.html" class="home-logo" style="' + boxStyle(H.logo) + '" aria-label="HÀNỘI, home">' +
      '<img src="assets/hanoi-logo.svg" width="913" height="405" alt="HÀNỘI"></a>';
    H.images.forEach(function (img) {
      var l = byId[img.id];
      html += figure(img, l.alt, href(l));
    });
    html += '<p class="cv-item t-36" data-slide style="' + boxStyle(H.intro) + '">' + esc(H.introText) + '</p>';
    html += '<div class="cv-item t-24 t-flow" data-slide style="' + boxStyle(H.more) + '">' + paragraphs(H.moreText) + '</div>';
    html += '</div>';
    root.innerHTML = html;
  }

  /* ---------- Trang di tích ---------- */
  function renderLandmark(root) {
    var id = new URLSearchParams(location.search).get('id');
    var l = byId[id] || L[0];
    var next = L[(L.indexOf(l) + 1) % L.length];
    var g = l.layout;
    document.title = l.name + ' | HÀNỘI';

    var html = '<div class="canvas" style="height:' + u(g.next.top + 536) + '">';
    html += '<h1 class="cv-item t-display" data-slide style="' + boxStyle(g.title) + '">' + esc(l.name) + '</h1>';
    html += '<p class="cv-item t-36" data-slide style="--i:1;' + boxStyle(g.intro) + '">' + esc(l.intro) + '</p>';
    g.images.forEach(function (img) { html += figure(img, l.alt); });
    if (l.body) html += '<div class="cv-item t-36 t-flow" data-slide style="' + boxStyle(g.body) + '">' + paragraphs(l.body) + '</div>';
    // Khối NEXT (1345 × 536)
    html += '<a href="' + href(next) + '" class="next-block" style="top:' + u(g.next.top) + '" aria-label="Next: ' + esc(next.name) + '">' +
      '<span class="next-label t-display">next</span>' +
      '<span class="cv-item cv-img' + (g.next.img.todo ? ' is-todo' : '') + '" style="' + boxStyle(g.next.img.box) + '">' + image(g.next.img, next.alt) + '</span></a>';
    html += '</div>';
    root.innerHTML = html;
  }

  /* ---------- Trang Project: cùng khung trang di tích (chưa có artboard Figma riêng) ---------- */
  function renderProject(root) {
    var tags = [];
    L.forEach(function (l) { l.tags.forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    var html = '<div class="proj-page">';
    html += '<h1 class="t-display proj-title" data-slide>Project</h1>';
    html += '<div class="proj-list" role="list">' +
      L.map(function (l) {
        return '<div class="proj-li" role="listitem" data-tags="' + esc(l.tags.join('|')) + '">' +
          '<a href="' + href(l) + '" class="proj-card">' +
          image(l.thumb, l.alt).replace('<div class="img-mask', '<div style="--ratio:' + l.thumb.ratio + '" class="img-mask') +
          '<span class="card-meta"><span class="t-24 is-dim">' + l.num + ' · ' + esc(l.type) + '</span>' +
          '<span class="t-36">' + esc(l.name) + '</span></span></a></div>';
      }).join('') +
      '</div><p class="no-result t-36" aria-live="polite">No landmark matches this filter.</p>';
    html += '<h2 class="t-display proj-title is-archives" data-slide>Archives</h2><div class="archive-list">' +
      window.ARCHIVES.map(function (a) {
        return '<a class="archive-row t-36" href="' + href(byId[a.id]) + '"><span class="year">' + a.year + '</span><span>' + esc(a.title) + '</span></a>';
      }).join('') + '</div>';
    html += '</div>';
    // Bộ lọc: main.js chuyển khối này vào cột menu, dưới đường kẻ
    html += '<div class="side-extra"><form class="fs-form" onsubmit="return false"><fieldset><legend class="sr-only">Filter landmarks</legend>' +
      tags.map(function (t) {
        return '<label class="fs-radio"><input type="radio" name="theme" value="' + esc(t) + '"><span>' + esc(t) + '</span></label>';
      }).join('') +
      '</fieldset><button type="button" class="reset-btn">Reset</button></form></div>';
    root.innerHTML = html;
  }

  /* ---------- Trang Contact (artboard CONTACT) ---------- */
  function renderContact(root) {
    var C = window.CONTACT;
    var p = C.paragraphs;
    var html = '<div class="canvas" style="height:' + u(C.block.top + 536) + '">';
    html += '<h1 class="cv-item t-display" data-slide style="' + boxStyle(C.title) + '">Contact</h1>';
    html += '<div class="cv-item t-36 t-flow" data-slide style="--i:1;' + boxStyle(C.text) + '">' +
      '<p><span class="t-display contact-lead">' + esc(C.lead) + '</span> ' + esc(p[0]) + '</p>' + paragraphs(p.slice(1)) + '</div>';
    // Khối LEAVE A MESSAGE (1345 × 536): mở thư tới email ở footer
    html += '<a href="mailto:' + window.SITE.email + '" class="next-block message-block" style="top:' + u(C.block.top) + '">' +
      '<span class="cv-item message-label" style="' + boxStyle(C.block.label) + '">Leave a message</span></a>';
    html += '</div>';
    root.innerHTML = html;
  }

  var root = document.getElementById('page-root');
  if (!root) return;
  if (page === 'home') renderHome(root);
  else if (page === 'landmark') renderLandmark(root);
  else if (page === 'project') renderProject(root);
  else if (page === 'contact') renderContact(root);
})();
