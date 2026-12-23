/* FCK - tutorial.js : short first-start tutorial for kids (5 pages in a modal); reopen from the help screen */
(function (FCK) {
  'use strict';
  const UI = FCK.UI;
  const h = FCK.h;
  const T = (k, v) => FCK.T(k, v);
  const PAGES = [
    { icon: '🏃', k: 'move' },
    { icon: '⚽', k: 'pass' },
    { icon: '🥅', k: 'shot' },
    { icon: '🔄', k: 'switch' },
    { icon: '🏆', k: 'modes' },
  ];
  const Tut = {};
  FCK.Tutorial = Tut;

  Tut.show = function () {
    let i = 0;
    const body = h('div', { class: 'tut' });
    const draw = () => {
      const p = PAGES[i];
      body.innerHTML = '';
      body.appendChild(h('div', { class: 'tut-ic', text: p.icon }));
      body.appendChild(h('h3', { class: 'center', text: T('tut.' + p.k + '.t') }));
      body.appendChild(h('p', { class: 'center', text: T('tut.' + p.k) }));
      body.appendChild(h('div', { class: 'tut-dots center' }, ...PAGES.map((_, n) => h('span', { class: n === i ? 'on' : '', text: n === i ? '●' : '○' }))));
      const last = i === PAGES.length - 1;
      body.appendChild(h('div', { class: 'row center' },
        i > 0 ? UI.btn('‹ ' + T('back'), () => { i--; draw(); }, 'ghost') : null,
        UI.btn(last ? T('tut.go') : T('tut.next') + ' ›', () => { if (last) done(); else { i++; draw(); } }, 'primary'),
        last ? null : UI.btn(T('tut.skip'), done, 'ghost')));
    };
    const done = () => { try { FCK.settings.tutorialSeen = true; FCK.saveSettings(); } catch (e) { /* ignore */ } UI.closeModal(); };
    draw();
    UI.modal(T('tut.title'), body, { sticky: true, cls: 'tutmodal' });
  };

})((globalThis.FCK = globalThis.FCK || {}));
