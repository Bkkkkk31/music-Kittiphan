const genres = [
  { id: 'home', label: 'หน้าหลัก', icon: '⌂', title: 'ยินดีต้อนรับสู่โลกแห่งเสียงเพลง', sub: 'ค้นพบเรื่องราว เสน่ห์ และจังหวะของดนตรีหลากหลายแนว', img: 'photo-1516280440614-37939bbacd81', intro: 'เว็บไซต์นี้รวบรวมข้อมูลและแนะนำแนวเพลงหลากหลายประเภท ตั้งแต่เพลงป๊อป ร็อก ฮิปฮอป ไปจนถึงเพลงคลาสสิกและแนวเพลงอื่น ๆ เลือกแนวเพลงจากเมนูเพื่อเริ่มสำรวจโลกดนตรี', facts: ['เรียนรู้ลักษณะและเอกลักษณ์ของแต่ละแนวเพลง', 'สำรวจเสียงดนตรีและวัฒนธรรมที่แตกต่าง'] },
  { id: 'page1', label: 'ป๊อป', icon: '♫', title: 'เพลงป๊อป (Pop)', img: 'photo-1493225457124-a3eb161ffa5f', intro: 'เพลงป๊อปเป็นดนตรีที่ได้รับความนิยมในวงกว้าง มีทำนองติดหู โครงสร้างเพลงเข้าใจง่าย และมักสะท้อนกระแสสังคมร่วมสมัย', facts: ['ทำนองจำง่ายและมีจังหวะหลากหลาย', 'นิยมใช้เสียงร้องและเครื่องดนตรีร่วมสมัย'] },
  { id: 'page2', label: 'บลูส์', icon: '♬', title: 'เพลงบลูส์ (Blues)', img: 'photo-1511192336575-5a79af67a629', intro: 'บลูส์เป็นแนวดนตรีที่มีรากฐานจากชุมชนชาวแอฟริกันอเมริกัน เน้นการถ่ายทอดอารมณ์ ความรู้สึก และเรื่องราวผ่านเสียงร้องกับเครื่องดนตรี', facts: ['นิยมใช้กีตาร์และการร้องที่สื่ออารมณ์', 'มีรูปแบบจังหวะและโครงสร้างที่เป็นเอกลักษณ์'] },
  { id: 'page3', label: 'ร็อก', icon: '⚡', title: 'เพลงร็อก (Rock)', img: 'photo-1501386761578-eac5c94b800a', intro: 'ดนตรีร็อกโดดเด่นด้วยเสียงกีตาร์ เบส กลอง และพลังของการแสดง มีพัฒนาการแตกแขนงเป็นหลายสไตล์ตั้งแต่ร็อกคลาสสิกจนถึงร็อกสมัยใหม่', facts: ['วงดนตรีมักประกอบด้วยกีตาร์ เบส และกลอง', 'มีจังหวะและพลังในการแสดงที่โดดเด่น'] },
  { id: 'page4', label: 'โฟล์ค', icon: '🎸', title: 'เพลงโฟล์ค (Folk)', img: 'photo-1510915361894-db8b60106cb1', intro: 'เพลงโฟล์คมักเล่าเรื่องชีวิต ความเชื่อ ประเพณี และประสบการณ์ของผู้คน ใช้เครื่องดนตรีที่เรียบง่ายและมีความใกล้ชิดกับผู้ฟัง', facts: ['เนื้อเพลงมักเล่าเรื่องและสื่อความหมาย', 'ใช้เครื่องดนตรีอะคูสติกเป็นหลักในหลายรูปแบบ'] },
  { id: 'page5', label: 'ฮิปฮอป', icon: '🎤', title: 'เพลงฮิปฮอป (Hip-Hop)', img: 'photo-1524368535928-5b5e00ddc76b', intro: 'ฮิปฮอปเป็นวัฒนธรรมและแนวดนตรีที่ประกอบด้วยการแร็ป บีต การเต้น และศิลปะ มีต้นกำเนิดในชุมชนเมืองและพัฒนาสู่ระดับโลก', facts: ['เน้นจังหวะ บีต และการใช้คำอย่างมีลีลา', 'เกี่ยวข้องกับวัฒนธรรมการเต้นและศิลปะกราฟฟิตี้'] },
  { id: 'page6', label: 'ซิลก์ (Silk)', icon: '♪', title: 'ซิลก์ / เพลงนุ่มนวล (Silk)', img: 'photo-1519682337058-a94d519337bc', intro: 'หน้าแนวเพลงซิลก์ตามรายการเดิมของเว็บไซต์ นำเสนอเพลงบรรยากาศนุ่มนวลและผ่อนคลาย โดยคำเรียกนี้อาจใช้แตกต่างกันในแต่ละบริบท', facts: ['เหมาะกับบรรยากาศผ่อนคลาย', 'สามารถจัดเพลย์ลิสต์ตามอารมณ์และบรรยากาศ'] },
  { id: 'page7', label: 'คลาสสิก', icon: '🎼', title: 'เพลงคลาสสิก (Classical)', img: 'photo-1507838153414-b4b713384a76', intro: 'ดนตรีคลาสสิกมีประวัติศาสตร์ยาวนาน โดดเด่นด้วยการเรียบเรียงดนตรีอย่างละเอียดและการใช้เครื่องดนตรีวงออร์เคสตรา รวมถึงผลงานสำหรับเครื่องดนตรีเดี่ยว', facts: ['มีรูปแบบการประพันธ์ที่หลากหลาย', 'นิยมใช้เครื่องดนตรีวงออร์เคสตราและเครื่องดนตรีเดี่ยว'] },
  { id: 'page8', label: 'ลูกทุ่ง', icon: '🌾', title: 'เพลงลูกทุ่ง', img: 'photo-1506157786151-b8491531f063', intro: 'เพลงลูกทุ่งเป็นแนวดนตรีไทยที่สะท้อนวิถีชีวิต ความรัก ความคิดถึง และเรื่องราวของผู้คน มักมีเอกลักษณ์ด้านเสียงร้องและสำเนียง', facts: ['เนื้อเพลงมักเล่าเรื่องชีวิตและสังคม', 'มีการผสมผสานเครื่องดนตรีไทยและสากล'] },
  { id: 'page9', label: 'ลาติน', icon: '💃', title: 'เพลงลาติน (Latin)', img: 'photo-1514525253161-7a46d19cd819', intro: 'ดนตรีลาตินประกอบด้วยแนวดนตรีหลากหลายจากภูมิภาคละตินอเมริกา มีจังหวะโดดเด่นและการผสมผสานเครื่องดนตรีกับวัฒนธรรม', facts: ['มีจังหวะเต้นที่หลากหลาย', 'พบการผสมผสานเครื่องดนตรีและวัฒนธรรมหลายภูมิภาค'] },
  { id: 'page10', label: 'นิวเอจ', icon: '☯', title: 'เพลงนิวเอจ (New Age)', img: 'photo-1470252649378-9c29740c9fa8', intro: 'ดนตรีนิวเอจเน้นบรรยากาศสงบ เสียงสังเคราะห์ เสียงธรรมชาติ และการสร้างพื้นที่ทางเสียงเพื่อการพักผ่อนหรือทำสมาธิ', facts: ['มักใช้เสียงบรรยากาศและเครื่องดนตรีสังเคราะห์', 'นิยมฟังเพื่อพักผ่อนและสร้างสมาธิ'] },
  { id: 'page11', label: 'สกา', icon: '▦', title: 'เพลงสกา (Ska)', img: 'photo-1459749411175-04bf5292ceea', intro: 'สกาเป็นแนวดนตรีที่เกิดในจาเมกา มีจังหวะเด่นจากการเน้นจังหวะยกและมักผสมผสานเครื่องเป่ากับวงดนตรี', facts: ['จังหวะมีเอกลักษณ์และสนุกสนาน', 'มักมีเครื่องเป่าร่วมกับกีตาร์ เบส และกลอง'] },
  { id: 'page12', label: 'เร็กเก้', icon: '☀', title: 'เพลงเร็กเก้ (Reggae)', img: 'photo-1521337581100-8a2e2f9f3f6a', intro: 'เร็กเก้เป็นแนวดนตรีจากจาเมกา มีจังหวะที่โดดเด่น เนื้อหาอาจเกี่ยวข้องกับชีวิต สังคม ความรัก และความหวัง', facts: ['มีจังหวะกีตาร์และเบสที่เป็นเอกลักษณ์', 'เชื่อมโยงกับวัฒนธรรมดนตรีจาเมกา'] },
  { id: 'page13', label: 'พังก์', icon: '✦', title: 'เพลงพังก์ (Punk)', img: 'photo-1498038432885-52e9c5a5e1f1', intro: 'พังก์เป็นแนวดนตรีที่มีพลังและความตรงไปตรงมา เกิดขึ้นพร้อมวัฒนธรรมที่ให้ความสำคัญกับการแสดงออกและความเป็นอิสระ', facts: ['เพลงมักมีโครงสร้างกระชับและพลังสูง', 'วัฒนธรรมพังก์เน้นการแสดงออกอย่างอิสระ'] },
  { id: 'page14', label: 'เพลงเพื่อชีวิต', icon: '🌻', title: 'เพลงเพื่อชีวิต', img: 'photo-1516450360452-9312f5e86fc7', intro: 'เพลงเพื่อชีวิตเป็นแนวดนตรีที่สะท้อนเรื่องราวของผู้คน สังคม ความหวัง และการเปลี่ยนแปลง โดยเนื้อเพลงมักมีความหมายและมุมมองต่อชีวิต', facts: ['เนื้อหาเกี่ยวข้องกับชีวิตและสังคม', 'ผสมผสานรูปแบบดนตรีหลายแนว'] },
  { id: 'www', label: 'เว็บไซต์ที่เกี่ยวข้อง', icon: '↗', title: 'เว็บไซต์ที่เกี่ยวข้องกับดนตรี', intro: 'แหล่งเรียนรู้และค้นคว้าเกี่ยวกับเพลง ศิลปิน ประวัติดนตรี และการฟังเพลงออนไลน์', facts: ['ค้นหาข้อมูลเพิ่มเติมจากเว็บไซต์และแหล่งความรู้ที่เชื่อถือได้', 'ใช้คำค้นเกี่ยวกับแนวเพลง ศิลปิน และประวัติของดนตรี'], links: [['AllMusic', 'https://www.allmusic.com/'], ['MusicBrainz', 'https://musicbrainz.org/'], ['Bandcamp', 'https://bandcamp.com/']] },
  { id: 'page15', label: 'ผู้จัดทำ', icon: '♙', title: 'ผู้จัดทำเว็บไซต์', intro: 'เว็บไซต์แนะนำแนวเพลง Music Explorer', maker: true }
];

/* Music Explorer — original glass-inspired visual system. All source genre data is retained. */
const $ = id => document.getElementById(id);
const paths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  note: '<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="5.5" cy="18.5" rx="3.5" ry="2.5"/><ellipse cx="17.5" cy="16.5" rx="3.5" ry="2.5"/>',
  blues: '<path d="M8 5v11m8-13v11M8 6l8-3"/><ellipse cx="5" cy="17" rx="3" ry="2"/><ellipse cx="13" cy="15" rx="3" ry="2"/><path d="m20 8 1 3-3 1"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  guitar: '<path d="m15 7 5-5 2 2-5 5M15 7l3 3-3 3c1.6 3.6-.3 7.8-4.8 8.6C5.4 22.4 2 19 2.6 14.3 3.2 10 7.5 7.9 11 9.6z"/><circle cx="9" cy="15" r="2"/><path d="m13 11 2 2"/>',
  mic: '<rect x="9" y="2.5" width="6" height="13" rx="3"/><path d="M5.5 11v1a6.5 6.5 0 0 0 13 0v-1M12 18.5V22m-4 0h8"/>',
  waves: '<path d="M2 9c3-5 7-5 10 0s7 5 10 0M2 15c3-5 7-5 10 0s7 5 10 0"/>',
  piano: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 3v18m4-18v18m4-18v18M6 3v10m8-10v10m4-10v10"/>',
  leaf: '<path d="M20 4c-1 11-7 16-14 14C1 6 11 4 20 4ZM4 21 16 9M9 16l-1-5m5 1h5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>',
  moon: '<path d="M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15z"/><path d="M17 3v4m-2-2h4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  spark: '<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/>',
  heart: '<path d="M20.8 5.5a5.3 5.3 0 0 0-7.4 0L12 7l-1.4-1.5a5.3 5.3 0 0 0-7.4 7.6L12 22l8.8-8.9a5.3 5.3 0 0 0 0-7.6z"/>',
  link: '<path d="M14 3h7v7m0-7-11 11M10 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  headphones: '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m3 17 5-5 4 4 3-3 6 6"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  sound: '<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.note) + '</svg>';
const icons = ['home', 'note', 'blues', 'bolt', 'guitar', 'mic', 'waves', 'piano', 'leaf', 'globe', 'moon', 'grid', 'sun', 'spark', 'heart', 'link', 'user'];
const themes = ['#acebfa', '#d9b0ff', '#94c7fb', '#ffad9d', '#efc98e', '#c4bdfb', '#b6e5e7', '#e3d4b5', '#f0c184', '#ffafc1', '#a4cbec', '#f0e2a0', '#9de2b5', '#d0b2fa', '#bdcda3', '#b3e1f4', '#c1d7fa'];
const menu = $('menu'), content = $('content'), app = $('app'), sidebar = $('sidebar'), search = $('search');
let current = genres[0], collapsed = false, spin = 0;
let navTrack = null, navGlider = null, navActions = null, gliderSurface = null, pillAnimation = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobile = window.matchMedia('(max-width: 700px)');
const groups = [{ label: 'เมนูหลัก', items: genres.slice(0, 1) }, { label: 'แนวเพลง / GENRES', items: genres.slice(1, 15) }, { label: 'เพิ่มเติม', items: genres.slice(15) }];
const artSvg = '<svg class="photo-lines" viewBox="0 0 600 270" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" opacity=".26"><path d="M0 45H600M0 90H600M0 135H600M0 180H600M0 225H600"/><circle cx="300" cy="135" r="125"/><circle cx="300" cy="135" r="103"/></g><g stroke="currentColor" stroke-width="3" stroke-linecap="round">' + Array.from({ length: 45 }, (_, i) => { let x = 18 + i * 12.8, h = 8 + Math.abs(Math.sin(i * .68) * Math.cos(i * .19)) * 90; return '<path d="M' + x + ' ' + (135 - h) + 'v' + (h * 2) + '" opacity="' + (.4 + .6 * Math.sin(i / 45 * Math.PI)).toFixed(2) + '"/>'; }).join('') + '</g></svg>';
function setMobileOpen(open) {
  sidebar.classList.toggle('open', open);
  $('scrim').hidden = !open;
  $('toggle').setAttribute('aria-expanded', String(open));
}
function pulseGlider(expanding = false) {
  if (reducedMotion.matches || !gliderSurface || !navGlider.classList.contains('visible') || typeof gliderSurface.animate !== 'function') return;
  if (pillAnimation) pillAnimation.cancel();
  pillAnimation = gliderSurface.animate(expanding ? [
    { transform: 'scaleX(.91) scaleY(.97)', offset: 0 },
    { transform: 'scaleX(1.015) scaleY(1.06)', offset: .62 },
    { transform: 'scaleX(1) scaleY(1)', offset: 1 }
  ] : [
    { transform: 'scaleY(.88) scaleX(.98)', offset: 0 },
    { transform: 'scaleY(1.085) scaleX(1.008)', offset: .44 },
    { transform: 'scaleY(.98) scaleX(1)', offset: .78 },
    { transform: 'scaleY(1) scaleX(1)', offset: 1 }
  ], { duration: expanding ? 430 : 390, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'none' });
}
function syncGlider(animate = false) {
  if (!navTrack || !navGlider) return;
  const selected = navTrack.querySelector('.nav-link.active');
  if (!selected) { navGlider.classList.remove('visible'); navActions.classList.remove('visible'); return; }
  if (!animate) { navGlider.classList.add('instant'); navActions.classList.add('instant'); }
  navTrack.style.setProperty('--selection-y', selected.offsetTop + 'px');
  navGlider.classList.add('visible'); navActions.classList.add('visible');
  navTrack.classList.add('glider-ready');
  if (!animate) {
    // Commit the initial position before enabling transitions (no animation loop).
    void navGlider.offsetWidth;
    navGlider.classList.remove('instant'); navActions.classList.remove('instant');
  } else pulseGlider();
}
function setCollapsed(value) {
  const next = value && !mobile.matches;
  if (next === collapsed) return;
  collapsed = next;
  app.classList.toggle('collapsed', collapsed);
  $('collapse').setAttribute('aria-expanded', String(!collapsed));
  $('collapse').setAttribute('aria-label', collapsed ? 'ขยายเมนู' : 'ย่อเมนู');
  search.tabIndex = collapsed ? -1 : 0;
  $('brandHome').setAttribute('aria-label', collapsed ? 'ขยายเมนู' : 'กลับหน้าหลัก');
  if (collapsed && search.value) { search.value = ''; renderMenu(); }
  // The row geometry is identical in both modes. Only the width changes.
  if (!reducedMotion.matches && !collapsed) {
    sidebar.classList.remove('glass-flash');
    void sidebar.offsetWidth;
    sidebar.classList.add('glass-flash');
    pulseGlider(true);
  }
}
function renderMenu() {
  const query = search.value.trim().toLocaleLowerCase();
  if (pillAnimation) { pillAnimation.cancel(); pillAnimation = null; }
  menu.replaceChildren();
  navTrack = document.createElement('div'); navTrack.className = 'nav-track';
  navGlider = document.createElement('div'); navGlider.className = 'nav-glider instant'; navGlider.setAttribute('aria-hidden', 'true');
  gliderSurface = document.createElement('div'); gliderSurface.className = 'nav-glider-surface'; navGlider.appendChild(gliderSurface);
  navTrack.appendChild(navGlider);
  navActions = document.createElement('div'); navActions.className = 'nav-actions instant';
  navActions.innerHTML = '<button type="button" class="act" data-act="shuffle" aria-label="สุ่มแนวเพลง" title="สุ่ม">' + icon('shuffle') + '</button><button type="button" class="act" data-act="next" aria-label="แนวถัดไป" title="ถัดไป">' + icon('next') + '</button>';
  navActions.addEventListener('click', e => { const a = e.target.closest('.act'); if (a) (a.dataset.act === 'next' ? goNext : goRandom)(); });
  navTrack.appendChild(navActions);
  let n = 0;
  let count = 0;
  groups.forEach(group => {
    const matches = group.items.filter(item => [item.label, item.title, item.id].some(v => v.toLocaleLowerCase().includes(query)));
    if (!matches.length) return;
    count += matches.length;
    const section = document.createElement('div'); section.className = 'nav-group';
    const label = document.createElement('div'); label.className = 'nav-label'; label.textContent = group.label; section.appendChild(label);
    matches.forEach(item => {
      const b = document.createElement('button'), idx = genres.indexOf(item);
      b.type = 'button'; b.className = 'nav-link'; b.style.setProperty('--i', n++); b.dataset.id = item.id; b.title = item.label;
      b.setAttribute('aria-label', item.label); b.setAttribute('aria-current', item === current ? 'page' : 'false');
      b.classList.toggle('active', item === current);
      b.innerHTML = '<span class="symbol">' + icon(icons[idx]) + '</span><span class="nav-text">' + item.label + '</span><span class="nav-indicator" aria-hidden="true"></span>';
      b.addEventListener('click', () => render(item)); section.appendChild(b);
    });
    navTrack.appendChild(section);
  });
  if (!count) { const empty = document.createElement('div'); empty.className = 'nav-empty'; empty.textContent = 'ไม่พบแนวเพลงที่ค้นหา'; navTrack.appendChild(empty); }
  menu.appendChild(navTrack);
  syncGlider(false);
}
function goNext() { render(genres[(genres.indexOf(current) + 1) % genres.length]); }
function goRandom() { const pool = genres.slice(1, 15).filter(g => g !== current); render(pool[Math.floor(Math.random() * pool.length)]); }
function facts(item) {
  if (!item.facts) return '';
  return '<div class="info-grid">' + item.facts.map((f, i) => '<div class="info-box"><span class="fact-icon">' + icon(i === 0 ? 'sound' : 'info') + '</span><div><strong>' + (i === 0 ? 'เอกลักษณ์' : 'ข้อมูลน่าสนใจ') + '</strong>' + f + '</div></div>').join('') + '</div>';
}
function render(item) {
  const changed = current !== item;
  current = item;
  const idx = genres.indexOf(item), no = String(idx + 1).padStart(2, '0');
  const newTheme = themes[idx];
  app.style.setProperty('--theme', newTheme);
  app.style.setProperty('--glow', newTheme + '39');
  $('heading').textContent = item.title;
  $('subheading').textContent = item.sub || (item.maker ? 'เว็บไซต์แนะนำแนวเพลง Music Explorer' : item.links ? 'แหล่งค้นคว้าเพิ่มเติมเกี่ยวกับเพลงและศิลปิน' : 'สำรวจเอกลักษณ์และเรื่องราวของ' + item.label);
  $('heroLabel').textContent = idx === 0 ? 'THE WORLD OF MUSIC' : item.maker ? 'MEET THE CREATOR' : item.links ? 'MUSIC RESOURCES' : 'GENRE / MUSIC GUIDE';
  $('heroIndex').textContent = no;
  $('heroType').textContent = idx === 0 ? 'DISCOVER MUSIC' : item.maker ? 'ABOUT THE CREATOR' : item.links ? 'KEEP EXPLORING' : 'GENRE COLLECTION';
  $('artTag').textContent = 'VOL. ' + no;
  $('recordIcon').innerHTML = icon(icons[idx]);
  $('breadcrumb').textContent = item.label;
  if (item.maker) {
    content.innerHTML = '<div class="maker-box"><div class="maker-avatar">' + icon('user') + '</div><div class="eyebrow">ABOUT THE CREATOR</div><h2>ผู้จัดทำ</h2><div class="maker-name">นายกิตติพันธ์ เพชรงาม</div><p>ผู้จัดทำเว็บไซต์รวบรวมข้อมูลและแนะนำแนวเพลง</p></div>';
  } else if (item.links) {
    content.innerHTML = '<div class="link-panel"><div class="section-kicker">MUSIC RESOURCES <span class="section-no">' + no + ' / 17</span></div><h2>' + item.title + '</h2><p>' + item.intro + '</p>' + facts(item) + '<div class="resource-list">' + item.links.map(l => '<a class="resource" href="' + l[1] + '" target="_blank" rel="noopener noreferrer">' + icon('globe') + '<span><strong>' + l[0] + '</strong><small>เปิดเว็บไซต์</small></span><span class="resource-arrow">' + icon('link') + '</span></a>').join('') + '</div></div>';
  } else {
    content.innerHTML = '<div class="info-panel"><div class="section-kicker"><span>' + (idx === 0 ? 'INTRODUCTION' : 'ABOUT THE GENRE') + '</span><span class="section-no">' + no + ' / 17</span></div><h2>' + (idx === 0 ? 'เปิดโลกดนตรีในแบบของคุณ' : item.title) + '</h2><p>' + item.intro + '</p>' + facts(item) + '</div><div class="visual-panel"><div class="visual-top"><span>VISUAL COLLECTION</span>' + icon('image') + '</div><div class="photo-frame"><div class="placeholder">' + artSvg + '</div><div class="photo-overlay"></div><div class="photo-caption"><div><span>ภาพประกอบหัวข้อ</span><strong>' + item.label + '</strong></div><span class="image-credit">MUSIC / ' + no + '</span></div></div><div class="visual-bottom"><span>Music Explorer</span><strong>THE SOUND COLLECTION</strong></div></div>';
    if (item.img) {
      const photo = document.createElement('img');
      photo.className = 'photo'; photo.alt = 'ภาพประกอบ ' + item.label; photo.decoding = 'async';
      photo.addEventListener('load', () => photo.classList.add('loaded'), { once: true });
      photo.addEventListener('error', () => photo.remove(), { once: true });
      const frame = content.querySelector('.photo-frame');
      frame.insertBefore(photo, frame.querySelector('.photo-overlay'));
      photo.src = 'https://images.unsplash.com/' + item.img + '?auto=format&fit=crop&w=1200&q=80';
    }
  }
  menu.querySelectorAll('.nav-link').forEach(b => {
    const selected = b.dataset.id === item.id;
    b.classList.toggle('active', selected); b.setAttribute('aria-current', selected ? 'page' : 'false');
  });
  if (changed) { spin += 140; app.style.setProperty('--spin', spin + 'deg'); }
  const ms = $('mainScroll'); ms.classList.remove('swap'); void ms.offsetWidth; ms.classList.add('swap');
  syncGlider(changed);
  if (reducedMotion.matches || !changed) ms.scrollTop = 0; else ms.scrollTo({ top: 0, behavior: 'smooth' });
  if (mobile.matches) setMobileOpen(false);
}
function focusSearch() {
  if (mobile.matches) setMobileOpen(true);
  if (collapsed) setCollapsed(false);
  search.focus();
}
function updateScale() {
  const w = window.innerWidth, h = window.innerHeight;
  if (w <= 0 || h <= 0) return;
  // Keep a uniform 1920x1080 reference scale; extend the logical stage along
  // the longer axis so the shell covers the ENTIRE browser viewport.
  const scale = Math.min(w / 1920, h / 1080);
  app.style.setProperty('--scale', String(scale));
  app.style.setProperty('--stage-width', (w / scale) + 'px');
  app.style.setProperty('--stage-height', (h / scale) + 'px');
  if (mobile.matches && collapsed) setCollapsed(false);
  if (!mobile.matches) setMobileOpen(false);
  syncGlider(false);
}
sidebar.addEventListener('animationend', event => {
  if (event.animationName === 'glass-sweep') sidebar.classList.remove('glass-flash');
});
// Local font arrival can shift the layout by a fraction of a pixel.
if (document.fonts?.ready) document.fonts.ready.then(() => syncGlider(false));
$('brandHome').innerHTML = icon('headphones');
$('collapse').innerHTML = icon('left');
$('searchToggle').innerHTML = icon('search');
$('toggle').innerHTML = icon('menu');
$('brandHome').addEventListener('click', () => { if (collapsed) { setCollapsed(false); return; } search.value = ''; renderMenu(); render(genres[0]); });
$('collapse').addEventListener('click', () => setCollapsed(!collapsed));
$('searchToggle').addEventListener('click', focusSearch);
$('toggle').addEventListener('click', () => setMobileOpen(!sidebar.classList.contains('open')));
$('shuffleCard').innerHTML = '<span class="sc-bead">' + icon('shuffle') + '</span><span class="sc-copy"><strong>สุ่มแนวเพลง</strong><small>ลองฟังแนวใหม่ ๆ</small></span><span class="sc-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
$('shuffleCard').addEventListener('click', goRandom);
$('scrim').addEventListener('click', () => setMobileOpen(false));
search.addEventListener('input', renderMenu);
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); focusSearch(); }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && (e.target === search || e.target.classList?.contains('nav-link'))) {
    const l = [...menu.querySelectorAll('.nav-link')]; if (!l.length) return; e.preventDefault();
    const i = l.indexOf(document.activeElement), d = e.key === 'ArrowDown' ? 1 : -1;
    l[i < 0 ? (d > 0 ? 0 : l.length - 1) : (i + d + l.length) % l.length].focus();
  }
  if (e.key === 'Enter' && e.target === search) { const f = menu.querySelector('.nav-link'); if (f) f.click(); }
  if (e.key === 'Escape') { if (search.value) { search.value = ''; renderMenu(); } if (mobile.matches) setMobileOpen(false); }
});
window.addEventListener('resize', updateScale, { passive: true });
updateScale(); renderMenu(); render(genres[0]);
