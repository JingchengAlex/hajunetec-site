// ================= HAJUNETEC 通用脚本 =================
(function () {
  // 移动端导航
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var open = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // 页头阴影
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 滚动揭示动画
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // 联系表单 → FormSubmit 邮件发送
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var action = form.getAttribute('action') || '';
      var ok = document.getElementById('formOk');
      var err = document.getElementById('formErr');
      var btn = form.querySelector('button[type="submit"]');
      if (!action) { if (ok) ok.style.display = 'block'; form.reset(); return; }
      var label = btn ? btn.getAttribute('data-label') : '';
      if (btn) { btn.disabled = true; btn.textContent = btn.getAttribute('data-loading') || '…'; }
      fetch(action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (btn) { btn.disabled = false; btn.textContent = label; }
          if (res && res.success) {
            if (ok) ok.style.display = 'block';
            if (err) err.style.display = 'none';
            form.reset();
          } else {
            if (err) err.style.display = 'block';
          }
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = label; }
          if (err) err.style.display = 'block';
        });
    });
  }

  // 页脚年份
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

// ===== WhatsApp 直连 =====
(function () {
  var WA_NUMBER = '8613217575425';
  var WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
  function waUrl(text) {
    return 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  var icon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="' + WA_PATH + '"/></svg>';

  // 全站悬浮按钮
  var f = document.createElement('a');
  f.className = 'wa-float';
  f.href = waUrl();
  f.target = '_blank';
  f.rel = 'noopener';
  f.setAttribute('aria-label', 'WhatsApp');
  f.innerHTML = icon;
  document.body.appendChild(f);

  // 表单「发送到 WhatsApp」
  var waSend = document.getElementById('waSend');
  if (waSend) {
    waSend.insertAdjacentHTML('afterbegin', icon);
    waSend.addEventListener('click', function () {
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var zh = document.documentElement.lang.indexOf('zh') === 0;
      var lines = zh
        ? ['官网留言：', '姓名：' + get('name'), '电话：' + get('phone'), '邮箱：' + get('email'), '感兴趣产品：' + get('interest'), '留言：' + get('message')]
        : ['Website inquiry:', 'Name: ' + get('name'), 'Phone: ' + get('phone'), 'Email: ' + get('email'), 'Product: ' + get('interest'), 'Message: ' + get('message')];
      window.open(waUrl(lines.join('\n')), '_blank');
    });
  }
})();
