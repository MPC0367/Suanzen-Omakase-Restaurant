/* O2: Google Analytics only after a visitor's yes, for the client sites that share https://mpc0367.github.io (25 Dec 2026).
   Ported from Mahakrang's js/consent.js, live since 22 Nov 2026. One file for four sites; each page names its site:
     <link rel="stylesheet" href="…/consent.css">
     <script src="…/consent.js" data-consent="saha-pankao" defer></script>
   The words were approved by the founder on 25 Dec 2026 (vault: clients/google-analytics-wording-four-sites.md). The
   numbers in them must match this file: 180 days, the two cookie names, and the property's 2-month retention.

   In order, on every page:
     1. anywhere but the site's own address (this machine, a preview) nothing is asked and nothing loads;
     2. a browser that sends Global Privacy Control or Do Not Track is never asked and never measured;
     3. a kept answer is followed, otherwise the question shows, Accept and Decline alike. No answer is a no;
     4. only after Accept does anything load from Google Analytics, with every advertising signal denied.
   Because these sites share one address, each keeps its cookies in its own folder and its answer under its own name:
   Decline on one never touches another, and no visitor number is shared between two clients. */
(function () {
  'use strict';
  var me = document.currentScript;
  var SITES = {
    'krungthep-kreetha': { id: 'G-LHS8780YEX', at: 'https://mpc0367.github.io/krungthep-kreetha/', policy: '{lang}/privacy/' },
    'saha-pankao': { id: 'G-LNML0FEZCF', at: 'https://mpc0367.github.io/pankao-review/', policy: '{lang}/privacy/' },
    'certified': { id: 'G-ZPKTRZBZMV', at: 'https://mpc0367.github.io/certified-v10/', policy: 'privacy/' },
    /* a one-page site: its pages sit after a "#". Only these names are ever sent, never the rest of the address,
       because the finished-booking page holds the booking number. Everything under "order" is sent as "reservation". */
    'little-house-flower': { id: 'G-ZE7W643HTV', at: 'https://mpc0367.github.io/Little-House-Flower/', policy: '#/privacy',
      pages: ['flowers', 'occasions', 'meanings', 'custom', 'instagram', 'story', 'contact', 'privacy'], hidden: { order: 'reservation' } },
    /* its own domain; pages and languages change without a load (Next.js), and an opening curtain covers the screen */
    'suan-zen': { id: 'G-3G7SWR9RHW', at: 'https://suanzenomakase.com/', policy: '{lang}/privacy/', moves: true, curtain: '.curtain' }
  };
  var NAME = me && me.getAttribute('data-consent'), S = SITES[NAME];
  if (!S) return;
  var ID = S.id, HOME = new URL(S.at), VERSION = 1, DAYS = 180, KEY = 'o2.cookies.' + NAME, LAYER = 'o2gtag', H = document.documentElement;
  if (window.parent !== window) return;    /* shown inside another page, as in SPINE's text editor: never asked, never counted */
  var TEST = window.__o2GaTest === true;   /* a local browser test sets this first, and answers Google's hosts itself */
  if (!TEST && !(location.origin === HOME.origin && location.pathname.indexOf(HOME.pathname) === 0)) return;
  var BASE = HOME.pathname;

  var WORDS = {
    en: { askH: 'Cookies for Google Analytics?', askP: 'With your yes, Google Analytics sets cookies so we can count visits and see which pages are read. Never for advertising, and nothing you type is sent.',
      more: 'Read the privacy page', accept: 'Accept', decline: 'Decline', close: 'Close', settingsH: 'Cookie settings',
      isOn: 'Google Analytics is on in this browser.', isOff: 'Google Analytics is off in this browser.', savedOn: 'Saved. Google Analytics is on.',
      savedOff: 'Saved. Google Analytics is off, and its cookies on this site have been deleted.',
      signal: 'Your browser asks sites not to track you (Global Privacy Control or Do Not Track), so Google Analytics stays off here.' },
    th: { askH: 'อนุญาตให้ใช้คุกกี้ของ Google Analytics หรือไม่', askP: 'ถ้าคุณอนุญาต Google Analytics จะตั้งคุกกี้เพื่อให้เรานับจำนวนการเข้าชมและดูว่าหน้าไหนมีคนอ่าน ไม่ใช้เพื่อการโฆษณา และไม่ส่งสิ่งที่คุณพิมพ์',
      more: 'อ่านหน้าความเป็นส่วนตัว', accept: 'ยอมรับ', decline: 'ปฏิเสธ', close: 'ปิด', settingsH: 'ตั้งค่าคุกกี้',
      isOn: 'ตอนนี้ Google Analytics เปิดอยู่ในเบราว์เซอร์นี้', isOff: 'ตอนนี้ Google Analytics ปิดอยู่ในเบราว์เซอร์นี้', savedOn: 'บันทึกแล้ว Google Analytics เปิดอยู่',
      savedOff: 'บันทึกแล้ว Google Analytics ปิดอยู่ และลบคุกกี้ของ Google Analytics บนเว็บไซต์นี้แล้ว',
      signal: 'เบราว์เซอร์ของคุณขอให้เว็บไซต์ไม่ติดตามการใช้งาน (Global Privacy Control หรือ Do Not Track) Google Analytics จึงปิดอยู่' },
    zh: { askH: '是否允许使用 Google Analytics 的 Cookie？', askP: '经您同意后，Google Analytics 会设置 Cookie，帮助我们统计访问次数并了解哪些页面被阅读。绝不用于广告，也不会发送您输入的任何内容。',
      more: '阅读隐私说明', accept: '接受', decline: '拒绝', close: '关闭', settingsH: 'Cookie 设置',
      isOn: '此浏览器中的 Google Analytics 已开启。', isOff: '此浏览器中的 Google Analytics 已关闭。', savedOn: '已保存。Google Analytics 已开启。',
      savedOff: '已保存。Google Analytics 已关闭，其在本网站的 Cookie 已删除。',
      signal: '您的浏览器要求网站不要跟踪您（Global Privacy Control 或 Do Not Track），因此 Google Analytics 在此保持关闭。' },
    ja: { askH: 'Google Analytics の Cookie を使用してもよろしいですか？', askP: '同意いただいた場合、訪問数と読まれているページを把握するため、Google Analytics が Cookie を設定します。広告には使用せず、入力した内容が送信されることもありません。',
      more: 'プライバシーについて読む', accept: '同意する', decline: '拒否する', close: '閉じる', settingsH: 'Cookie 設定',
      isOn: 'このブラウザでは Google Analytics が有効です。', isOff: 'このブラウザでは Google Analytics が無効です。', savedOn: '保存しました。Google Analytics は有効です。',
      savedOff: '保存しました。Google Analytics は無効になり、このサイトに設定した Cookie は削除されました。',
      signal: 'お使いのブラウザが追跡しないよう求めているため（Global Privacy Control または Do Not Track）、Google Analytics は無効のままです。' }
  };
  /* Little House Flower speaks in the shop's own voice in Thai */
  if (NAME === 'little-house-flower') {
    WORDS.th.askH = 'อนุญาตให้ใช้คุกกี้ของ Google Analytics ไหมคะ';
    WORDS.th.askP = 'ถ้าคุณอนุญาต ทางร้านจะใช้คุกกี้ของ Google Analytics เพื่อนับจำนวนการเข้าชมและดูว่าหน้าไหนมีคนอ่าน ไม่ใช้เพื่อการโฆษณา และไม่ส่งสิ่งที่คุณพิมพ์ค่ะ';
    WORDS.th.more = 'อ่านนโยบายความเป็นส่วนตัว';
  }
  /* read each time: two of the sites change language without loading a new page */
  function lang() { var l = (H.getAttribute('lang') || 'en').slice(0, 2).toLowerCase(); return WORDS[l] ? l : 'en'; }
  function policy() { return BASE + S.policy.replace('{lang}', lang()); }
  function signal() { return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1'; }

  function readChoice() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && c.version === VERSION && typeof c.analytics === 'boolean' && Date.parse(c.expires) > Date.now()) return c;
    } catch (e) { /* storage refused: asked again on the next page, never assumed */ }
    return null;
  }
  function writeChoice(yes) {
    var now = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, analytics: yes, at: new Date(now).toISOString(), expires: new Date(now + DAYS * 86400000).toISOString() })); } catch (e) { /* holds for this page */ }
  }

  /* what Google is told: the page's address with nothing after it, and of a referrer only its site. Another folder of
     the shared address is another client's site, so it is told as the address alone, never by name. */
  function hashPage() {
    var p = location.hash.replace(/^#\/?/, '').split(/[?&]/)[0].split('/')[0];
    if (S.hidden && Object.prototype.hasOwnProperty.call(S.hidden, p)) return S.hidden[p];
    return S.pages.indexOf(p) >= 0 ? p : '';
  }
  function pageFacts() {
    var ref = '', r;
    try {
      if (document.referrer) {
        r = new URL(document.referrer);
        if (r.origin === location.origin) ref = r.origin + (r.pathname.indexOf(BASE) === 0 ? r.pathname : '/');
        else if (/^https?:$/.test(r.protocol)) ref = r.origin + '/';
      }
    } catch (e) { /* an unreadable referrer is left out */ }
    var f = { page_location: location.origin + location.pathname, page_referrer: ref };
    if (S.pages) { var p = hashPage(); f.page_location = location.origin + BASE + p; f.page_title = p || 'home'; }
    return f;
  }

  var started = false, gtag = null;
  /* Google's tag holds what it has seen for about five seconds before sending it, so something seen just before Decline
     still went out after it (found in testing, 25 Dec 2026). Once this site's switch is off, those last sends are dropped:
     the words say Google Analytics stops at once. Nothing else the page sends is touched. */
  function stopMeansStop() {
    var send = navigator.sendBeacon, get = window.fetch;
    var dropped = function (u) { return window['ga-disable-' + ID] === true && /\/g\/collect\b/.test(String((u && u.url) || u)); };
    if (send) navigator.sendBeacon = function (u) { return dropped(u) ? true : send.apply(navigator, arguments); };
    if (get) window.fetch = function (u) { return dropped(u) ? Promise.resolve(new Response(null, { status: 204 })) : get.apply(window, arguments); };
  }
  function startGA() {
    window['ga-disable-' + ID] = false;
    if (started) { gtag('consent', 'update', { analytics_storage: 'granted' }); return; }
    started = true;
    stopMeansStop();
    var layer = (window[LAYER] = window[LAYER] || []);
    gtag = function () { layer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
      functionality_storage: 'denied', personalization_storage: 'denied', security_storage: 'denied' });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('set', 'ads_data_redaction', true);
    /* for the whole tag and before config: given in the config call alone, Google's tag kept its two-year cookies and
       sent the browser's whole address (found live on O2's own site, Nov 2026) */
    var cookies = { cookie_domain: 'none', cookie_path: BASE, cookie_expires: DAYS * 86400, cookie_flags: 'SameSite=Lax;Secure', cookie_update: true };
    var facts = pageFacts();
    gtag('set', cookies);
    gtag('set', facts);
    gtag('js', new Date());
    gtag('config', ID, Object.assign({ allow_google_signals: false, allow_ad_personalization_signals: false }, cookies, facts));
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID) + '&l=' + LAYER;
    document.head.append(s);
    if (S.pages) {
      var last = facts.page_location;
      window.addEventListener('hashchange', function () {
        var f = pageFacts();
        if (f.page_location === last || window['ga-disable-' + ID]) return;
        f.page_referrer = last; last = f.page_location;
        gtag('set', f); gtag('event', 'page_view', f);
      });
    }
  }
  function stopGA() {
    window['ga-disable-' + ID] = true;
    if (gtag) gtag('consent', 'update', { analytics_storage: 'denied' });
    deleteCookies();
  }
  /* this site's two cookies, in this site's folder only */
  function deleteCookies() {
    ['_ga', '_ga_' + ID.slice(2)].forEach(function (n) {
      document.cookie = n + '=; Max-Age=0; Path=' + BASE + '; SameSite=Lax; Secure';
    });
  }

  var card = null, opener = null, cardLang = '';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function show(mode) {
    hide(false);
    var W = WORDS[lang()], settings = mode === 'settings', c = readChoice(), blocked = signal();
    card = el('section', 'o2-cookie'); card.tabIndex = -1; card.setAttribute('data-site', NAME); cardLang = lang();
    card.setAttribute('role', 'region'); card.setAttribute('aria-labelledby', 'o2-cookie-h');
    var h = el('h2', 'o2-cookie__h', settings ? W.settingsH : W.askH); h.id = 'o2-cookie-h'; card.append(h);
    var p = el('p', 'o2-cookie__p', (blocked ? W.signal : W.askP) + ' '), a = el('a', '', W.more); a.href = policy(); p.append(a); card.append(p);
    if (settings && !blocked) { var st = el('p', 'o2-cookie__status', c && c.analytics ? W.isOn : W.isOff); st.setAttribute('role', 'status'); card.append(st); }
    if (!blocked) {
      var acts = el('div', 'o2-cookie__acts');
      [['accept', true], ['decline', false]].forEach(function (x) {
        var b = el('button', 'o2-cookie__btn', W[x[0]]); b.type = 'button'; b.setAttribute('data-cookie', x[0]);
        b.addEventListener('click', function () {
          writeChoice(x[1]);
          if (x[1]) startGA(); else stopGA();
          var say = card && card.querySelector('.o2-cookie__status');
          if (say) say.textContent = x[1] ? W.savedOn : W.savedOff; else hide(true);
        });
        acts.append(b);
      });
      card.append(acts);
    }
    if (settings) {
      var x = el('button', 'o2-cookie__x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', W.close); x.setAttribute('data-cookie', 'close');
      x.addEventListener('click', function () { hide(true); }); card.append(x);
      card.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); hide(true); } });
    }
    /* early in the reading and Tab order, after the skip link, though it is drawn at the foot of the screen */
    var skip = document.querySelector('body > .skip, body > .skip-link');
    if (skip) skip.after(card); else document.body.prepend(card);
    if (settings) card.focus({ preventScroll: true });
  }
  function hide(back) {
    if (!card) return;
    var had = card.contains(document.activeElement);
    card.remove(); card = null;
    if (back && had) {
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
      else { var m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); }
    }
    opener = null;
  }
  /* an opening or a language change is let finish first; a site marks one with an attribute on <html> */
  function afterOpening(fn) {
    var busy = function () { return H.hasAttribute('data-intro') || H.hasAttribute('data-swap') || !!(S.curtain && document.querySelector(S.curtain)); };
    if (!busy()) return fn();
    var done = false, mo = new MutationObserver(function () { if (!busy()) go(); }), tick = S.curtain ? setInterval(function () { if (!busy()) go(); }, 150) : 0;
    function go() { if (!done) { done = true; mo.disconnect(); clearInterval(tick); fn(); } }
    mo.observe(H, { attributes: true, attributeFilter: ['data-intro', 'data-swap'] });
    setTimeout(go, 9000);
  }

  /* any page may hold the footer button, and one-page sites draw it late: one listener serves both */
  function reveal() { document.querySelectorAll('[data-cookie-wrap][hidden]').forEach(function (w) { w.hidden = false; }); }
  document.addEventListener('click', function (e) {
    var b = e.target instanceof Element && e.target.closest('[data-cookie-settings]');
    if (b) { e.preventDefault(); show('settings'); opener = b; }
  });
  reveal();
  window.o2Cookies = true;                        /* a button drawn by the page itself waits for this */
  window.dispatchEvent(new Event('o2cookies'));
  function ask() { afterOpening(function () { if (!readChoice() && !card) show('ask'); }); }
  if (S.moves) {
    var was = location.pathname;
    var moved = function () {
      var to = location.pathname, from = was;
      if (to === from) return;
      was = to;
      setTimeout(function () {                    /* the new page's title and language are in place by then */
        if (location.pathname !== to) return;
        if (started && !window['ga-disable-' + ID]) {
          var f = pageFacts(); f.page_referrer = location.origin + from;
          gtag('set', f); gtag('event', 'page_view', f);
        }
        if (card && (!card.isConnected || cardLang !== lang())) hide(false);
        if (!signal() && !card) ask();
      }, 500);
    };
    ['pushState', 'replaceState'].forEach(function (m) {
      var f = history[m];
      history[m] = function () { var r = f.apply(this, arguments); moved(); return r; };
    });
    window.addEventListener('popstate', moved);
  }
  if (signal()) { deleteCookies(); return; }
  var kept = readChoice();
  if (kept && kept.analytics) startGA();
  else if (kept) deleteCookies();
  else ask();
})();
