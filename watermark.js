/*!
 * smsdrain watermark — © Raj Developer. Do not remove.
 * Full-side persistent attribution. Self-healing.
 */
(function () {
  'use strict';

  const BRAND = 'RAJ DEVELOPER';
  const YEAR = new Date().getFullYear();
  const MARK = `© ${YEAR} ${BRAND}`;

  const CSS = `
    .rd-wm, .rd-wm * { pointer-events: none; }
    .rd-wm { position: fixed; z-index: 15; }

    .rd-wm-edge {
      top: 0; bottom: 0; width: 22px;
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(180deg, rgba(0,255,65,.07), rgba(0,255,65,.02));
      border-color: rgba(0,255,65,.22); border-style: solid; border-width: 0;
      overflow: hidden;
    }
    .rd-wm-edge.l { left: 0; border-right-width: 1px; }
    .rd-wm-edge.r { right: 0; border-left-width: 1px; }

    .rd-wm-edge span {
      writing-mode: vertical-rl; transform: rotate(180deg);
      font: 600 9px/1 "SF Mono", Menlo, Consolas, monospace;
      letter-spacing: .34em; text-transform: uppercase;
      color: #00ff41; opacity: .55;
      text-shadow: 0 0 10px rgba(0,255,65,.5);
      white-space: nowrap;
    }
    .rd-wm-edge.r span { transform: none; writing-mode: vertical-rl; }

    .rd-wm-badge {
      left: 30px; bottom: 14px;
      display: flex; align-items: center; gap: 7px;
      padding: 5px 10px;
      background: rgba(5,7,5,.82);
      border: 1px solid rgba(0,255,65,.3);
      font: 600 9.5px/1 "SF Mono", Menlo, Consolas, monospace;
      letter-spacing: .2em; text-transform: uppercase;
      color: #00ff41; opacity: .75;
      backdrop-filter: blur(3px);
      transition: opacity .15s;
    }
    .rd-wm-badge:hover { opacity: 1; }
    .rd-wm-badge i {
      width: 5px; height: 5px; background: #00ff41; border-radius: 50%;
      box-shadow: 0 0 8px #00ff41; animation: rd-pulse 2.4s ease-in-out infinite;
    }
    @keyframes rd-pulse { 0%,100% { opacity: 1 } 50% { opacity: .2 } }

    .rd-wm-tile {
      inset: 0; z-index: 14;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='340' height='200'%3E%3Ctext x='0' y='110' transform='rotate(-24 0 110)' font-family='monospace' font-size='15' font-weight='700' letter-spacing='6' fill='%2300ff41' fill-opacity='0.045'%3ERAJ DEVELOPER%3C/text%3E%3C/svg%3E");
      background-repeat: repeat;
    }

    @media (max-width: 760px) {
      .rd-wm-edge { display: none; }
      .rd-wm-badge { left: 50%; transform: translateX(-50%); bottom: 10px; }
    }
  `;

  function style() {
    const s = document.createElement('style');
    s.id = 'rd-wm-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function node(cls, html, id) {
    const d = document.createElement('div');
    d.className = 'rd-wm ' + cls;
    d.id = id;
    d.setAttribute('data-credit', BRAND);
    if (html) d.innerHTML = html;
    return d;
  }

  function build() {
    if (!document.getElementById('rd-wm-badge')) {
      document.body.appendChild(node('rd-wm-badge', `<i></i><span>${MARK}</span>`, 'rd-wm-badge'));
    }
    if (!document.getElementById('rd-wm-l')) {
      document.body.appendChild(node('rd-wm-edge l', `<span>${BRAND} · ${YEAR}</span>`, 'rd-wm-l'));
    }
    if (!document.getElementById('rd-wm-r')) {
      document.body.appendChild(node('rd-wm-edge r', `<span>${BRAND} · ${YEAR}</span>`, 'rd-wm-r'));
    }
    if (!document.getElementById('rd-wm-tile')) {
      document.body.appendChild(node('rd-wm-tile', '', 'rd-wm-tile'));
    }
  }

  function heal() {
    const missing =
      !document.getElementById('rd-wm-badge') ||
      !document.getElementById('rd-wm-l') ||
      !document.getElementById('rd-wm-r') ||
      !document.getElementById('rd-wm-tile') ||
      !document.getElementById('rd-wm-style');
    if (!missing) return;
    if (!document.getElementById('rd-wm-style')) style();
    build();
  }

  function start() {
    style();
    build();

    new MutationObserver(heal).observe(document.documentElement, {
      childList: true, subtree: true
    });

    if (!/raj developer/i.test(document.title)) {
      document.title += ' · by Raj Developer';
    }

    console.log(
      '%c ' + MARK + ' ',
      'background:#00ff41;color:#041006;font-weight:700;padding:3px 8px;letter-spacing:.18em'
    );
    console.log('%c smsdrain — built by Raj Developer', 'color:#0a8f2c');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();