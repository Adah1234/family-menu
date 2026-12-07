/* Family Menu — original SVG interface and food icon system.
 * No dependencies, icon fonts, network requests, or external sprite references.
 * Icons are decorative; visible text / control labels provide their accessible names.
 */
(function (global) {
  'use strict';
  const UI = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    sunrise: '<path d="M3 17h18M5 21h14M7 17a5 5 0 0 1 10 0M12 3v6m-3-3 3-3 3 3M3 10l2 2m14 0 2-2"/>',
    sunset: '<path d="M3 17h18M5 21h14M7 17a5 5 0 0 1 10 0M12 3v6m-3-3 3 3 3-3M3 10l2 2m14 0 2-2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m4 0h2m-8 4h2m4 0h2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    basket: '<path d="M3 10h18l-2 10H5L3 10Zm4 0 5-7 5 7M9 14v3m6-3v3M2 10h20"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4M12 2V1"/>',
    plate: '<circle cx="13" cy="12" r="7"/><path d="M3 3v6m-2-6v4a2 2 0 0 0 4 0V3M3 9v12m19-18v18M22 3c-3 2-3 8 0 8"/>',
    leaf: '<path d="M20 3c-2 4-8 0-13 5-4 4-2 11 3 11 8 0 11-8 10-16ZM3 22 15 10M7 18l-1-5m6 0h5"/>',
    book: '<path d="M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15M6 8l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/>',
    'chevron-left': '<path d="m14.5 5-7 7 7 7"/>',
    'chevron-right': '<path d="m9.5 5 7 7-7 7"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    moon: '<path d="M21 13.2A9 9 0 0 1 10.8 3 9 9 0 1 0 21 13.2Z"/>',
    apple: '<path d="M12 8c-5-4-11 0-9 6 2 7 6 8 9 5 3 3 7 2 9-5 2-6-4-10-9-6Zm0 0c-1-3 0-5 2-6m-1 3c1-3 4-3 6-3-1 3-3 4-6 3Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5h14M5 17.5h14"/>',
    fish: '<path d="M3 12c5-7 10-7 15-2l4-4v12l-4-4c-5 5-10 5-15-2Zm9-5-1-4 5 3m-4 11-1 4 5-3M8 11h.01"/>',
    chicken: '<path d="M6 15c-5-3-1-12 5-11 7 1 7 8 2 11-2 2-5 2-7 0Zm8-1 4 4m0 0c2-2 5 0 3 2-1 1-2 0-2 0s1 2-1 2c-3 0-3-3 0-4Z"/>',
    beans: '<path d="M8 3c-4 0-6 4-5 8 1 5 5 5 7 3 2-2 0-4-1-5s2-2 1-4c0-1-1-2-2-2Zm9 6c4 0 6 4 5 8-1 5-5 5-7 3-2-2 0-4 1-5s-2-2-1-4c0-1 1-2 2-2Z"/>',
    egg: '<path d="M20 14c0 5-3 8-8 8s-8-3-8-8S8 2 12 2s8 7 8 12Z"/><path d="M8 15c0 2 1 3 3 3"/>',
    tofu: '<path d="m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 6l9 5"/>',
    meat: '<path d="M15 3c-5-2-5 4-9 6-4 2-5 7-1 10 4 4 11 3 15-2 4-5 1-12-5-14Z"/><path d="M15 8c-3-1-5 1-5 4s4 4 6 2 2-5-1-6Z"/>',
    wheat: '<path d="M12 22V5m0 0 2-3m-2 8C6 10 5 6 5 4c4 0 7 2 7 6Zm0 5c-6 0-7-4-7-6 4 0 7 2 7 6Zm0 5c6 0 7-4 7-6-4 0-7 2-7 6Zm0-10c6 0 7-4 7-6-4 0-7 2-7 6Z"/>',
    milk: '<path d="M7 3h10v4l3 4v10H4V11l3-4V3Zm0 4h10M4 11h16M9 15h6m-6 3h6"/>',
    carrot: '<path d="m4 21 3-13c1-4 7-3 9 0 3 5-6 11-12 13Zm6-11 3 2m-5 2 3 2M16 6l2-4m-1 5 5-2m-8 0-1-3"/>',
    nut: '<path d="M12 2c-5 1-9 9-9 13a9 7 0 0 0 18 0c0-4-4-12-9-13Zm0 0v20m-3-14c-3 5-3 9-1 11m7-11c3 5 3 9 1 11"/>',
    heart: '<path d="M20 4c-3-2-6-1-8 2-2-3-5-4-8-2-6 5 2 12 8 17 6-5 14-12 8-17Z"/>',
    note: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8m-8 4h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
    swap: '<path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/>',
    'arrow-right': '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>',
    settings: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="var(--surface,#fff)"/><circle cx="16" cy="12" r="2" fill="var(--surface,#fff)"/><circle cx="9" cy="18" r="2" fill="var(--surface,#fff)"/>'
  };
  function ui(name, className = '') {
    const path = UI[name] || UI.plate;
    return `<svg class="ui-icon ${className}" data-icon="${name}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
  }

  // Each illustration has the same 80-unit optical box, subtle base shadow,
  // rounded outlines and soft, opaque background (also legible in dark mode).
  const INK = '#46604c';
  const tones = {sage:'#edf3e8',cream:'#f8f1e3',rose:'#f8eae3',blue:'#eaf1f1',berry:'#f0ecf5'};
  const shadow = '<ellipse cx="40" cy="66" rx="25" ry="3" fill="#345640" opacity=".09" stroke="none"/>';
  const plate = '<ellipse cx="40" cy="57" rx="29" ry="11" fill="#dfe7dc" stroke="none"/><ellipse cx="40" cy="54" rx="30" ry="11" fill="#fffdf5"/><ellipse cx="40" cy="53" rx="24" ry="7" stroke="#c5d1bf"/>';
  const steam = '<g class="icon-steam" stroke="#7e9680" opacity=".7"><path d="M29 21c-4-5 4-7 0-12"/><path d="M40 18c-4-5 4-7 0-12"/><path d="M51 21c-4-5 4-7 0-12"/></g>';
  const leaf = (x,y,rotate=0) => `<g class="icon-leaf" transform="translate(${x} ${y}) rotate(${rotate})"><path d="M0 0c-5-10 7-13 13-12C12-4 8 2 0 0Z" fill="#79a675"/><path d="m0 0 8-8" stroke="#4e7853" stroke-width="1.3"/></g>`;
  const bowl = (color='#86acaa') => `<path d="M14 39h52c-2 16-12 25-26 25S16 55 14 39Z" fill="${color}"/><path d="M24 52c4 5 10 6 17 6" stroke="#fffdf5" stroke-width="2.5" opacity=".5"/><path d="M31 64h18"/>`;
  const berry = (x,y,c='#8b80aa',r=3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/><path d="m${x-1} ${y-2} 1-.5" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
  const INNER = {};
  const TONE = {};
  function add(name,inner,tone='sage'){INNER[name]=inner;TONE[name]=tone;}
  add('rice', '<path d="M22 38c0-12 8-20 18-20s18 8 18 20" fill="#fffdf2"/><path d="m29 31 3-1m4-5 3 1m7 3 3 1m-12 7 3-1m8 0 3-1" stroke="#c4be9c"/>'+bowl()+'<ellipse cx="40" cy="39" rx="26" ry="4" fill="#fffaf0"/><path d="m24 38 4 1m7-1 3 1m7-1 4 1m6-1 3 1" stroke="#cdc3a1"/>'+leaf(47,34,12)+steam,'blue');
  add('curry', bowl('#c98569')+'<ellipse cx="40" cy="39" rx="26" ry="8" fill="#e7b25d"/><rect x="26" y="34" width="8" height="7" rx="2" fill="#fff0b8" transform="rotate(-15 30 37)"/><rect x="43" y="34" width="8" height="7" rx="2" fill="#dc8659" transform="rotate(16 47 37)"/><circle cx="37" cy="40" r="2" fill="#ae6849" stroke="none"/>'+leaf(43,30,25)+steam,'rose');
  add('beans', bowl('#9eaf80')+'<ellipse cx="40" cy="39" rx="26" ry="8" fill="#e6c591"/>'+[[23,38],[34,34],[43,40],[53,36],[32,41]].map(([x,y])=>`<path d="M${x} ${y}c-3-5 3-7 5-4 1 2-2 2-1 4 1 3-2 3-4 0Z" fill="#aa6d53" stroke-width="1.1"/>`).join('')+leaf(48,29,25)+steam,'cream');
  add('porridge', '<path d="m57 16-8 23" stroke="#829d99" stroke-width="3"/><ellipse cx="58" cy="13" rx="3" ry="6" fill="#c5d7d2" transform="rotate(20 58 13)"/>'+bowl('#8fb6a1')+'<ellipse cx="40" cy="39" rx="26" ry="8" fill="#edddba"/><path d="m20 39 3-1m9 5 3-1m10-6 3 1m7 3 3-1" stroke="#b5a982"/>'+berry(28,34)+berry(37,36,'#c77670',4)+berry(45,33)+leaf(47,33,35),'cream');
  add('noodles', '<path d="m54 10-14 25m22-21L46 39" stroke="#9c7352" stroke-width="2.4"/>'+bowl('#cb8a70')+'<ellipse cx="40" cy="39" rx="26" ry="8" fill="#ecd38e"/><path d="M21 39c4-7 7 7 12 0s7 7 12 0 7 6 12 0M28 35c4-7 8 4 13 0M39 33c0-9 6-9 7-16" stroke="#ad8243" stroke-width="1.7"/>'+leaf(50,36,35)+berry(28,38,'#c57862',2.6),'rose');
  add('soup', '<path d="M16 40H9v8h8m47-8h7v8h-8" stroke-width="2.4"/><path d="M16 38h48v16c0 8-11 12-24 12S16 62 16 54Z" fill="#c37e68"/><ellipse cx="40" cy="38" rx="24" ry="8" fill="#f0d295"/><path d="M24 55c4 4 9 5 15 5" stroke="#fff2db" stroke-width="2.5" opacity=".65"/><circle cx="29" cy="38" r="2.8" fill="#dc9266"/><circle cx="48" cy="39" r="2.5" fill="#e6b256"/>'+leaf(35,37,42)+steam,'rose');
  add('pasta', plate+'<path d="M20 48c2-17 39-19 42 0 1 11-42 11-42 0Z" fill="#ebcb7c"/><path d="M25 45c5-6 9 6 14 0s10 6 16 0M23 49c6-6 11 6 16 0s10 6 17 0M30 53c5-5 9 4 16 0M32 38c5-3 10 2 15-1" stroke="#b48b4e"/><path d="M25 43c-4-4 1-9 6-7s6 7 2 9" fill="#ce8068" stroke="none"/>'+leaf(45,35,30)+steam,'cream');
  add('fish', plate+'<path d="m53 42 12-8v19l-12-7" fill="#81aaaa"/><path d="M15 45c9-15 29-17 42-2-11 15-33 13-42 2Z" fill="#9bc0bb"/><path d="M30 34c4 5 4 14 0 19m8-17 2 4m-2 4 2 4m7-10 2 4" stroke="#5a8981"/><circle cx="23" cy="42" r="1.8" fill="#46604c" stroke="none"/><path d="m38 32 6-7 3 8" fill="#78a39c"/><g transform="translate(58 24)"><circle r="8" fill="#f1d880"/><circle r="5.5" stroke="#fff6d2"/><path d="M0-5v10M-5 0H5" stroke="#fff6d2"/></g>'+leaf(21,57,-60),'blue');
  add('chicken', plate+'<path d="m45 43 13-14 4 4-14 13" fill="#f8ecd5"/><path d="M57 29c-1-5 6-6 6-2 5-2 8 5 3 6l-4 0" fill="#fff6e5"/><path d="M22 30c9-7 26-2 29 7s-7 17-21 19c-15 2-22-16-8-26Z" fill="#d59c6b"/><path d="M25 33c5-3 9-3 13-1" stroke="#f7dab0" stroke-width="3"/><path d="m24 42 4-4m4 11 4-4m4-5 3-3" stroke="#9f684d"/>'+leaf(53,57,25),'cream');
  add('egg', plate+'<path d="M16 40c-3-8 8-17 17-13 6-10 22-3 20 5 14 1 17 17 5 20-1 8-17 11-22 5-11 7-25-3-20-10-3-2-3-5 0-7Z" fill="#fffcf0"/><ellipse cx="39" cy="41" rx="11" ry="10" fill="#eac360" stroke="#c79944"/><path d="M34 37c2-2 5-3 7-2" stroke="#fff2c6" stroke-width="3"/>'+leaf(55,51,28),'cream');
  add('tofu', plate+'<path d="m17 39 14-7 16 7v16l-16 7-14-7Z" fill="#f0e2bb"/><path d="m17 39 14 7 16-7" fill="#fff5d9"/><path d="M31 46v16" stroke="#acaa80"/><path d="m40 29 12-6 15 7v16l-15 7-12-6Z" fill="#e4d5ad"/><path d="m40 29 12 7 15-6" fill="#fff4d4"/><path d="M52 36v17" stroke="#acaa80"/><path d="m24 40 2 1m26-10 2 1m-7-3 2 1" stroke="#929d77"/>'+leaf(30,31,-20),'sage');
  add('salad', '<path d="M17 40c-8-10 2-19 10-15 2-13 17-15 21-4 10-6 21 5 16 15" fill="#86af7c"/><path d="M22 33c7 2 13 8 14 13m5-23 1 18m9-12-7 9" stroke="#567d55"/>'+bowl('#91aea2')+'<ellipse cx="40" cy="39" rx="26" ry="8" fill="#9ac08a"/><circle cx="30" cy="38" r="6" fill="#d98e75"/><path d="m28 36 2-1" stroke="#ffe9c8"/><circle cx="49" cy="38" r="6" fill="#6f9b71"/><circle cx="49" cy="38" r="3.5" fill="#dce7b8" stroke="none"/>'+leaf(42,35,20),'sage');
  add('wrap', '<path d="M25 24c9-6 27 0 31 9l-10 33-15-3-12-26Z" fill="#e9cb91"/><path d="M21 31c3 7 11 7 17 14l8 21m-15-3 7-18 16-11" stroke="#a78959"/><ellipse cx="39" cy="29" rx="18" ry="9" fill="#eef0d0" transform="rotate(16 39 29)"/><path d="M25 27c1-7 8-4 10-5 3-4 8-1 9 2 7-3 13 3 10 7" fill="#81ab73"/><circle cx="34" cy="29" r="4" fill="#d58a73"/><circle cx="46" cy="31" r="4" fill="#d58a73"/><path d="m36 51 5 3m-7 0 4 2" stroke="#bf9f67"/>','cream');
  add('pancakes', plate+'<g fill="#deb577"><path d="M17 45h46v7c0 10-46 10-46 0Z"/><path d="M17 37h46v8c0 10-46 10-46 0Z"/><path d="M17 30h46v8c0 10-46 10-46 0Z"/></g><ellipse cx="40" cy="30" rx="23" ry="8" fill="#efce8e"/><path d="M27 26c2-5 24-4 26 2 2 5-7 5-8 9-1 6-7 4-8 0 0-3-13-6-10-11Z" fill="#c89458" stroke="none"/><path d="m34 22 10-2 4 6-11 3Z" fill="#f6df9b" stroke="#bea46a"/>'+berry(56,29)+berry(24,27,'#bb7778',3),'cream');
  add('toast', '<path d="M27 56V24c-7-6 0-14 12-14 12 0 20 7 15 13v31Z" fill="#d8ad77" transform="rotate(13 41 35)"/><path d="M19 65V35c-7-4-5-16 6-17 8-5 20-3 25 1 10 1 12 12 5 16v30Z" fill="#d1a571"/><path d="M24 60V34c-6-4-5-10 3-12 7-4 16-2 20 2 8 1 9 8 3 10v26Z" fill="#f2deb1" stroke="#b88d5e"/><path d="m29 37 2 1m11-8 2 1m-8 22 2 1m7-8 2 1m-15 0 2 1" stroke="#c2a67a"/><rect x="30" y="38" width="15" height="10" rx="2" transform="rotate(-10 37 43)" fill="#f2d389" stroke="#c7af75"/>','cream');
  add('flatbread', '<ellipse cx="40" cy="58" rx="29" ry="9" fill="#cfaa78"/><ellipse cx="40" cy="51" rx="29" ry="12" fill="#e5c393"/><ellipse cx="40" cy="40" rx="27" ry="16" fill="#efdab0"/>'+[[25,36,2.2],[39,29,2.8],[51,37,2.6],[44,47,2.2],[27,46,1.8],[34,40,1.3],[53,46,1.7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#c49668" stroke="none"/>`).join('')+steam,'cream');
  add('burger', '<path d="M15 33c2-29 48-29 50 0Z" fill="#e2b477"/><path d="m28 23 2 1m9-6 2 1m9 5 2-1m-19 5 2-1" stroke="#fff1cf" stroke-width="2"/><path d="M14 38c6-6 8 5 15 0s9 5 15 0 12 6 22 0" stroke="#7da778" stroke-width="5"/><rect x="14" y="41" width="52" height="9" rx="4" fill="#a2775d"/><path d="m20 41 14 9 12-9" fill="#eac66b"/><path d="M15 53h50v5c0 12-50 12-50 0Z" fill="#ddb079"/>','cream');
  add('yogurt', '<path d="M21 31h38l-5 31c-1 5-27 5-28 0Z" fill="#faf9ed"/><path d="m23 43 34 0-2 15H25Z" fill="#bdcfd4" stroke="none"/><path d="M35 51c-3-5-8-2-5 2l5 5 5-5c3-4-2-7-5-2Z" fill="#fffdf4" stroke="none"/><ellipse cx="40" cy="30" rx="21" ry="7" fill="#fffdf4"/>'+berry(31,27,'#be7c84',4)+berry(42,25,'#8980aa',4)+berry(50,28,'#be7c84',3.5)+leaf(43,23,20),'berry');
  add('meat', plate+'<path d="M19 40c2-10 11-15 25-13 16 2 23 19 13 29-8 7-38 1-40-6-1-4 0-8 2-10Z" fill="#c58a76"/><path d="M24 40c4-8 11-9 18-8 13 2 17 12 12 19-7 5-26 1-30-4Z" fill="#daab92" stroke="#ab7562"/><path d="m28 40 17 6m-10-9 15 5m-23 4 14 5" stroke="#a2755b" stroke-width="2"/>'+leaf(19,56,-40),'rose');
  add('sandwich', '<path d="m14 53 30-28 23 28-31 15Z" fill="#b99465"/><path d="m14 49 30-28 23 28-31 15Z" fill="#7fa374"/><path d="m14 44 30-28 23 28-31 15Z" fill="#d78b70"/><path d="m14 39 30-25 23 25-31 15Z" fill="#f1deb1"/><path d="m14 39 22 15 31-15m-25-14 13 14-18 9" stroke="#bc996b"/><path d="m38 31 2 1m-12 7 2 1m13 2 2 1" stroke="#c6b087"/>','cream');
  add('milk', '<path d="M24 20h32l-4 43c0 6-24 6-24 0Z" fill="#eff6f2"/><path d="m26 35 2 27c0 5 24 5 24 0l2-27Z" fill="#fffdf2" stroke="none"/><ellipse cx="40" cy="35" rx="14" ry="4" fill="#fffdf2" stroke="#c9d8cc"/><ellipse cx="40" cy="20" rx="16" ry="5" fill="#e8f0ec"/><path d="m31 29 2 27" stroke="#fff" stroke-width="2.8"/>','blue');
  add('apple', '<path d="M39 28c-13-13-31 2-25 17 4 15 15 26 25 17 12 9 25-7 28-21 3-15-16-23-28-13Z" fill="#d4907e"/><path d="M40 28c-2-7 0-12 5-17" stroke="#7f7150" stroke-width="2.2"/>'+leaf(44,20,15)+'<path d="M25 32c-5 2-7 6-7 11" stroke="#f9d5bf" stroke-width="3"/>','rose');
  add('pear', '<path d="M39 18c-9 0-8 13-14 19-15 16-11 29 14 30 23 0 30-14 14-30-6-6-4-19-14-19Z" fill="#bcc78b"/><path d="M39 18c0-6 2-9 5-12" stroke="#7f7150" stroke-width="2.2"/>'+leaf(43,17,35)+'<path d="M24 48c-3 5-1 9 4 12" stroke="#eef0c6" stroke-width="3"/><g fill="#8d9d66" stroke="none"><circle cx="45" cy="51" r="1"/><circle cx="40" cy="57" r="1"/><circle cx="49" cy="58" r="1"/></g>','sage');
  add('orange', '<circle cx="32" cy="42" r="22" fill="#e6b276"/><path d="M19 35c2-5 5-7 9-8" stroke="#f9dab0" stroke-width="3"/>'+leaf(37,24,10)+'<path d="M38 40h31c0 21-31 21-31 0Z" fill="#efc486"/><path d="M41 42h25c-2 16-23 16-25 0Z" fill="#f8d99e" stroke="#fff0d0"/><path d="m53 42-8 9m8-9v13m0-13 8 9" stroke="#fff6e2"/>','cream');
  add('banana', '<path d="M17 26c2 23 27 36 48 15-10 27-47 28-55 1-2-6-1-11 1-15Z" fill="#ebcf81"/><path d="m11 27-2-7 6-1 2 7" fill="#baaa73"/><path d="M17 37c7 23 30 22 40 13" stroke="#c4a35c"/><path d="M62 43 66 40" stroke-width="3"/>'+leaf(46,30,0),'cream');
  add('berries', '<path d="M17 52h48c-4 11-13 15-24 15S21 63 17 52Z" fill="#d4d8e4"/>'+[[26,43,8,'#968bb5'],[40,48,9,'#827da6'],[56,43,8,'#a180a3'],[32,30,8,'#a37c96'],[47,32,9,'#8d85ae']].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="m${x-3} ${y-3} 3-1" stroke="#e0cde0" stroke-width="2"/>`).join('')+leaf(44,20,15),'berry');
  add('strawberry', '<path d="M19 30c-4 13 13 36 22 37s25-25 21-37c-4-12-37-11-43 0Z" fill="#cf8b83"/><path d="m22 25 7-9 10 7 7-8 4 10 10-3-5 11-13-5-10 5-10-8Z" fill="#84a377"/><path d="m29 39 1 2m10-6 1 2m12 3 1 2m-17 2 1 2m10 4 1 2m-7 4 1 2" stroke="#f7ddad" stroke-width="2"/>','rose');
  add('kiwi', '<ellipse cx="29" cy="42" rx="18" ry="24" fill="#ab9774" transform="rotate(-18 29 42)"/><circle cx="49" cy="47" r="21" fill="#a6bb7b"/><circle cx="49" cy="47" r="16" fill="#c6d699" stroke="#e7eac3"/><ellipse cx="49" cy="47" rx="5" ry="7" fill="#fff4d6" stroke="none"/>'+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<ellipse cx="${(49+10*Math.cos(a)).toFixed(2)}" cy="${(47+11*Math.sin(a)).toFixed(2)}" rx=".9" ry="1.3" fill="#647953" stroke="none"/>`;}).join(''),'sage');
  add('melon', '<path d="M11 33h59c0 38-59 38-59 0Z" fill="#88a884"/><path d="M15 33h51c-1 31-50 31-51 0Z" fill="#ebdebc" stroke="none"/><path d="M19 33h43c-2 25-40 25-43 0Z" fill="#d99486" stroke="none"/><path d="m28 39 1 3m11-1v3m11-5-1 3" stroke="#71564b" stroke-width="2.2"/>','rose');
  add('pineapple', '<path d="M29 27c-5-5-6-12-3-16 7 1 11 7 12 13-2-7 1-15 6-18 5 5 5 12 0 19 4-6 12-9 17-6-1 8-9 10-14 11" fill="#81a67c"/><rect x="22" y="26" width="35" height="42" rx="16" fill="#e6c88b"/><path d="m27 34 26 22m-30-11 21 21m-9-39 21 18m-31 11 26-23m-27 13 20-18m-9 38 22-21" stroke="#b79e68"/>','cream');
  add('avocado', '<path d="M40 10c-10 0-10 13-20 28-15 26 11 35 21 33 25-1 26-20 14-35-6-8-6-26-15-26Z" fill="#739a70"/><path d="M40 18c-7 0-7 14-15 24-10 18 6 24 16 23 19-1 21-14 10-27-5-6-4-20-11-20Z" fill="#d2ddaa" stroke="#a3b77e"/><circle cx="40" cy="49" r="11" fill="#b48b67" stroke="#856e53"/><path d="M34 46c1-3 3-4 6-4" stroke="#d6b793" stroke-width="2"/>','sage');
  add('mango', '<path d="M45 20c-16-4-34 11-31 26 3 14 18 22 31 17 20-7 20-38 0-43Z" fill="#e7bf7c"/><path d="M24 38c2-6 7-10 13-11" stroke="#f5dfac" stroke-width="3"/>'+leaf(47,22,25)+'<path d="M39 42c12-14 29-7 30 7-3 13-19 19-30-7Z" fill="#f1cd8b"/><path d="m45 41 14 15m-6-17 11 11m-21-3 17-8m-10 16 16-8" stroke="#c49f60"/>','cream');
  add('stonefruit', '<path d="M39 26c-14-11-31 5-25 22 7 17 15 22 26 15 11 7 26-7 26-23 0-17-18-22-27-14Z" fill="#b79ab2"/><path d="M40 27c-7 12-7 25-2 35" stroke="#8c7996"/>'+leaf(42,25,5)+'<path d="M23 33c-4 3-5 7-5 11" stroke="#dfc6d8" stroke-width="3"/>','berry');

  function food(name) {
    const key = INNER[name] ? name : 'rice';
    return `<svg class="food-icon" data-food="${key}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="40" cy="40" r="38" fill="${tones[TONE[key]]}" stroke="none"/>${shadow}<g class="food-illustration">${INNER[key]}</g></svg>`;
  }
  const fruitRules = [
    [/pineapple/,'pineapple'],[/strawberr/,'strawberry'],[/watermelon|melon/,'melon'],
    [/grapefruit|mandarin|clementine|orange/,'orange'],[/kiwi/,'kiwi'],[/banana/,'banana'],
    [/avocado/,'avocado'],[/pear\b|pears/,'pear'],[/mango|papaya|pawpaw/,'mango'],
    [/blueberr|raspberr|blackberr|berr|grape|cherr/,'berries'],[/plum|peach|nectarine|passion/,'stonefruit'],
    [/apple|guava|feijoa|persimmon/,'apple']
  ];
  const mealRules = [
    [/burger|\bbuns?\b/,'burger'],
    [/sandwich|panini|toastie/,'sandwich'],
    [/taco|wrap|burrito|fajita|quesadilla|enchilada|rolex|shawarma|nachos|lettuce cups|san choy/,'wrap'],
    [/pancake|waffle|crepe|chilla|dosa|fritter|zucchini slice|patties|fishcake|fish cakes/,'pancakes'],
    [/noodle|\bpho\b|pad thai/,'noodles'],
    [/pasta|spaghetti|macaroni|lasagne|cannelloni|shells|bolognese/,'pasta'],
    [/soup|stew|chili|chilli|chowder|casserole|cazuela|tagine|sundubu|goulash|ajiaco|locro|caldo|moqueca|sudado|stroganoff/,'soup'],
    [/salad/,'salad'],
    [/fish|cod\b|tilapia|pollock|salmon|trout|sardine|mackerel|hake|haddock|plaice|bream|halibut|catfish|snapper|corvina|barramundi|flathead|hoki|pomfret|saury|herring|tuna|ceviche|pilchard|omena/,'fish'],
    [/chicken|turkey|pollo/,'chicken'],
    [/porridge|congee|\bjuk\b|oatmeal|muesli|\boats?\b|granola|cereal|smoothie|poha|upma|wheat biscuits|idli/,'porridge'],
    [/egg|omelette|omelet|frittata|shakshuka|spanish tortilla|huevos|perico|quiche/,'egg'],
    [/tofu|soya|mapo|paneer|halloumi/,'tofu'],
    [/dal|lentil|bean|chickpea|chana|rajma|mung|moong|sambar|khichdi|khichuri|githeri|misir|shiro|ndengu|feijão|ful medames|moi moi|falafel|split-pea/,'beans'],
    [/yogurt|skyr|cottage cheese|parfait|quark/,'yogurt'],
    [/roti|chapati|paratha|arepa|pitta|injera|tortilla|flatbread/,'flatbread'],
    [/toast|bread|roll|crispbread|muffin|crumpet|rye/,'toast'],
    [/beef|lamb|goat|steak|meat|nyama|kebab|satay|souvlaki|suya|pot roast|bulgogi/,'meat'],
    [/curry|masala|tikka|maafe|yassa|wat\b|adobo|biryani|jollof|pilaf|bibimbap|kimbap|saltado|picadillo/,'curry'],
    [/rice|ugali|pap\b|fufu|yam|cassava|plantain|quinoa|couscous|bulgur|barley|potato|kumara|taro/,'rice'],
    [/milk/,'milk']
  ];
  function foodKey(text, slot) {
    const full = String(text || '').toLowerCase();
    // Classify the main dish, not a side listed after the first comma.
    const main = full.split(',')[0];
    if (slot === 'Snack') {
      // Resolve the first named fruit; "pineapple" must not match "apple".
      let best = null;
      for (const [re,key] of fruitRules) {
        const match = re.exec(main);
        if (match && (!best || match.index < best.index)) best = {key,index:match.index};
      }
      if (best && !/^(?:plain )?yogurt|^milk|^hummus|sandwich/.test(main)) return best.key;
    }
    for (const [re,key] of mealRules) if (re.test(main)) return key;
    for (const [re,key] of fruitRules) if (re.test(main)) return key;
    return slot === 'Breakfast' ? 'porridge' : 'rice';
  }
  const meal = (text,slot) => food(foodKey(text,slot));
  const protein = code => `<span class="protein-icon" style="color:var(--c-${code},var(--accent))">${ui(({W:'fish',O:'fish',C:'chicken',P:'beans',T:'tofu',E:'egg',R:'meat',K:'leaf'})[code] || 'plate')}</span>`;
  function scene(menu) {
    // Reuse the current meals rather than display one unrelated generic dish.
    const choices = [foodKey(menu[1],'Lunch'),foodKey(menu[2],'Dinner'),foodKey(menu[3],'Snack')];
    const dish = (name,x,y,size,cls) => `<g class="sc-dish ${cls}"><g transform="translate(${x} ${y}) scale(${size/80})">${INNER[name]}</g></g>`;
    return `<svg class="table-scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 128" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M0 96C154 76 269 112 403 97s244-14 357 1v40H0Z" fill="var(--sunk)" stroke="none"/><g class="sc-herb"><path d="M79 103c13-36 28-53 55-67" stroke="#83a080" stroke-width="2.5"/><g fill="#a9bd92" stroke="none"><path d="M95 75c-21-2-27-14-23-26 17 1 26 15 23 26ZM110 57c-18-8-19-23-12-31 14 6 17 20 12 31ZM96 86c5-17 21-19 30-15-4 14-17 19-30 15ZM115 64c5-16 20-20 30-14-5 13-17 17-30 14Z"/></g></g><ellipse cx="291" cy="105" rx="83" ry="9" fill="#46604c" opacity=".07" stroke="none"/><ellipse cx="469" cy="105" rx="66" ry="8" fill="#46604c" opacity=".07" stroke="none"/>${dish(choices[0],223,12,110,'sc-d1')}${dish(choices[1],409,22,99,'sc-d2')}${dish('milk',542,27,85,'sc-milk')}${dish(choices[2],642,32,82,'sc-fruit')}<g class="sc-steam" stroke="#9fb39a" stroke-width="2"><path d="M262 16c-3-4 3-7 0-11"/><path d="M278 13c-3-4 3-7 0-11"/><path d="M294 16c-3-4 3-7 0-11"/><path d="M446 24c-3-4 3-7 0-11"/><path d="M461 21c-3-4 3-7 0-11"/><path d="M476 24c-3-4 3-7 0-11"/></g><g class="sc-bubbles" fill="#ffffff" stroke="none"><circle cx="576" cy="92" r="2"/><circle cx="585" cy="94" r="1.6"/><circle cx="593" cy="91" r="1.8"/></g><path class="sc-fork" d="M190 53v51m-7-51v14c0 9 14 9 14 0V53" stroke="#81967f" stroke-width="2.5"/><path class="sc-knife" d="M360 52v52m0-52c-11 8-11 27 0 29" stroke="#81967f" stroke-width="2.5"/><path d="M161 114h57m342 0h42" stroke="#b1bfaa"/></svg>`;
  }
  global.FamilyMenuIcons = Object.freeze({ui,food,meal,foodKey,protein,scene,names:Object.keys(INNER),uiNames:Object.keys(UI)});
})(window);
