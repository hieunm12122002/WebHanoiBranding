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
  // aspect-ratio chỉ có tác dụng trên mobile, khi bỏ width/height cố định để ảnh co theo cột
  function boxStyle(b) {
    return 'left:' + u(b[0]) + ';top:' + u(b[1]) + ';width:' + u(b[2]) +
      (b[3] != null ? ';height:' + u(b[3]) + ';aspect-ratio:' + b[2] + ' / ' + b[3] : '');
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

  // Xếp phần tử canvas theo thứ tự từ trên xuống. Ảnh nằm cạnh nhau trong Figma (chồng nhau quá nửa chiều cao)
  // được gói vào .cv-row > .cv-col: desktop là display: contents (vẫn định vị tuyệt đối),
  // mobile thành hàng flex, cột rộng theo tỉ lệ Figma nên ảnh giữ đúng bố cục cạnh nhau.
  function arrange(items) {
    items.sort(function (a, b) { return a.box[1] - b.box[1]; });
    var html = '', i = 0;
    while (i < items.length) {
      var group = [items[i]], bottom = items[i].box[1] + (items[i].box[3] || 0), j = i + 1;
      while (items[i].img && j < items.length && items[j].img && items[j].box[1] < bottom - items[j].box[3] / 2) {
        bottom = Math.max(bottom, items[j].box[1] + items[j].box[3]);
        group.push(items[j++]);
      }
      i = j;
      if (group.length === 1) { html += group[0].html; continue; }
      // trong hàng: ảnh trùng nhau theo chiều ngang thì chồng thành một cột
      var cols = [];
      group.sort(function (a, b) { return a.box[0] - b.box[0]; }).forEach(function (it) {
        var c = cols.filter(function (c) { return it.box[0] < c.right && it.box[0] + it.box[2] > c.left; })[0];
        if (!c) cols.push(c = { left: it.box[0], right: 0, items: [] });
        c.right = Math.max(c.right, it.box[0] + it.box[2]);
        c.items.push(it);
      });
      // chiều cao cột trên mobile ∝ rộng cột × Σ(cao/rộng ảnh); cột thấp hơn cột cao nhất thì giãn ảnh cuối
      // cho bằng (.cv-fill), không để trống một ô phía trên
      cols.forEach(function (c) {
        c.h = (c.right - c.left) * c.items.reduce(function (s, it) { return s + it.box[3] / it.box[2]; }, 0);
      });
      var maxH = Math.max.apply(null, cols.map(function (c) { return c.h; }));
      html += '<div class="cv-row">' + cols.map(function (c) {
        c.items.sort(function (a, b) { return a.box[1] - b.box[1]; });
        return '<div class="cv-col' + (c.h < maxH ? ' cv-fill' : '') + '" style="flex:' + (c.right - c.left) + ' 1 0">' + c.items.map(function (it) { return it.html; }).join('') + '</div>';
      }).join('') + '</div>';
    }
    return html;
  }
  function img(box, html) { return { box: box, html: html, img: true }; }
  function text(box, html) { return { box: box, html: html }; }

  /* ---------- Trang chủ ---------- */
  function renderHome(root) {
    var H = window.HOME;
    var html = '<div class="canvas" style="height:' + u(H.height) + '">';
    // Logo HÀNỘI: chỗ giữ trong canvas, logo thật cố định để thu nhỏ khi cuộn (main.js)
    html += '<a href="index.html" class="home-logo" style="' + boxStyle(H.logo) + '" aria-label="HÀNỘI, home">' +
      '<img src="assets/hanoi-logo.svg" width="913" height="405" alt="HÀNỘI"></a>';
    html += arrange(H.images.map(function (im) {
      var l = byId[im.id];
      return img(im.box, figure(im, l.alt, href(l)));
    }).concat([
      text(H.intro, '<p class="cv-item t-36" data-slide style="' + boxStyle(H.intro) + '">' + esc(H.introText) + '</p>'),
      text(H.more, '<div class="cv-item t-24 t-flow" data-slide style="' + boxStyle(H.more) + '">' + paragraphs(H.moreText) + '</div>')
    ]));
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
    var items = [
      text(g.title, '<h1 class="cv-item t-display" data-slide style="' + boxStyle(g.title) + '">' + esc(l.name) + '</h1>'),
      text(g.intro, '<p class="cv-item t-36" data-slide style="--i:1;' + boxStyle(g.intro) + '">' + esc(l.intro) + '</p>')
    ].concat(g.images.map(function (im) { return img(im.box, figure(im, l.alt)); }));
    if (l.body) items.push(text(g.body, '<div class="cv-item t-36 t-flow" data-slide style="' + boxStyle(g.body) + '">' + paragraphs(l.body) + '</div>'));
    html += arrange(items);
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
