(function () {
  'use strict';
  var REL = window.HA_RELEASES || [];
  var UC = window.HA_USECASES || [];
  var SIG = window.HA_SIGNALS || [];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var GH = 'https://github.com/NousResearch/hermes-agent';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* hero facts */
  var latest = REL[0];
  var facts = $('#heroFacts');
  if (facts && latest) {
    facts.innerHTML =
      '<div><dt>Latest stable</dt><dd><a href="' + esc(latest.url) + '">' + esc(latest.v) + '</a> · ' + esc(latest.date.replace(/^(\w{3})\w*/, '$1')) + '</dd></div>' +
      '<div><dt>Stable releases since Jul 1</dt><dd>' + REL.length + '</dd></div>' +
      '<div><dt>Catalog entries on main</dt><dd><a href="' + GH + '/tree/main/plugin-catalog">2,915</a></dd></div>';
  }

  /* timeline */
  var tl = $('#timeline');
  function relHTML(r) {
    var hl = r.hl || [];
    var shown = r.major ? 4 : hl.length;
    var items = hl.map(function (h, i) {
      return '<li' + (i >= shown ? ' class="extra" hidden' : '') + '>' + (h.t ? '<b>' + esc(h.t) + '</b>' : '') + '<span>' + esc(h.d) + '</span></li>';
    }).join('');
    var body = '';
    if (r.intro) body += '<p class="rel-intro quote"><small>From the release notes</small>\u201c' + esc(r.intro) + '\u201d</p>';
    if (hl.length) body += '<ul class="hl">' + items + '</ul>';
    else body += '<p class="rel-intro muted">Patch release. Details are in the release notes.</p>';
    if (r.major && hl.length > shown) body += '<button class="rel-more" type="button" aria-expanded="false">Show all ' + hl.length + ' highlights</button>';
    if (r.stats) body += '<p class="rel-stats">' + esc(r.stats) + '</p>';
    return '<li class="rel ' + (r.major ? 'major' : 'patch') + ' reveal" data-kind="' + (r.major ? 'major' : 'patch') + '" id="rel-' + esc(r.v.replace(/\./g, '-')) + '"><article class="rel-card">' +
      '<div class="rel-top"><span class="rel-v">' + esc(r.v) + '</span>' + (r.nick ? '<span class="rel-nick">' + esc(r.nick) + '</span>' : '') +
      '<time class="rel-date" datetime="' + esc(r.iso) + '">' + esc(r.date) + '</time>' + (r.tag !== r.v ? '<span class="rel-tag" title="Git tag">' + esc(r.tag) + '</span>' : '') +
      '<a class="rel-link" href="' + esc(r.url) + '">Release notes ↗</a></div>' + body + '</article></li>';
  }
  if (tl) {
    tl.insertAdjacentHTML('beforeend', REL.map(relHTML).join(''));
    tl.addEventListener('click', function (e) {
      var b = e.target.closest('.rel-more');
      if (!b) return;
      var open = b.getAttribute('aria-expanded') === 'true';
      $$('.extra', b.parentNode).forEach(function (li) { li.hidden = open; });
      b.setAttribute('aria-expanded', String(!open));
      b.textContent = open ? 'Show all ' + $$('.hl li', b.parentNode).length + ' highlights' : 'Show fewer highlights';
    });
  }
  function setRelFilter(k) {
    $$('[data-rf]').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.rf === k)); });
    var n = 0;
    $$('.rel', tl).forEach(function (li) { var on = k === 'all' || li.dataset.kind === k; li.hidden = !on; if (on) { n++; li.classList.add('in'); } });
    $('#relCount').textContent = n + ' release' + (n === 1 ? '' : 's');
    onScroll();
  }
  $$('[data-rf]').forEach(function (c) { c.addEventListener('click', function () { setRelFilter(c.dataset.rf); }); });

  /* diff explorer */
  var asc = REL.slice().reverse();
  var fromSel = $('#diffFrom'), toSel = $('#diffTo'), out = $('#diffOut');
  function opt(r, i) { return '<option value="' + i + '">' + esc(r.v + (r.nick ? ' · ' + r.nick.replace(/^The | Release$/g, '') : '') + ' (' + r.date.replace(/^(\w{3})\w*/, '$1') + ')') + '</option>'; }
  function days(a, b) { return Math.round((Date.parse(b.iso) - Date.parse(a.iso)) / 864e5); }
  function renderDiff() {
    var a = +fromSel.value, b = +toSel.value;
    if (a === b) { out.innerHTML = '<p class="muted">Pick two different versions.</p>'; return; }
    var flipped = false;
    if (a > b) { var t = a; a = b; b = t; flipped = true; }
    var A = asc[a], B = asc[b];
    var span = asc.slice(a + 1, b + 1);
    var majors = span.filter(function (r) { return r.major; });
    var gains = [];
    span.slice().reverse().forEach(function (r) {
      (r.hl || []).forEach(function (h) { gains.push('<li><small>' + esc(r.v) + (r.nick ? ' · ' + esc(r.nick) : '') + '</small>' + (h.t ? '<b>' + esc(h.t) + '</b> ' : '') + '<span class="muted">' + esc(h.d) + '</span></li>'); });
    });
    var cmp = GH + '/compare/' + encodeURIComponent(A.tag) + '...' + encodeURIComponent(B.tag);
    out.innerHTML =
      (flipped ? '<p class="muted small">Showing the upgrade path from the older to the newer version.</p>' : '') +
      '<div class="diff-sum"><div><b>' + span.length + '</b><span>releases crossed</span></div><div><b>' + majors.length + '</b><span>major releases</span></div>' +
      '<div><b>' + days(A, B) + '</b><span>days between release dates</span></div><div><b>' + gains.length + '</b><span>listed changes below</span></div></div>' +
      '<div class="diff-cols"><div><h3>What you pick up</h3>' + (gains.length ? '<ul class="diff-gain">' + gains.join('') + '</ul>' : '<p class="muted">The releases in this range are patches without itemized notes here. Open the comparison for the full diff.</p>') + '</div>' +
      '<div><h3>Path</h3><ul class="diff-path">' + [A].concat(span).map(function (r) { return '<li><a class="' + (r.major ? 'maj' : '') + '" href="' + esc(r.url) + '">' + esc(r.v) + '</a></li>'; }).join('') + '</ul>' +
      '<p class="diff-note"><a class="btn ghost" href="' + esc(cmp) + '">Full comparison on GitHub ↗</a></p>' +
      '<p class="muted small">Changes are summarised from the release notes of each version in the range; patch notes for v0.23.1–v0.23.6 say full curated notes ship with v0.24.0.</p></div></div>';
  }
  if (fromSel && toSel && asc.length) {
    var opts = asc.map(opt).join('');
    fromSel.innerHTML = opts; toSel.innerHTML = opts;
    var iFrom = asc.findIndex(function (r) { return r.v === 'v0.22.0'; });
    fromSel.value = String(iFrom < 0 ? 0 : iFrom); toSel.value = String(asc.length - 1);
    fromSel.addEventListener('change', renderDiff); toSel.addEventListener('change', renderDiff);
    $('#diffSwap').addEventListener('click', function () { var t = fromSel.value; fromSel.value = toSel.value; toSel.value = t; renderDiff(); });
    renderDiff();
  }

  /* gallery */
  var gal = $('#gallery');
  var TIER = { official: 'Official', verified: 'Verified', community: 'Community', readme: 'README community' };
  if (gal) {
    gal.innerHTML = UC.map(function (u) {
      return '<article class="uc reveal' + (u.kyle ? ' kyle' : '') + '" data-cat="' + esc(u.cat) + '" data-kyle="' + (u.kyle ? 1 : 0) + '" data-text="' + esc((u.name + ' ' + u.id + ' ' + u.sum + ' ' + u.maint).toLowerCase()) + '">' +
        '<div class="uc-top"><h3>' + esc(u.name) + '</h3><span class="badge ' + esc(u.tier) + '">' + esc(TIER[u.tier] || u.tier) + '</span>' + (u.kyle ? '<span class="badge kyle">Kyle Durepos</span>' : '') + '</div>' +
        '<p>' + esc(u.sum) + '</p>' +
        (u.prompt ? '<p class="try">Starter prompt from the listing: <q>' + esc(u.prompt) + '</q></p>' : '') +
        '<p class="meta">' + (u.tier === 'readme' ? 'by ' : 'maintainer: ') + esc(u.maint) + (u.ver ? ' · v' + esc(u.ver) : '') + (u.tier !== 'readme' ? ' · <code>' + esc(u.id) + '</code>' : '') + '</p>' +
        '<div class="links"><a href="' + esc(u.src) + '">' + (u.tier === 'readme' ? 'README listing ↗' : 'Catalog entry ↗') + '</a><a href="' + esc(u.repo) + '">Repository ↗</a></div></article>';
    }).join('');
  }
  var ucState = { cat: 'all', kyle: false, q: '' };
  function applyUC() {
    var n = 0;
    $$('.uc', gal).forEach(function (c) {
      var on = (ucState.cat === 'all' || c.dataset.cat === ucState.cat) && (!ucState.kyle || c.dataset.kyle === '1') && (!ucState.q || c.dataset.text.indexOf(ucState.q) > -1);
      c.hidden = !on; if (on) { n++; c.classList.add('in'); }
    });
    $('#ucCount').textContent = n + ' of ' + UC.length + ' shown';
    $('#ucEmpty').hidden = n > 0;
  }
  $$('[data-uf]').forEach(function (c) { c.addEventListener('click', function () { ucState.cat = c.dataset.uf; $$('[data-uf]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); applyUC(); }); });
  var ko = $('#kyleOnly'); if (ko) ko.addEventListener('change', function () { ucState.kyle = ko.checked; applyUC(); });
  var qs = $('#ucSearch'); if (qs) qs.addEventListener('input', function () { ucState.q = qs.value.trim().toLowerCase(); applyUC(); });

  /* signals */
  var sl = $('#signalList');
  if (sl) sl.innerHTML = SIG.map(function (s) {
    return '<li class="reveal"><time>' + esc(s.date) + '</time><div><p>' + esc(s.text) + '</p><a href="https://x.com/NousResearch/status/' + esc(s.id) + '">Post on X ↗</a></div></li>';
  }).join('');

  /* growth bars */
  var G = [{ n: 600, label: '600', sub: 'v0.22.0 notes · Oct 13, 2026' }, { n: 1050, label: '1,050+', sub: 'v0.23.0 notes · Nov 5, 2026' }, { n: 2915, label: '2,915', sub: 'entries on main · Dec 6, 2026' }];
  var gEl = $('#growth');
  if (gEl) gEl.innerHTML = G.map(function (g) { return '<div class="bar"><i data-h="' + (g.n / 2915 * 82).toFixed(1) + '"></i><b>' + g.label + '</b><span>' + g.sub + '</span></div>'; }).join('');
  function growBars() { $$('.bar i', gEl).forEach(function (i) { i.style.height = i.dataset.h + '%'; }); }

  /* reveal */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); if (e.target === gEl) growBars(); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); growBars(); }

  /* scroll-linked effects */
  var root = document.documentElement, ticking = false;
  var arts = $$('.sec-art img'), heroArt = $('.hero-art');
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = root.scrollHeight - innerHeight;
      root.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
      if (tl) {
        var r = tl.getBoundingClientRect();
        var p = (innerHeight * 0.6 - r.top) / Math.max(1, r.height);
        tl.style.setProperty('--tp', Math.max(0, Math.min(1, p)).toFixed(4));
      }
      if (reduce) return;
      if (heroArt && scrollY < innerHeight * 1.2) heroArt.style.setProperty('--hy', (scrollY * 0.25).toFixed(1) + 'px');
      arts.forEach(function (img) {
        var b = img.parentNode.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) return;
        var c = (b.top + b.height / 2 - innerHeight / 2) / innerHeight;
        img.style.setProperty('--py', (c * -24).toFixed(1) + 'px');
      });
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  setRelFilter('all'); applyUC(); onScroll();

  /* quicksilver shader */
  var cv = $('#shader');
  if (cv) {
    var gl = null;
    try { gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false }); } catch (e) { gl = null; }
    if (!gl) { cv.style.background = 'radial-gradient(800px 500px at 70% 40%,#16314a,transparent 70%),radial-gradient(600px 400px at 30% 70%,#0f3b37,transparent 70%)'; }
    else {
      var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
      var fs = 'precision mediump float;uniform vec2 r;uniform float t;' +
        'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}' +
        'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
        'float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}' +
        'void main(){vec2 uv=gl_FragCoord.xy/r.xy;vec2 p=uv*vec2(r.x/r.y,1.)*2.2;float tt=t*.045;' +
        'vec2 q=vec2(fb(p+tt),fb(p+vec2(5.2,1.3)-tt));float f=fb(p+2.4*q+vec2(tt*1.6,-tt));' +
        'float band=smoothstep(.0,.9,sin(f*9.+q.x*6.-tt*4.)*.5+.5);' +
        'vec3 deep=vec3(.027,.043,.07);vec3 teal=vec3(.18,.62,.55);vec3 silv=vec3(.78,.84,.9);' +
        'vec3 c=mix(deep,teal*.55,smoothstep(.35,.85,f));c=mix(c,silv*.6,pow(band,6.)*smoothstep(.4,.8,f)*.85);' +
        'c+=vec3(.82,.66,.41)*pow(max(0.,q.y-.55),3.)*.5;c*=.55+.6*uv.x;gl_FragColor=vec4(c,1.);}';
      function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
      var v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
      var pr = v && f ? gl.createProgram() : null;
      if (pr) { gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) pr = null; }
      if (pr) {
        gl.useProgram(pr);
        var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        var uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't');
        var visible = true, t0 = performance.now();
        function size() { var d = Math.min(1.5, devicePixelRatio || 1) * 0.6; cv.width = Math.max(1, cv.clientWidth * d | 0); cv.height = Math.max(1, cv.clientHeight * d | 0); gl.viewport(0, 0, cv.width, cv.height); }
        function frame(now) {
          gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, reduce ? 12 : (now - t0) / 1000 + 12);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          if (!reduce && visible) requestAnimationFrame(frame);
        }
        size(); addEventListener('resize', function () { size(); if (reduce || !visible) frame(performance.now()); });
        if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var was = visible; visible = es[0].isIntersecting; if (visible && !was && !reduce) requestAnimationFrame(frame); }).observe(cv);
        requestAnimationFrame(frame);
      }
    }
  }
})();
