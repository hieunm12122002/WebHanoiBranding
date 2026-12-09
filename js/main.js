// Khung chung (cột menu, footer) + interaction. Mọi trang dùng bố cục Figma mới.
(function () {
  var doc = document.documentElement;
  var body = document.body;
  var page = body.dataset.page;
  var S = window.SITE;
  var NO_MOTION = /[?&]static\b/.test(location.search);   // thêm ?static vào URL để tắt animation (kiểm tra bố cục)
  var reduce = NO_MOTION || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (NO_MOTION) doc.classList.add('no-motion');
  var mobile = window.matchMedia('(max-width: 900px)');   // cùng breakpoint với mục 9 trong style.css

  body.classList.add(page === 'home' ? 'theme-red' : 'theme-light');

  // 1 px Figma = bề rộng trang / 1800 (100vw trong CSS tính cả thanh cuộn nên lệch)
  function setPx() { doc.style.setProperty('--px', (doc.clientWidth / 1800) + 'px'); }
  setPx();
  window.addEventListener('resize', setPx);

  /* ---------- 1. Chrome dùng chung ---------- */
  // Figma: trang chủ ghi "HANOI", các trang khác ghi "HOME"
  var NAV = [['index.html', page === 'home' ? 'Hanoi' : 'Home', 'home'], ['project.html', 'Project', 'project'], ['contact.html', 'Contact', 'contact']];
  function navLinks() {
    return NAV.map(function (n) {
      var cur = n[2] === page;
      return '<a href="' + n[0] + '" class="nav-link' + (cur ? ' is-current' : '') + '"' + (cur ? ' aria-current="page"' : '') + '>' +
        '<span>' + n[1] + '</span><span class="u-line"></span></a>';
    }).join('');
  }

  // Footer Figma: 3 cặp tag (nhãn trước, giá trị sau), toạ độ tính từ đường kẻ trên footer
  var tagIndex = 0;
  function tag(box, text, pad, href) {
    var t = href ? 'a' : 'span';
    return '<' + t + (href ? ' href="' + href + '"' : '') + ' class="f-tag' + (href ? ' is-link' : '') + '" data-slide style="--i:' + (tagIndex++) + ';left:calc(' + box[0] + ' * var(--px));top:calc(' + box[1] + ' * var(--px));width:calc(' + box[2] + ' * var(--px));height:calc(' + box[3] + ' * var(--px));' +
      'padding:calc(' + pad[1] + ' * var(--px)) 0 0 calc(' + pad[0] + ' * var(--px))">' + text + '</' + t + '>';
  }
  var footer =
    '<footer class="site-footer"><div class="f-tags">' +
    tag([140, 33, 121, 75], 'Tel.', [38, 13]) +
    tag([89, 92, 302, 75], S.phone, [13, 8], S.phoneHref) +
    tag([953, 33, 146, 75], 'Email', [25, 13]) +
    tag([629, 92, 470, 75], S.email, [25, 13], 'mailto:' + S.email) +
    tag([1315, 33, 122, 64], 'Web', [21, 9]) +
    tag([1365, 92, 345, 75], S.web, [33, 13], S.webHref) +
    '</div></footer>';

  // [main | đường kẻ dọc | cột menu dính]
  var root = document.getElementById('page-root');
  var shell = document.createElement('div');
  shell.className = 'shell';
  root.parentNode.insertBefore(shell, root);
  shell.appendChild(root);
  root.classList.add('col-main');
  shell.insertAdjacentHTML('beforeend',
    '<aside class="col-side"><div class="side-sticky">' +
    '<nav class="side-nav" aria-label="Main">' + navLinks() + '</nav>' +
    '<div class="side-line divider"></div></div></aside>');
  // Nội dung riêng của trang cho cột menu (bộ lọc Project): desktop nằm dưới đường kẻ menu,
  // mobile (menu thành thanh ngang) chuyển xuống ngay dưới tiêu đề trang
  var extra = root.querySelector('.side-extra');
  function placeExtra() {
    if (mobile.matches) root.querySelector('.proj-title').insertAdjacentElement('afterend', extra);
    else shell.querySelector('.side-sticky').appendChild(extra);
  }
  if (extra) { placeExtra(); mobile.addEventListener('change', placeExtra); }

  body.insertAdjacentHTML('beforeend', footer);
  doc.classList.add('js');

  /* ---------- 2. Scroll into view: A2 đường kẻ · A3 img-mask · A11 slideInBottom ---------- */
  function observe(selector, margin) {
    var els = document.querySelectorAll(selector);
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: margin || '0px', threshold: 0 });
    els.forEach(function (e) { io.observe(e); });
  }
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      observe('.shell');                                     // kẻ dọc chạy từ trên xuống khi tải trang
      observe('.site-footer', '0px 0px -5% 0px');            // kẻ ngang footer chạy ra từ giữa
      observe('.divider', '0px 0px -5% 0px');
      observe('.img-mask');
      observe('[data-slide]');
      sweep();
    });
  });
  // Cuộn rất nhanh (vuốt mạnh, kéo thanh cuộn, phím End) có thể đưa phần tử lướt qua màn hình giữa hai lần
  // IntersectionObserver kiểm tra → không bao giờ nhận is-in và ẩn mãi. Sau mỗi lần cuộn, phần tử nào đã
  // nằm trên mép dưới màn hình mà chưa hiện thì cho hiện.
  var PENDING = '.shell, .site-footer, .divider, .img-mask, [data-slide]';
  function sweep() {
    var vh = window.innerHeight;
    document.querySelectorAll(PENDING).forEach(function (e) {
      if (!e.classList.contains('is-in') && e.getBoundingClientRect().top < vh) e.classList.add('is-in');
    });
  }
  var sweepTimer;
  window.addEventListener('scroll', function () {
    clearTimeout(sweepTimer);
    sweepTimer = setTimeout(sweep, 120);
  }, { passive: true });

  /* ---------- 2b. A5 trên mobile / màn cảm ứng: không hover được nên ảnh hiện màu gốc khi lướt qua giữa màn hình ---------- */
  // Ảnh chạm dải giữa màn (30% chiều cao) thì hiện màu, ra khỏi dải thì về halftone
  var touch = window.matchMedia('(max-width: 900px), (hover: none)');
  var tones = document.querySelectorAll('.img-mask.has-orig');
  if (tones.length && 'IntersectionObserver' in window) {
    var colorIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-color', e.isIntersecting && touch.matches); });
    }, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
    tones.forEach(function (e) { colorIO.observe(e); });
    touch.addEventListener('change', function () {
      if (!touch.matches) tones.forEach(function (e) { e.classList.remove('is-color'); });
      else tones.forEach(function (e) { colorIO.unobserve(e); colorIO.observe(e); });   // tính lại trạng thái
    });
  }

  /* ---------- 3. A4 gạch chân nav: hover in 0→100% (500ms outExpo), out →0 (750ms inOutExpo) ---------- */
  document.querySelectorAll('.nav-link').forEach(function (el) {
    var u = el.querySelector('.u-line');
    if (!u) return;
    el.addEventListener('mouseenter', function () {
      if (reduce) return;
      u.style.transition = 'none';
      u.style.width = '0%';
      void u.offsetWidth;
      u.style.transition = 'width .5s var(--out-expo)';
      u.style.width = '100%';
    });
    el.addEventListener('mouseleave', function () {
      if (reduce) return;
      u.style.transition = 'width .75s var(--in-out-expo)';
      u.style.width = '0%';
    });
  });

  /* ---------- 4. A7 logo HÀNỘI thu nhỏ khi cuộn (trang chủ) ---------- */
  // Desktop: logo cố định ở vị trí Figma; cuộn hết chiều cao logo thì co còn 22% và nằm sát mép trên.
  // Mobile: logo dính (sticky) ở góc trên, chỉ co lại, không dịch.
  var logo = document.querySelector('.home-logo');
  var MIN = .22, TOP = 71, TOP_MIN = 24;   // px Figma
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function update() {
    ticking = false;
    if (!logo) return;
    var unit = logo.parentNode.getBoundingClientRect().width / 1345;   // 1 px Figma
    var span = mobile.matches ? logo.offsetHeight : (405 + TOP) * unit;
    var k = reduce ? (window.scrollY > 0 ? 1 : 0) : clamp(window.scrollY / span);
    var e = 1 - Math.pow(1 - k, 3);                                   // easeOutCubic
    var dy = mobile.matches ? 0 : -(TOP - TOP_MIN) * e * unit;
    logo.style.transform = 'translate3d(0,' + dy + 'px,0) scale(' + (1 - (1 - MIN) * e) + ')';
    logo.classList.toggle('is-small', k >= 1);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* ---------- 5. A13 bộ lọc Project ---------- */
  var form = document.querySelector('.fs-form');
  if (form) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.proj-li'));
    var labels = form.querySelectorAll('.fs-radio');
    var noResult = document.querySelector('.no-result');
    var timer;
    function apply(value) {
      labels.forEach(function (lb) { lb.classList.toggle('is-active', lb.querySelector('input').checked); });
      clearTimeout(timer);
      var show = items.filter(function (it) { return !value || it.dataset.tags.split('|').indexOf(value) > -1; });
      items.forEach(function (it) { it.classList.add('is-out'); });
      timer = setTimeout(function () {
        items.forEach(function (it) { it.classList.toggle('is-hidden', show.indexOf(it) < 0); });
        noResult.classList.toggle('is-visible', show.length === 0);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { show.forEach(function (it) { it.classList.remove('is-out'); }); });
        });
      }, reduce ? 0 : 250);
    }
    form.addEventListener('change', function (e) { if (e.target.name === 'theme') apply(e.target.value); });
    form.querySelector('.reset-btn').addEventListener('click', function () {
      form.querySelectorAll('input').forEach(function (i) { i.checked = false; });
      apply('');
    });
  }
})();
