/* منطق التطبيق والبيانات التجريبية — عدّل هنا الأسماء والأسعار والأرقام والروابط. */
const ICON = {
  download:'M12 4v11 M7 11l5 5 5-5 M5 20h14',
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  grid: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6",
  sliders: "M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 5v4 M6 15v4",
  wallet: "M3 7a2 2 0 0 1 2-2h13v4 M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z M16 14h2",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff: "M3 3l18 18 M10.6 6.1A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8 M6.6 6.7C3.9 8.5 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1 M9.9 9.9a3 3 0 0 0 4.2 4.2",
  copy: "M9 9h11v11H9z M5 15V5h10",
  check: "M5 12.5 10 17.5 19 7",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21a8 8 0 0 1 16 0",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5L15.5 9.5",
  medal: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z",
  gift: "M4 10h16v10H4z M3 7h18v3H3z M12 7v13 M12 7C9 7 8 3 10.5 3 12.5 3 12 7 12 7z M12 7c3 0 4-4 1.5-4C11.5 3 12 7 12 7z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  moon: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4",
  flag: "M5 21V4 M5 5h12l-2 4 2 4H5",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H4z M17 14h3v5h-3z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v5 M12 8v.01",
  game: "M6 8h12a3 3 0 0 1 3 3v3a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-3a3 3 0 0 1 3-3z M8 11v3 M6.5 12.5h3 M16 12h.01 M18 13h.01",
  coin: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9 10h6 M9 14h6",
  bot: "M5 8h14v10H5z M12 4v4 M9 13h.01 M15 13h.01",
  send: "M21 3 10 14 M21 3l-7 18-4-7-7-4z",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  wifi: "M5 12a10 10 0 0 1 14 0 M8 15a6 6 0 0 1 8 0 M12 19h.01",
  more: "M5 12h.01 M12 12h.01 M19 12h.01",
  image: "M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4",
  bank: "M3 10l9-6 9 6 M5 10v8 M10 10v8 M14 10v8 M19 10v8 M3 21h18",
  bolt: "M13 3 5 13h6l-1 8 8-10h-6z",
  card: "M3 6h18v12H3z M3 10h18 M6 15h4"
};
const GRADS = [
  'linear-gradient(135deg,#3b82f6,#1d4ed8)','linear-gradient(135deg,#f59e0b,#b45309)','linear-gradient(135deg,#10b981,#047857)',
  'linear-gradient(135deg,#14b8a6,#0f766e)','linear-gradient(135deg,#6366f1,#4338ca)','linear-gradient(135deg,#ec4899,#be185d)',
  'linear-gradient(135deg,#06b6d4,#0e7490)','linear-gradient(135deg,#f97316,#c2410c)'
];
const SERVICES = [
  { id:'pubg', name:'شحن ببجي موبايل', cat:'games', d:ICON.game, g:0 },
  { id:'ff', name:'شحن فري فاير', cat:'games', d:ICON.bolt, g:7 },
  { id:'gpt', name:'اشتراكات ChatGPT', cat:'subs', d:ICON.bot, g:2 },
  { id:'usdt', name:'شحن USDT', cat:'crypto', d:ICON.coin, g:3 },
  { id:'star', name:'فواتير ستارلينك', cat:'subs', d:ICON.wifi, g:4 },
  { id:'sona', name:'شحن حساب سونابايي', cat:'crypto', d:ICON.wallet, g:4 },
  { id:'tgs', name:'شحن نجوم تيليجرام', cat:'subs', d:ICON.star, g:1 },
  { id:'tgp', name:'اشتراك تيليجرام المميز', cat:'subs', d:ICON.send, g:6 },
  { id:'ai', name:'اشتراك كلود AI', cat:'subs', d:ICON.bot, g:7 },
  { id:'king', name:'كينغ شوت', cat:'games', d:ICON.game, g:5 },
  { id:'jwk', name:'شحن توكنز جواكر', cat:'games', d:ICON.card, g:1 },
  { id:'ludo', name:'شحن يلا ليدو', cat:'games', d:ICON.game, g:2 }
];
const CATS = [ ['all','الكل'], ['games','ألعاب'], ['subs','اشتراكات'], ['crypto','رقمية'] ];
const PACKS = [ ['أساسية',500], ['قياسية',1500], ['متقدمة',3000], ['بريميوم',6000] ];
const GATEWAYS = [
  { name:'المحفظة البنكية', note:'تأكيد خلال دقائق', d:ICON.bank },
  { name:'الإيداع الفوري', note:'من حسابك مباشرة', d:ICON.bolt },
  { name:'بطاقة الدفع', note:'بطاقات محلية', d:ICON.card }
];
const METHODS = [
  { name:'بنك الخرطوم (بنكك)', d:ICON.bank, grad:'linear-gradient(135deg,#d62839,#8f1424)', vo:true },
  { name:'محفظة كاشي لايت', d:ICON.wallet, grad:'linear-gradient(135deg,#6d3fc9,#45228f)' },
  { name:'محفظة برافو', d:ICON.wallet, grad:'linear-gradient(135deg,#2a2550,#17142f)' }
];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const VDOCS = ['البطاقة القومية / الهوية الوطنية','جواز السفر'];
const ACCENTS = [ ['violet','بنفسجي','#9b30d9'], ['blue','أزرق','#2457e6'], ['teal','فيروزي','#0b7f70'], ['amber','برتقالي','#bf5400'] ];
const NOTIFS = [
  ['حالة الطلبات','عند الموافقة أو الرفض',ICON.receipt],
  ['الإيداعات','عند إضافة الرصيد',ICON.wallet],
  ['العروض والمكافآت','أخبار وعروض الإحالة',ICON.gift],
  ['تنبيهات الأمان','تسجيلات الدخول الجديدة',ICON.shield]
];
const pad = (n) => String(n).padStart(2,'0');
const stamp = (d) => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes());

const JOBS = [
  ['wallet', 'وكيل شحن محفظة', 'يراجع طلبات الإيداع في المحفظة فقط'],
  ['support', 'موظف دعم فني', 'يردّ على رسائل الزبائن فقط'],
  ['orders', 'موظف طلبات', 'يُكمل طلبات الخدمات فقط']
];
const jobName = (j) => (JOBS.find((x) => x[0] === j) || ['', 'موظف'])[1];
const METHODS_DEFAULT = [
  { name:'بنك الخرطوم (بنكك)', d:ICON.bank, grad:'linear-gradient(135deg,#d62839,#8f1424)', vo:true, on:true, acc:'1000 2000 3000', owner:'حساب Alliiup التجريبي' },
  { name:'محفظة كاشي لايت', d:ICON.wallet, grad:'linear-gradient(135deg,#6d3fc9,#45228f)', vo:false, on:true, acc:'1000 2000 4000', owner:'حساب Alliiup التجريبي' },
  { name:'محفظة برافو', d:ICON.wallet, grad:'linear-gradient(135deg,#2a2550,#17142f)', vo:false, on:true, acc:'1000 2000 5000', owner:'حساب Alliiup التجريبي' }
];
const hashStr = (str) => { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; };
const mkUser = (o, n) => Object.assign({
  role:'customer', job:null, banned:false, date:stamp(new Date()), verified:false, vpending:false, balance:0, deposited:0, items:[], notifs:[], vinfo:null,
  wid:String(30100200 + n * 37), ref:'ALLIIUP-' + hashStr(o.email).toString(36).toUpperCase().padStart(8, '7').slice(0, 8)
}, o);
const seedUsers = () => [
  mkUser({ email:'admin@alliiup.app', pass:'admin123', name:'المدير', role:'admin', date:'2026-12-01 09:00' }, 0),
  mkUser({ email:'demo@alliiup.app', pass:'123456', name:'عميل تجريبي', date:'2026-12-08 10:00', balance:12500,
    items:[
      { id:1, title:'تغذية المحفظة', ref:'DEP-20261210-A81F03C2', date:'2026-12-10 12:27', amount:5000, st:'ok', kind:'dep' },
      { id:2, title:'شحن فري فاير', ref:'ORD-20261211-5D90B7E1', date:'2026-12-11 19:05', amount:1500, st:'ok', kind:'ord' }
    ],
    notifs:[{ id:'n1', text:'أهلاً بك في Alliiup! ابدأ بتغذية محفظتك.', date:'2026-12-08 10:00', read:false }] }, 1),
  mkUser({ email:'ahmed@example.com', pass:'123456', name:'أحمد محمد', date:'2026-12-12 14:20', balance:20000 }, 2),
  mkUser({ email:'sara@example.com', pass:'123456', name:'سارة علي', date:'2026-12-13 16:45', balance:3000 }, 3),
  mkUser({ email:'mohamed@example.com', pass:'123456', name:'محمد كمال', date:'2026-12-14 08:10', balance:4000, vpending:true }, 4)
];
const seedReqs = () => [
  { id:'r1', type:'dep', email:'ahmed@example.com', user:'أحمد محمد', line:'محفظة برافو', amount:150000, net:147750, ref:'DEP-20261217-1A2B3C4D', txn:'BRV-88231907', img:null, date:'2026-12-17 18:12', status:'pending' },
  { id:'r2', type:'dep', email:'sara@example.com', user:'سارة علي', line:'محفظة كاشي لايت', amount:40000, net:39400, ref:'DEP-20261217-9F8E7D6C', txn:'CSH-5521048', img:null, date:'2026-12-17 20:40', status:'pending' },
  { id:'r3', type:'ver', email:'mohamed@example.com', user:'محمد كمال', line:'جواز السفر', amount:5000, net:0, ref:'VER-20261216-77AA11BB', date:'2026-12-16 11:05', status:'pending',
    vinfo:{ doc:'جواز السفر', name:'محمد كمال أحمد', no:'P0123456', dob:'1990-05-20', p1:null, p2:null, face:null } },
  { id:'r4', type:'ord', email:'ahmed@example.com', user:'أحمد محمد', line:'شحن ببجي موبايل · قياسية', amount:1500, net:0, ref:'ORD-20261218-4C3B2A1D', target:'5123456789', date:'2026-12-18 09:30', status:'pending' }
];
const seedTickets = () => [
  { id:'t1', email:'sara@example.com', user:'سارة علي', subject:'رصيد ببجي', date:'2026-12-17 21:02', status:'open',
    msgs:[{ from:'user', name:'سارة علي', text:'لم يصلني رصيد شحن ببجي حتى الآن، أرجو المراجعة.', date:'2026-12-17 21:02' }] },
  { id:'t2', email:'ahmed@example.com', user:'أحمد محمد', subject:'حد الإيداع', date:'2026-12-15 09:30', status:'closed',
    msgs:[{ from:'user', name:'أحمد محمد', text:'كيف أرفع حد الإيداع؟', date:'2026-12-15 09:30' }, { from:'staff', name:'الدعم', text:'وثّق حسابك من الإعدادات لرفع الحدود.', date:'2026-12-15 10:05' }] }
];
const STORE_KEY = 'alliiup_data_v2', SAVED_KEY = 'alliiup_saved';
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) {} };

const SOUND_KEY = 'alliiup_sound';
const Snd = (() => {
  let ctx = null;
  const ac = () => {
    try {
      if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { return null; }
    return ctx;
  };
  const note = (c, f, t, d, type, v) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.05);
  };
  /* [التردد, البداية, المدة, الموجة, الشدة] */
  const SEQ = {
    wallet: [[880,0,.16,'sine',.32],[1109,.09,.16,'sine',.32],[1319,.18,.16,'sine',.32],[1760,.27,.45,'triangle',.34],[2637,.27,.35,'sine',.1]],
    done: [[784,0,.16,'triangle',.3],[1047,.13,.2,'triangle',.3],[1319,.27,.5,'sine',.32],[1568,.27,.5,'sine',.18]],
    no: [[392,0,.22,'sawtooth',.14],[330,.18,.22,'sawtooth',.14],[262,.36,.4,'sawtooth',.14]],
    info: [[988,0,.2,'sine',.28],[1319,.1,.3,'sine',.22]]
  };
  const VIB = { wallet:[60,40,60,40,120], done:[90,50,90], no:[220,90,220], info:[60] };
  return {
    unlock: () => { ac(); },
    play: (kind, force) => {
      if (!force && lsGet(SOUND_KEY) === 0) return;
      const k = SEQ[kind] ? kind : 'info', c = ac();
      if (c) { const t0 = c.currentTime + 0.02; SEQ[k].forEach((n) => note(c, n[0], t0 + n[1], n[2], n[3], n[4])); }
      try { if (navigator.vibrate) navigator.vibrate(VIB[k]); } catch (e) {}
    }
  };
})();
/* نظام الجهاز: iOS أو Android (يُستخدم لزر التثبيت) */
const OS = (() => {
  const ua = navigator.userAgent || '';
  const iPadOS = /Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1;
  const os = (/iPhone|iPad|iPod/.test(ua) || iPadOS) ? 'ios' : (/Android/i.test(ua) ? 'android' : 'other');
  return { os, safari: os === 'ios' && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua),
    inApp: /FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Line\/|Snapchat|Twitter|MicroMessenger|; wv\)/i.test(ua),
    standalone: () => { try { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; } catch (e) { return false; } } };
})();
const genPass = () => { const ch = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789'; let o = ''; for (let i = 0; i < 9; i++) o += ch[Math.floor(Math.random() * ch.length)]; return o; };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GUEST = { email:'', name:'ضيف', role:'customer', job:null, balance:0, deposited:0, items:[], notifs:[], verified:false, vpending:false, vinfo:null, wid:'', ref:'' };

const defOpt = () => ({ mode:'form', fUid:true, uidLabel:'معرّف الحساب', fMail:false, mailLabel:'البريد أو اسم المستخدم', fPass:false, fPhone:false, fNote:false, notice:'', wa:'' });
const defSvcs = () => SERVICES.map((x) => Object.assign({ active:true, needVerify: x.id === 'usdt' || x.id === 'sona', img:'', opt:defOpt(), packs: PACKS.map((p) => p.slice()) }, x));
/* ترحيل البيانات المخزّنة من الإصدارات القديمة: أرقام الطلبات، أرقام المحافظ، خيارات المنتجات */
const migrate = (d) => {
  const users = d.users.map((u) => Object.assign({}, u));
  const taken = {};
  users.forEach((u, i) => {
    let w = String(u.wid || '');
    if (!/^\d{6,}$/.test(w) || taken[w]) {
      w = (w.replace(/\D/g, '') || '100200');
      if (w.length < 8) w = '30' + w.padStart(6, '0');
      while (taken[w]) w = String(Number(w) + 1);
    }
    u.wid = w; taken[w] = 1;
  });
  let seq = d.seq || 1001;
  d.reqs.forEach((r) => { if (r.type === 'wd' && r.status === 'pending') { const u0 = users.find((x) => x.email === r.email); if (u0) u0.balance = (u0.balance || 0) + (r.amount || 0); } });
  users.forEach((u) => { u.items = (u.items || []).filter((it) => it.kind !== 'wd'); });
  const reqs = d.reqs.filter((r) => r.type !== 'wd').map((r) => Object.assign({}, r));
  for (let i = reqs.length - 1; i >= 0; i--) if (!reqs[i].no) reqs[i].no = seq++;
  seq = Math.max(seq, reqs.reduce((m, r) => Math.max(m, r.no || 0), 0) + 1);
  const byRef = {}; reqs.forEach((r) => { byRef[r.ref] = r.no; });
  users.forEach((u) => { u.items = (u.items || []).map((it) => it.no ? it : Object.assign({}, it, { no: byRef[it.ref] || '' })); });
  let tseq = d.tseq || 5001;
  const tickets = d.tickets.map((t) => Object.assign({}, t));
  for (let i = tickets.length - 1; i >= 0; i--) if (!tickets[i].no) tickets[i].no = tseq++;
  tseq = Math.max(tseq, tickets.reduce((m, t) => Math.max(m, t.no || 0), 0) + 1);
  const svcs = d.svcs.map((x) => Object.assign({ img:'' }, x, { opt: Object.assign(defOpt(), x.opt || {}) }));
  const mcfg = d.mcfg.map((m) => Object.assign({ img:'' }, m));
  return { users, reqs, tickets, svcs, mcfg, seq, tseq };
};


ICON.chat = ICON.chat || ICON.headset;
const PET_KEY = 'alliiup_pet';
const petPref = () => Object.assign({ on:true, name:'نوفا' }, lsGet(PET_KEY) || {});
const petHidden = () => { try { return sessionStorage.getItem('alliiup_pet_hide') === '1'; } catch (e) { return false; } };
/* رابط واتساب: يقبل رابطاً كاملاً (wa.me ...) أو رقماً دولياً، ويُرجع '' إذا لم يكن صالحاً */
const waUrl = (raw, text) => {
  raw = String(raw || '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) {
    if (!/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com|www\.whatsapp\.com|whatsapp\.com)(\/|\?|$)/i.test(raw)) return '';
    if (text && !/chat\.whatsapp\.com/i.test(raw) && !/[?&]text=/.test(raw)) return raw + (raw.indexOf('?') > -1 ? '&' : '?') + 'text=' + encodeURIComponent(text);
    return raw;
  }
  const d = raw.replace(/\D/g, '');
  if (d.length < 8 || d.length > 15) return '';
  return 'https://wa.me/' + d + (text ? '?text=' + encodeURIComponent(text) : '');
};
/* الشخصية العائمة: أيقونة إيموجي صغيرة تُسحب وتتفاعل مع الأزرار */
const Pet = (() => {
  let el = null, face = null, svg = null, close = null, bub = null, cb = {}, active = false, showing = false, name = 'نوفا';
  let drag = null, moved = false, closeT = 0, bubT = 0, moodT = 0, perf = '', perfInt = 0, perfStop = 0, lastAct = Date.now(), started = false;
  const POS = 'alliiup_pet_pos', SZ = 66;
  const SVGSRC = '<svg class="pet pm-idle" viewBox="0 0 200 200" width="66" height="66" style="--px:0;--py:0" aria-hidden="true"><defs><radialGradient id="pgb2" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="#d27bf5"/><stop offset=".55" stop-color="#9b30d9"/><stop offset="1" stop-color="#5b1d99"/></radialGradient></defs><g class="pet-body"><line x1="100" y1="36" x2="100" y2="18" stroke="#b784e8" stroke-width="5" stroke-linecap="round"/><circle class="pet-ant" cx="100" cy="12" r="9" fill="#f59e0b"/><circle cx="22" cy="112" r="13" fill="#7a2cc4"/><circle cx="178" cy="112" r="13" fill="#7a2cc4"/><ellipse cx="100" cy="112" rx="82" ry="78" fill="url(#pgb2)"/><ellipse cx="68" cy="64" rx="30" ry="13" fill="#fff" opacity=".16" transform="rotate(-24 68 64)"/><ellipse cx="100" cy="122" rx="62" ry="54" fill="#f6eefe"/><path class="brow bl" d="M58 80 Q73 71 88 80" stroke="#4a1d82" stroke-width="5" fill="none" stroke-linecap="round"/><path class="brow br" d="M112 80 Q127 71 142 80" stroke="#4a1d82" stroke-width="5" fill="none" stroke-linecap="round"/><g class="eye"><ellipse cx="74" cy="104" rx="15" ry="18" fill="#fff" stroke="#e1cdf6" stroke-width="2"/><circle class="pupil" cx="74" cy="106" r="8.5" fill="#2a1450"/><circle class="glint" cx="71" cy="102" r="3" fill="#fff"/></g><g class="eye"><ellipse cx="126" cy="104" rx="15" ry="18" fill="#fff" stroke="#e1cdf6" stroke-width="2"/><circle class="pupil" cx="126" cy="106" r="8.5" fill="#2a1450"/><circle class="glint" cx="123" cy="102" r="3" fill="#fff"/></g><ellipse class="cheek" cx="52" cy="134" rx="11" ry="7" fill="#ff7eb6"/><ellipse class="cheek" cx="148" cy="134" rx="11" ry="7" fill="#ff7eb6"/><path class="mouth m-idle" d="M84 140 Q100 152 116 140" stroke="#4a1d82" stroke-width="5" fill="none" stroke-linecap="round"/><g class="mouth m-big"><path d="M76 132 Q100 170 124 132 Z" fill="#4a1d82"/><path d="M90 152 Q100 162 110 152 Q100 146 90 152 Z" fill="#ff7eb6"/></g><path class="mouth m-sad" d="M82 150 Q100 133 118 150" stroke="#4a1d82" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse class="mouth m-o" cx="100" cy="146" rx="10" ry="12" fill="#4a1d82"/><path class="tear" d="M60 126 q-7 12 0 17 q7 -5 0 -17 z" fill="#6cc4ff"/><g class="hand hl"><ellipse cx="74" cy="104" rx="27" ry="23" fill="#a855f7" stroke="#7a2cc4" stroke-width="3"/></g><g class="hand hr"><ellipse cx="126" cy="104" rx="27" ry="23" fill="#a855f7" stroke="#7a2cc4" stroke-width="3"/></g></g><g class="likeg"><text x="138" y="70" font-size="54">👍</text></g></svg>';
  const rect = () => { const f = document.querySelector('.shell'); return f ? f.getBoundingClientRect() : { left:0, top:0, width:innerWidth, height:innerHeight }; };
  const place = () => {
    if (!el) return;
    const r = rect(), p = lsGet(POS) || { fx:1, fy:.7 };
    const mx = Math.max(1, r.width - SZ - 8), my = Math.max(1, r.height - SZ - 8);
    el.style.left = Math.round(r.left + 4 + Math.min(1, Math.max(0, p.fx)) * mx) + 'px';
    el.style.top = Math.round(r.top + 4 + Math.min(1, Math.max(0, p.fy)) * my) + 'px';
  };
  const mood = (m) => { if (svg) svg.setAttribute('class', 'pet pm-' + m); };
  const look = (x, y) => { if (svg) { svg.style.setProperty('--px', x); svg.style.setProperty('--py', y); } };
  const say = (t, ms) => {
    const r = rect(), x = parseFloat(el.style.left) || 0, y = parseFloat(el.style.top) || 0;
    bub.className = 'petx-bubble on ' + ((x + SZ / 2) > (r.left + r.width / 2) ? 'r' : 'l') + ' ' + (y < r.top + 80 ? 'd' : 'u');
    bub.textContent = window.__tr ? window.__tr(t) : t; clearTimeout(bubT); bubT = setTimeout(() => { bub.classList.remove('on'); }, ms || 2200);
  };
  const hideClose = () => { if (close) close.classList.remove('on'); clearTimeout(closeT); };
  const MOOD = { money:'happy', party:'like', wave:'happy', cool:'happy', bell:'happy', think:'idle', globe:'happy', hug:'happy', shield:'peek', sad:'sad', heart:'like', bounce:'happy' };
  const PART = { money:['💰','🤑','✨'], party:['🎉','🎊','✨'], wave:['👋','✨'], cool:['😎','✨'], bell:['🔔','✨'], think:['💭','🤔'], globe:['🌍','✨'], hug:['💬','🤗'], shield:['🛡️','✨'], sad:['💧','😢'], heart:['❤️','😍'], bounce:['✨','⭐'] };
  const ANIM = { money:'a-jump', party:'a-spin', wave:'a-wiggle', cool:'a-pulse', bell:'a-shake', think:'a-tilt', globe:'a-spin', hug:'a-pulse', shield:'a-pulse', sad:'a-shake', heart:'a-jump', bounce:'a-jump' };
  const ALL = 'a-jump a-spin a-wiggle a-pulse a-shake a-tilt'.split(' ');
  const particle = (ch) => {
    const p = document.createElement('span'); p.className = 'petx-p'; p.textContent = ch;
    p.style.setProperty('--dx', Math.round(Math.random() * 80 - 40) + 'px'); p.style.setProperty('--dy', -Math.round(40 + Math.random() * 50) + 'px');
    p.style.animationDelay = (Math.random() * .18).toFixed(2) + 's'; el.appendChild(p); setTimeout(() => { if (p.parentNode) p.parentNode.removeChild(p); }, 1500);
  };
  const stopPerf = () => {
    if (!perf) return;
    perf = ''; clearInterval(perfInt); clearTimeout(perfStop); mood('idle'); look(0, 0); if (bub) bub.classList.remove('on');
  };
  const startPerf = () => {
    perf = Math.random() < .5 ? 'dance' : 'sing';
    mood(perf); look(0, perf === 'sing' ? -3 : 0);
    say(perf === 'dance' ? '💃 أرقص لك!' : '🎵 لا لا لا… أغني لك!', 3000);
    const notes = perf === 'dance' ? ['✨', '🎶', '💃', '⭐'] : ['🎵', '🎶', '🎤', '♪'];
    perfInt = setInterval(() => { particle(notes[Math.floor(Math.random() * notes.length)]); particle(notes[Math.floor(Math.random() * notes.length)]); }, 650);
    perfStop = setTimeout(() => { stopPerf(); lastAct = Date.now(); }, 10000);
  };
  const react = (kind) => {
    if (!active || !el) return;
    stopPerf(); clearTimeout(moodT);
    mood(MOOD[kind] || 'happy'); look(0, kind === 'think' ? -4 : 0);
    ALL.forEach((k) => face.classList.remove(k)); void face.offsetWidth; face.classList.add(ANIM[kind] || 'a-jump');
    const e = PART[kind] || PART.bounce;
    for (let i = 0; i < 5; i++) particle(e[i % e.length]);
    moodT = setTimeout(() => { mood('idle'); look(0, 0); ALL.forEach((k) => face.classList.remove(k)); }, 1400);
  };
  const classify = (b) => {
    const t = ((b.getAttribute('aria-label') || '') + ' ' + (b.textContent || '')).replace(/\s+/g, ' ').trim().slice(0, 70);
    if (/حذف|رفض|مسح|delete|remove/i.test(t)) return 'sad';
    if (/خروج|رجوع|عودة|إغلاق|إخفاء|back|close|logout/i.test(t)) return 'wave';
    if (/نسخ|copy/i.test(t)) return 'cool';
    if (/إيداع|شحن|محفظة|كرت|كود|رصيد|deposit|top.?up|wallet|card|code|balance/i.test(t)) return 'money';
    if (/إرسال|تأكيد|شراء|اطلب|طلب|حفظ|تم|فاتورة|send|confirm|buy|order|save|done|invoice/i.test(t)) return 'party';
    if (/إشعار|جرس|تنبيه|notif|bell/i.test(t)) return 'bell';
    if (/لغة|English|العربية|language/i.test(t)) return 'globe';
    if (/دعم|واتساب|مساعدة|support|whatsapp|help/i.test(t)) return 'hug';
    if (/توثيق|هوية|مستند|أمان|verif|security/i.test(t)) return 'shield';
    if (/إعدادات|الإعدادات|settings/i.test(t)) return 'think';
    if (/ولاء|مكافآت|نقاط|هدية|ادعُ|reward|gift|invite/i.test(t)) return 'heart';
    return 'bounce';
  };
  const GREET = () => ['أهلاً! أنا ' + name + ' 👋', 'جاهز لمساعدتك 😄', 'اسحبني لأي مكان ✨'];
  const tap = () => {
    react('heart'); const g = GREET(); say(g[Math.floor(Math.random() * g.length)], 2000);
    close.classList.add('on'); clearTimeout(closeT); closeT = setTimeout(hideClose, 3800);
  };
  const build = () => {
    el = document.createElement('div'); el.id = 'petx'; el.className = 'petx'; el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', 'الشخصية التفاعلية');
    el.innerHTML = '<div class="petx-face">' + SVGSRC + '</div><button type="button" class="petx-close" aria-label="إخفاء الشخصية">✕</button><div class="petx-bubble"></div>';
    face = el.children[0]; svg = face.firstChild; close = el.children[1]; bub = el.children[2];
    document.body.appendChild(el);
    el.addEventListener('pointerdown', (e) => {
      if (e.target === close) return;
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY, l:parseFloat(el.style.left) || 0, t:parseFloat(el.style.top) || 0 }; moved = false;
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
    });
    el.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) { stopPerf(); mood('happy'); }
      moved = true; const r = rect();
      el.style.left = Math.min(r.left + r.width - SZ - 4, Math.max(r.left + 4, drag.l + dx)) + 'px';
      el.style.top = Math.min(r.top + r.height - SZ - 4, Math.max(r.top + 4, drag.t + dy)) + 'px';
      el.classList.add('drag'); bub.classList.remove('on'); e.preventDefault();
    });
    el.addEventListener('pointerup', () => {
      if (!drag) return; const was = moved; drag = null; el.classList.remove('drag');
      if (was) { const r = rect(), mx = Math.max(1, r.width - SZ - 8), my = Math.max(1, r.height - SZ - 8); lsSet(POS, { fx:(parseFloat(el.style.left) - r.left - 4) / mx, fy:(parseFloat(el.style.top) - r.top - 4) / my }); react('bounce'); }
      else tap();
    });
    el.addEventListener('pointercancel', () => { drag = null; el.classList.remove('drag'); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } });
    close.addEventListener('click', (e) => {
      e.stopPropagation(); stopPerf();
      try { sessionStorage.setItem('alliiup_pet_hide', '1'); } catch (x) {}
      showing = false; active = false; el.classList.remove('on'); hideClose();
      if (cb.onHide) cb.onHide();
    });
    window.addEventListener('resize', place);
    document.addEventListener('focusin', (e) => { const t = e.target && e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA') el.classList.add('kb'); });
    document.addEventListener('focusout', () => { setTimeout(() => { const a = document.activeElement && document.activeElement.tagName; if (a !== 'INPUT' && a !== 'TEXTAREA') el.classList.remove('kb'); }, 120); });
  };
  const loop = () => {
    if (!active || !el || document.hidden || drag || el.classList.contains('kb')) return;
    const idle = Date.now() - lastAct;
    if (!perf && idle >= (window.__petIdle || 60000)) { startPerf(); return; }
    if (!perf && idle > 3500 && Math.random() < .4) {
      look(Math.round(Math.random() * 8 - 4), Math.round(Math.random() * 5 - 2));
      setTimeout(() => { if (!perf) look(0, 0); }, 1300);
    }
  };
  return {
    init: (c) => {
      cb = c || {};
      document.addEventListener('click', (e) => {
        if (!active || !el) return;
        const t = e.target; if (!t || !t.closest || t.closest('#petx')) return;
        const b = t.closest('button, .press, [role="button"], [role="switch"], a, .tab');
        if (b) react(classify(b));
      }, true);
      ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach((ev) => document.addEventListener(ev, () => { lastAct = Date.now(); if (perf) stopPerf(); }, { capture:true, passive:true }));
      if (!started) { started = true; setInterval(loop, window.__petTick || 4000); }
    },
    sync: (info) => {
      name = info.name || 'نوفا';
      const want = !!info.show;
      if (want && !el) build();
      if (!el) return;
      if (want !== showing) { showing = want; el.classList.toggle('on', want); if (want) { place(); lastAct = Date.now(); mood('idle'); } else { hideClose(); stopPerf(); } }
      active = want;
    },
    greet: () => { if (active && el) tap(); }
  };
})();

class Component extends DCLogic {
  constructor(...args) {
    super(...args);
    this.timers = [];
    this.uid = '';
    const saved = lsGet(STORE_KEY) || {};
    const rem = lsGet(SAVED_KEY);
    const base = migrate({ users: saved.users || seedUsers(), reqs: saved.reqs || seedReqs(), tickets: saved.tickets || seedTickets(),
      svcs: saved.svcs || defSvcs(), mcfg: saved.mcfg || METHODS_DEFAULT.map((m) => Object.assign({}, m)), seq: saved.seq, tseq: saved.tseq });
    const cfg0 = Object.assign({ waSup:'', waForgot:'', bcasts:[] }, saved.cfg || {});
    const pp0 = petPref();
    this.state = {
      screen:'login', tab:'home', sub:null, sheet:null, acc:'violet', cur:null,
      users: base.users, reqs: base.reqs, tickets: base.tickets, svcs: base.svcs, mcfg: base.mcfg, seq: base.seq, tseq: base.tseq,
      /* login */
      authMode:'login', fName:'', fEmail:'', fPass:'', fPass2:'', remember: !!rem, authShake:false, pEmPass:'', acctOpen:null, aeEmail:'', aePass:'',
      showPw:false, logging:false,
      /* customer */
      hideBal:false, unreadAtOpen:[], viewImg:null,
      cat:'all', sQuery:'', svcId:'pubg', pack:1, svcLoading:false, svcShake:false, uidText:'',
      hQuery:'', open:null, delShake:false, last:null, copied:0,
      notif:[true,true,false,true], twofa:false, applock:true, toast:'', toastOn:false,
      dstep:0, dm:0, dAmt:0, dAmtInput:'', dLim:false, dInst:false, dTxn:'', dProofImg:null, dAgree:false, depLoading:false, ctaShake:false,
      vstep:0, vdoc:-1, vName:'', vNo:'', vDob:'', pdY:2000, pdM:1, pdD:1, vP1:null, vP2:null, vFace:null, vLoading:false,
      sound: lsGet(SOUND_KEY) !== 0, canPrompt:false, installed:false, instHide: lsGet('alliiup_inst_hide') === 1, delMeOpen:false, delMePw:'', delAsk:null,
      codes: saved.codes || [], cdIn:'', cdTries:0, cdLock:0, cdDone:null, cdAmt:'', cdNew:null, cdFilter:'free',
      supKind:'', supOrd:'',
      cfg:cfg0, waSupIn:cfg0.waSup, waForgotIn:cfg0.waForgot, bcText:'', bcAsk:false,
      kAmt:'', kAgree:false, kBusy:false, kDone:null, guideFirst:false,
      petFocus:'', petErr:false, petOk:false, petOn:pp0.on, petName:pp0.name, petHid:petHidden(),
      supText:'', supSel:null, drafts:{}, dimg:{}, supImg:'', ofMail:'', ofPass:'', ofPhone:'', ofNote:'', ofShowPw:false, splash:true,
      rq:'', cq:'', cfilter:'all', sq:'', pq:'', tuQ:'', tuSel:'', tuAmt:'', tuNote:'', tuAsk:false, tuDone:null, mOpen:null,
      /* admin / staff */
      atab:'req', rtab:'dep', sfilter:'open', newProd:'', ncat:'games', aEdit:null, tOpen:null,
      pEmail:'', pOld:'', pNew:'', pNew2:'', pMsg:'', confirmReset:false
    };
    const ru = rem && this.state.users.find((x) => x.email === rem.email);
    this.later(() => this.setState({ splash:false }), 2000);
    this.initNav();
    this.initDevice();
    if (ru && !ru.banned) this.later(() => this.enter(ru), 60);
  }
  componentWillUnmount() { this.timers.forEach(clearTimeout); }
  afterRender() {
    const s = this.state, p = petPref();
    Pet.sync({ show: p.on && s.screen === 'main' && !s.petHid && !s.sheet, name:p.name });
  }
  later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }
  setState(p) {
    super.setState(p);
    this.navTrack();
    if (!this._noSave && p && (p.users || p.reqs || p.tickets || p.svcs || p.mcfg || p.seq || p.tseq || p.codes || p.cfg)) {
      clearTimeout(this.saveT);
      this.saveT = setTimeout(() => { if (!lsSet(STORE_KEY, { users:this.state.users, reqs:this.state.reqs, tickets:this.state.tickets, svcs:this.state.svcs, mcfg:this.state.mcfg, seq:this.state.seq, tseq:this.state.tseq, codes:this.state.codes, cfg:this.state.cfg })) this.say('مساحة التخزين في المتصفح ممتلئة، احذف بعض الصور'); }, 250);
    }
  }
  nextNo() { const n = this.state.seq; this.setState({ seq:n + 1 }); return n; }
  nextTno() { const n = this.state.tseq; this.setState({ tseq:n + 1 }); return n; }
  fmt(n) { return Number(n).toLocaleString('en-US'); }
  toggleLang() {
    const en = window.__getLang() === 'en';
    window.__setLang(en ? 'ar' : 'en');
    this.setState({ lang: en ? 'ar' : 'en' });
    this.say(en ? 'تم التبديل إلى العربية' : 'تم التبديل إلى الإنجليزية');
  }
  say(msg) {
    this.setState({ toast: msg, toastOn: true });
    clearTimeout(this.toastT);
    this.toastT = setTimeout(() => this.setState({ toastOn:false }), 2600);
  }
  tryCopy(text, msg, key) {
    text = String(text == null ? '' : text);
    let ok = false;
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.setAttribute('aria-hidden', 'true');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;pointer-events:none';
      document.body.appendChild(ta); ta.focus({ preventScroll:true }); ta.select(); ta.setSelectionRange(0, text.length);
      ok = !!document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { ok = false; }
    const done = (good) => { if (good) { if (key) this.flash(key); this.say(msg || 'تم النسخ'); } else this.say('تعذّر النسخ تلقائياً. انسخه يدوياً: ' + text); };
    if (ok) { done(true); return; }
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); return; } } catch (e) {}
    done(false);
  }
  flash(key) { this.setState({ copied:key }); this.later(() => this.setState({ copied:0 }), 1800); }
  cu() { const s = this.state, u = s.users.find((x) => x.email === s.cur) || GUEST; return u.role === 'admin' && !u.verified ? Object.assign({}, u, { verified:true }) : u; }
  patchUser(email, fn) { this.setState({ users: this.state.users.map((u) => u.email === email ? Object.assign({}, u, typeof fn === 'function' ? fn(u) : fn) : u) }); }
  notify(email, text, kind) {
    const n = { id:'n' + Date.now() + Math.random().toString(16).slice(2, 6), text, kind:kind || 'info', date:stamp(new Date()), read:false };
    this.patchUser(email, (u) => ({ notifs:[n].concat(u.notifs || []) }));
    if (email === this.state.cur) Snd.play(n.kind);
  }
  perm(u) {
    if (u.role === 'admin') return { dep:true, ver:true, ord:true, sup:true, prod:true, team:true, cfg:true };
    return { dep:u.job === 'wallet', ver:false, ord:u.job === 'orders', sup:u.job === 'support', prod:false, team:false, cfg:false };
  }
  firstTab(u) { const p = this.perm(u); return (p.dep || p.ver || p.ord) ? 'req' : (p.sup ? 'sup' : 'set'); }
  firstChip(u) { const p = this.perm(u); return p.dep ? 'dep' : (p.ver ? 'ver' : 'ord'); }
  svc(id) { return this.state.svcs.find((s) => s.id === id) || this.state.svcs[0] || SERVICES[0]; }
  openSvc(id) {
    const x = this.svc(id);
    if (!x.active) { this.say('هذا المنتج غير متاح حالياً'); return; }
    if (x.needVerify && !this.cu().verified) {
      this.say('هذه الخدمة تتطلب توثيق الحساب أولاً');
      this.setState({ sub:'verify', vstep:0 });
      return;
    }
    this.uid = ''; this.setState({ svcId:id, pack:1, svcLoading:false, sheet:'svc', uidText:'', ofMail:'', ofPass:'', ofPhone:'', ofNote:'', ofShowPw:false });
  }
  readImg(file, cb, max, q, type) {
    if (!file) return;
    max = max || 900; q = q || 0.72; type = type || 'image/jpeg';
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.round(img.width * k), h = Math.round(img.height * k);
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL(type, q));
      };
      img.onerror = () => this.say('تعذّر قراءة الصورة، جرّب صورة أخرى');
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  onFile(setter) {
    return (e) => {
      const f = e.target.files && e.target.files[0];
      this.readImg(f, (url) => { setter(url); this.say('تم التقاط الصورة'); });
      try { e.target.value = ''; } catch (x) {}
    };
  }
  onIcon(setter) {
    return (e) => {
      const f = e.target.files && e.target.files[0];
      this.readImg(f, (url) => { setter(url); this.say('تم تغيير الأيقونة'); }, 160, 0.92, 'image/png');
      try { e.target.value = ''; } catch (x) {}
    };
  }
  onPhoto(setter) {
    return (e) => {
      const f = e.target.files && e.target.files[0];
      this.readImg(f, (url) => { setter(url); this.say('تم إرفاق الصورة'); }, 800, 0.62);
      try { e.target.value = ''; } catch (x) {}
    };
  }
  authFail(msg) { this.setState({ authShake:true, petErr:true, petOk:false }); this.later(() => this.setState({ authShake:false }), 500); this.say(msg); }
  authValid(s) {
    const email = s.fEmail.trim().toLowerCase();
    if (s.authMode === 'signup') return s.fName.trim().length >= 2 && EMAIL_RE.test(email) && !s.users.some((x) => x.email === email) && s.fPass.length >= 6 && s.fPass === s.fPass2;
    const u = s.users.find((x) => x.email === email);
    return !!u && u.pass === s.fPass && !u.banned;
  }
  petUpd(patch) { if (this.state.petErr && this.authValid(Object.assign({}, this.state, patch))) patch.petErr = false; return patch; }
  petFoc() { const id = (document.activeElement || {}).id; this.setState({ petFocus: id === 'fn' ? 'fn' : (id === 'em' ? 'em' : ((id === 'pw' || id === 'pw2') ? 'pw' : '')) }); }
  doLogin() {
    const s = this.state;
    if (s.logging) return;
    const email = s.fEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return this.authFail('اكتب بريداً إلكترونياً صحيحاً');
    if (!s.fPass) return this.authFail('اكتب كلمة المرور');
    this.setState({ logging:true });
    this.later(() => {
      const st = this.state;
      const u = st.users.find((x) => x.email === email);
      if (!u) { this.setState({ logging:false }); return this.authFail('البريد أو كلمة المرور غير صحيحة'); }
      if (u.pass !== st.fPass) { this.setState({ logging:false }); return this.authFail('البريد أو كلمة المرور غير صحيحة'); }
      if (u.banned) { this.setState({ logging:false }); return this.authFail('تم حظر هذا الحساب. تواصل مع الدعم الفني.'); }
      if (st.remember) lsSet(SAVED_KEY, { email }); else lsDel(SAVED_KEY);
      this.setState({ petOk:true, petErr:false });
      this.later(() => { this.setState({ petOk:false }); this.enter(u); }, 700);
    }, 900);
  }
  enter(u) {
    const staff = u.role === 'admin' || u.role === 'staff';
    const unr = (u.notifs || []).find((n) => !n.read);
    if (unr) this.later(() => Snd.play(unr.kind || 'info'), 900);
    this.uid = '';
    this.setState({ logging:false, petFocus:'', petErr:false, petOk:false, cur:u.email, screen: staff ? 'admin' : 'main', tab:'home', sub:null, sheet:null,
      atab: this.firstTab(u), rtab: this.firstChip(u), pEmail:u.email, pOld:'', pNew:'', pNew2:'', pEmPass:'', acctOpen:null, pMsg:'', confirmReset:false, dstep:0 });
  }
  doSignup() {
    const s = this.state;
    if (s.logging) return;
    const name = s.fName.trim(), email = s.fEmail.trim().toLowerCase();
    if (name.length < 2) return this.authFail('اكتب اسمك الكامل');
    if (!EMAIL_RE.test(email)) return this.authFail('اكتب بريداً إلكترونياً صحيحاً');
    if (s.fPass.length < 6) return this.authFail('كلمة المرور يجب ألا تقل عن 6 أحرف');
    if (s.fPass !== s.fPass2) return this.authFail('كلمتا المرور غير متطابقتين');
    if (s.users.some((x) => x.email === email)) return this.authFail('هذا البريد مسجّل من قبل، سجّل الدخول');
    this.setState({ logging:true });
    this.later(() => {
      const st = this.state;
      const u = mkUser({ email, pass:st.fPass, name, notifs:[{ id:'n' + Date.now(), text:'أهلاً بك في Alliiup! ابدأ بتغذية محفظتك ثم وثّق حسابك لفتح كل الخدمات.', date:stamp(new Date()), read:false }] }, st.users.length);
      this.setState({ users: st.users.concat([u]) });
      if (st.remember) lsSet(SAVED_KEY, { email }); else lsDel(SAVED_KEY);
      this.setState({ petOk:true, petErr:false });
      this.later(() => { this.setState({ petOk:false }); this.enter(u); this.say('تم إنشاء حسابك بنجاح'); this.later(() => this.setState({ sub:'guide', guideFirst:true }), 450); }, 850);
    }, 1000);
  }
  logout() {
    lsDel(SAVED_KEY);
    this.uid = '';
    this.setState({ petFocus:'', petErr:false, petOk:false, screen:'login', cur:null, sub:null, sheet:null, tab:'home', authMode:'login', fPass:'', fEmail:'', remember:false, fPass2:'', fName:'', showPw:false });
  }

  /* ---------- deposits / verification / orders (customer side) ---------- */
  submitDeposit() {
    const s = this.state;
    if (s.depLoading) return;
    this.setState({ depLoading:true });
    this.later(() => {
      const st = this.state, u = this.cu(), m = st.mcfg[st.dm];
      const now = new Date();
      const fee = Math.round(st.dAmt * 0.015), net = st.dAmt - fee;
      const ref = 'DEP-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const no = this.nextNo();
      const last = { amt:st.dAmt, fee, net, ref, no, txn:st.dTxn.trim(), d0:stamp(now), d1:stamp(new Date(now.getTime() + 3*60000)), gw:m.name };
      const req = { id:'q' + Date.now(), no, type:'dep', email:u.email, user:u.name, line:m.name, amount:st.dAmt, net, ref, txn:last.txn, img:st.dProofImg, date:last.d0, status:'pending' };
      this.patchUser(u.email, (x) => ({ items:[{ id:Date.now(), no, title:'إيداع في المحفظة', ref, date:last.d0, amount:net, st:'rev', kind:'dep' }].concat(x.items) }));
      this.setState({ depLoading:false, sub:'success', last, dstep:0, dAmt:0, dAmtInput:'', dTxn:'', dProofImg:null, dAgree:false, reqs:[req].concat(st.reqs) });
    }, 1200);
  }
  submitVerify(fail) {
    const s = this.state, u = this.cu();
    if (s.vLoading) return;
    if (u.balance < 5000) { fail('الرصيد غير كافٍ لرسوم التوثيق، اشحن محفظتك أولاً'); return; }
    this.setState({ vLoading:true });
    this.later(() => {
      const st = this.state, now = new Date();
      const ref = 'VER-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const vinfo = { doc:VDOCS[Math.max(0, st.vdoc)], name:st.vName.trim(), no:st.vNo.trim(), dob:st.vDob, p1:st.vP1, p2:st.vdoc === 1 ? null : st.vP2, face:st.vFace };
      const nz = (v) => String(v || '').replace(/[\s-]/g, '').toLowerCase();
      const dup = [];
      st.users.forEach((x) => { if (x.email !== u.email && x.vinfo && nz(x.vinfo.no) === nz(vinfo.no) && dup.indexOf(x.email) < 0) dup.push(x.email); });
      st.reqs.forEach((x) => { if (x.type === 'ver' && x.email !== u.email && x.status !== 'no' && x.vinfo && nz(x.vinfo.no) === nz(vinfo.no) && dup.indexOf(x.email) < 0) dup.push(x.email); });
      const no = this.nextNo();
      const req = { id:'q' + Date.now(), no, type:'ver', email:u.email, user:u.name, line:vinfo.doc, amount:5000, net:0, ref, date:stamp(now), status:'pending', vinfo, dupOf:dup };
      this.patchUser(u.email, (x) => ({ vpending:true, vinfo, balance:x.balance - 5000, items:[{ id:Date.now(), no, title:'رسوم توثيق الحساب', ref, date:stamp(now), amount:5000, st:'rev', kind:'ord' }].concat(x.items) }));
      this.setState({ vLoading:false, vstep:6, reqs:[req].concat(st.reqs), vP1:null, vP2:null, vFace:null, vName:'', vNo:'', vDob:'' });
    }, 1400);
  }
  confirmService() {
    const s = this.state, u = this.cu();
    if (s.svcLoading) return;
    const sv = this.svc(s.svcId), o = sv.opt || defOpt(), pk = sv.packs[Math.min(s.pack, sv.packs.length - 1)], price = pk[1];
    const fail = (m) => { this.setState({ svcShake:true }); this.later(() => this.setState({ svcShake:false }), 500); this.say(m); };
    if (!sv.active) { fail('هذا المنتج غير متاح حالياً'); return; }
    if (sv.needVerify && !u.verified) { fail('هذه الخدمة تتطلب توثيق الحساب'); return; }
    if (o.mode === 'whatsapp') return this.orderWhatsApp();
    const fields = [];
    if (o.fUid) { if (!s.uidText.trim()) { fail('أدخل ' + o.uidLabel); return; } fields.push([o.uidLabel, s.uidText.trim()]); }
    if (o.fMail) { if (!s.ofMail.trim()) { fail('أدخل ' + o.mailLabel); return; } fields.push([o.mailLabel, s.ofMail.trim()]); }
    if (o.fPass) { if (!s.ofPass) { fail('أدخل كلمة مرور الحساب'); return; } fields.push(['كلمة مرور الحساب', s.ofPass]); }
    if (o.fPhone) { if (s.ofPhone.replace(/\D/g, '').length < 6) { fail('أدخل رقم هاتف صحيحاً'); return; } fields.push(['رقم الهاتف', s.ofPhone.trim()]); }
    if (o.fNote && s.ofNote.trim()) fields.push(['ملاحظات', s.ofNote.trim()]);
    if (price > u.balance) { fail('الرصيد غير كافٍ، اشحن محفظتك أولاً'); return; }
    this.setState({ svcLoading:true });
    this.later(() => {
      const st = this.state, now = new Date();
      const ref = 'ORD-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const no = this.nextNo();
      const req = { id:'q' + Date.now(), no, type:'ord', email:u.email, user:u.name, line:sv.name + ' · ' + pk[0], amount:price, net:0, ref, target:fields.length ? fields[0][1] : '', fields, date:stamp(now), status:'pending' };
      this.patchUser(u.email, (x) => ({ balance:x.balance - price, items:[{ id:Date.now(), no, title:sv.name, ref, date:stamp(now), amount:price, st:'rev', kind:'ord' }].concat(x.items) }));
      this.setState({ svcLoading:false, sheet:null, reqs:[req].concat(st.reqs), uidText:'', ofMail:'', ofPass:'', ofPhone:'', ofNote:'' });
      this.say('تم إرسال طلبك رقم ' + no + ' وهو قيد التنفيذ');
    }, 1200);
  }
  orderWhatsApp() {
    const s = this.state, u = this.cu(), sv = this.svc(s.svcId), o = sv.opt || defOpt(), pk = sv.packs[Math.min(s.pack, sv.packs.length - 1)];
    const msg = 'مرحباً، أريد طلب: ' + sv.name + ' - ' + pk[0] + ' (' + this.fmt(pk[1]) + ' ج.س)\nحسابي في Alliiup: ' + u.email + '\nرقم محفظتي: ' + u.wid;
    this.openWa('sup', msg, o.wa || '');
  }

  /* ---------- admin / staff ---------- */
  decide(id, ok) {
    const st = this.state, me = this.cu(), r = st.reqs.find((x) => x.id === id);
    if (!r || r.status !== 'pending') return;
    if (!this.perm(me)[r.type]) { this.say('ليست لديك صلاحية لهذا الطلب'); return; }
    this.setState({ reqs: st.reqs.map((x) => x.id === id ? Object.assign({}, x, { status: ok ? 'ok' : 'no', by:me.name, decided:stamp(new Date()) }) : x) });
    const setItem = (u) => u.items.map((x) => x.ref === r.ref ? Object.assign({}, x, { st: ok ? 'ok' : 'rej' }) : x);
    if (r.type === 'dep') {
      this.patchUser(r.email, (u) => Object.assign({ items:setItem(u) }, ok ? { balance:u.balance + r.net, deposited:u.deposited + r.amount } : {}));
      this.notify(r.email, ok ? 'تمت الموافقة على إيداعك (طلب رقم ' + r.no + ') وأُضيف ' + this.fmt(r.net) + ' ج.س إلى محفظتك.' : 'تم رفض طلب الإيداع رقم ' + r.no + '. تواصل مع الدعم إن كان هناك خطأ.', ok ? 'wallet' : 'no');
    } else if (r.type === 'ver') {
      this.patchUser(r.email, (u) => Object.assign({ items:setItem(u), vpending:false }, ok ? { verified:true } : { balance:u.balance + 5000 }));
      this.notify(r.email, ok ? 'تم توثيق حسابك (طلب رقم ' + r.no + ')! فُتحت لك جميع الخدمات وطرق الإيداع.' : 'تم رفض طلب التوثيق رقم ' + r.no + ' وأُعيدت الرسوم 5,000 ج.س إلى محفظتك.', ok ? 'done' : 'no');
    } else {
      this.patchUser(r.email, (u) => Object.assign({ items:setItem(u) }, ok ? {} : { balance:u.balance + r.amount }));
      this.notify(r.email, ok ? 'تم تنفيذ طلبك رقم ' + r.no + ': ' + r.line + '.' : 'تعذّر تنفيذ طلبك رقم ' + r.no + ' (' + r.line + ') وأُعيد المبلغ إلى محفظتك.', ok ? 'done' : 'no');
    }
    this.say(ok ? 'تمت الموافقة على الطلب' : 'تم رفض الطلب');
  }
  upd(id, fn) { this.setState({ svcs: this.state.svcs.map((x) => x.id === id ? fn(x) : x) }); }
  setPrice(id, j, v, typing) {
    const val = typing ? Math.min(9999999, Math.max(0, v)) : Math.min(9999999, Math.max(100, v));
    this.upd(id, (x) => Object.assign({}, x, { packs: x.packs.map((k, i) => i === j ? [k[0], val] : k) }));
    if (!typing) this.say('تم تعديل السعر إلى ' + this.fmt(val) + ' ج.س');
  }
  updM(i, patch) { this.setState({ mcfg: this.state.mcfg.map((m, k) => k === i ? Object.assign({}, m, patch) : m) }); }
  setJob(email, job) {
    this.patchUser(email, { role:'staff', job });
    this.notify(email, 'تم تعيينك: ' + jobName(job) + '. سجّل الخروج ثم الدخول لتفتح لوحة العمل.');
    this.say('تم التعيين: ' + jobName(job));
  }
  fire(email) { this.patchUser(email, { role:'customer', job:null }); this.notify(email, 'تم إنهاء تعيينك كموظف، عاد حسابك حساب عميل.'); this.say('تمت إزالة الصلاحيات'); }
  addMsg(id, from, text, status, img) {
    const me = this.cu();
    this.setState({ tickets: this.state.tickets.map((t) => t.id === id ? Object.assign({}, t, { status, needImg: (from === 'user' && img) ? false : !!t.needImg,
      msgs:t.msgs.concat([{ from, name: from === 'staff' ? me.name : t.user, text, img: img || '', date:stamp(new Date()) }]) }) : t) });
  }
  setDimg(id, url) { this.setState({ dimg:Object.assign({}, this.state.dimg, { [id]:url }) }); }
  requestImg(id) {
    const t = this.state.tickets.find((x) => x.id === id);
    if (!t) return;
    this.addMsg(id, 'staff', 'من فضلك أرسل صورة توضح المشكلة (لقطة شاشة أو إيصال الدفع) من زر «إرفاق صورة» أسفل هذه الرسالة.', 'answered');
    this.setState({ tickets: this.state.tickets.map((x) => x.id === id ? Object.assign({}, x, { needImg:true }) : x) });
    this.notify(t.email, 'طلب منك الدعم صورة في التذكرة رقم ' + t.no + '. افتح الدعم الفني وأرفق الصورة.');
    this.say('تم طلب صورة من الزبون');
  }


  extraVals2(s, u) {
    const mood = s.petOk ? 'like' : (s.petErr ? 'sad' : (s.petFocus === 'pw' ? (s.showPw ? 'peek' : 'shy') : ((s.petFocus === 'em' || s.petFocus === 'fn') ? 'happy' : 'idle')));
    let px = 0, py = 0;
    if (mood === 'happy') {
      if (s.petFocus === 'em') { px = Math.max(-4, Math.min(5, -4 + s.fEmail.length * 0.45)); py = 3; }
      else { px = Math.max(-5, Math.min(4, 4 - s.fName.length * 0.5)); py = 3; }
    }
    if (mood === 'sad') py = 4;
    const pset = (patch) => { const nx = Object.assign({}, petPref(), patch); lsSet(PET_KEY, nx); this.setState({ petOn:nx.on, petName:nx.name }); };
    const kAmtN = parseInt(String(s.kAmt).replace(/\D/g, '') || '0', 10);
    const kHint = !s.kAmt ? '' : (kAmtN < 5000 ? 'أقل مبلغ لشراء كود هو 5,000 ج.س' : (kAmtN > u.balance ? 'الرصيد غير كافٍ لهذا المبلغ' : ''));
    const myCodes = (s.codes || []).filter((c) => c.owner === u.email).map((c) => ({ code:c.code, amountText:this.fmt(c.amount), chipText: c.used ? 'مستعمل' : 'غير مستعمل', chipBg: c.used ? '#3a1c20' : '#1f3a2a', chipFg: c.used ? '#ff8a8a' : '#7fdc98',
      meta: c.used ? 'استُعمل ' + c.usedAt : 'اشتريته ' + c.created, copy:() => this.tryCopy(c.code, 'تم نسخ الكود') }));
    const guide = [
      ['اشحن محفظتك', 'من الرئيسية اضغط «تغذية المحفظة» واختر طريقة الإيداع (بنكك أو كاشي أو برافو)، ثم اكتب المبلغ وأرسل رقم العملية وصورة الإيصال. وإن كان معك كرت شحن فاكتب كوده في «كرت شحن» ليُشحن رصيدك فوراً.', 'افتح الإيداع', ICON.wallet, () => this.setState({ sub:'dep', dstep:0, sheet:null })],
      ['وثّق حسابك', 'من الإعدادات اضغط «توثيق الحساب»، صوّر مستندك (بطاقة أو جواز) ثم وجهك. بعد الاعتماد تُفتح لك كل المنتجات وطرق الإيداع.', 'ابدأ التوثيق', ICON.shield, () => this.setState({ sub:'verify', vstep:0 })],
      ['اشترِ منتجاً', 'من تبويب «الخدمات» اختر المنتج ثم الباقة، واكتب معرّف حسابك أو بياناتك، ثم «إرسال الطلب». تتبّع حالته من «السجل».', 'افتح الخدمات', ICON.grid, () => this.setState({ sub:null, tab:'services' })],
      ['اشترِ كود شحن لغيرك', 'حوّل جزءاً من رصيدك (من 5,000 ج.س فأكثر) إلى كود من 7 أرقام يُستخدم مرة واحدة فقط، وأعطه لمن تريد.', 'شراء كود', ICON.gift, () => this.setState({ sub:'buy', kDone:null, kAmt:'', kAgree:false })],
      ['غيّر كلمة المرور أو البريد', 'من الإعدادات افتح «الملف الشخصي» واختر تغيير كلمة المرور أو البريد الإلكتروني. تحتاج كلمة مرورك الحالية.', 'افتح الملف الشخصي', ICON.user, () => this.setState({ sub:'profile', pMsg:'', pOld:'', pNew:'', pNew2:'', pEmPass:'', pEmail:u.email })],
      ['حلّ مشكلتك', 'من الإعدادات افتح «الدعم الفني»، اختر نوع المشكلة واكتبها وأرفق صورة إن لزم، أو راسلنا مباشرة على واتساب. احتفظ برقم الطلب عند التواصل.', 'افتح الدعم الفني', ICON.headset, () => this.setState({ sub:'support', supText:'' })]
    ].map((g, i) => ({ n:String(i + 1), title:g[0], text:g[1], btn:g[2], d:g[3], go:g[4], delay:i * 60 }));
    const nCust = s.users.filter((x) => x.role === 'customer' && !x.banned).length;
    return {
      /* الشخصية (الدخول والعائمة) */
      petOn: s.petOn, noPet: !s.petOn, petMood: mood, petPx: px, petPy: py,
      petFoc: () => this.petFoc(), petBlur: () => this.later(() => this.petFoc(), 90),
      petName: s.petName, petCls: s.petOn ? 'on' : '', petHidNow: s.petOn && s.petHid,
      petTog: () => { const on = !s.petOn; if (on) { try { sessionStorage.removeItem('alliiup_pet_hide'); } catch (e) {} } pset({ on }); this.setState({ petHid:false }); this.say(on ? 'تم تفعيل الشخصية التفاعلية' : 'تم إيقاف الشخصية التفاعلية'); },
      petShow: () => { try { sessionStorage.removeItem('alliiup_pet_hide'); } catch (e) {} this.setState({ petHid:false }); this.say('عادت الشخصية'); this.later(() => Pet.greet(), 300); },
      onPetName: (e) => pset({ name:e.target.value.slice(0, 14) }),
      /* شراء كود */
      subBuy: s.sub === 'buy', openBuy: () => this.setState({ sub:'buy', kDone:null, kAmt:'', kAgree:false }), closeBuy: () => this.goBack(),
      kForm: !s.kDone, kDoneOn: !!s.kDone, kBal: this.fmt(u.balance), kEmpty: u.balance <= 0, kAmt: s.kAmt, onKAmt: (e) => this.setState({ kAmt:e.target.value.replace(/\D/g, '').slice(0, 6) }),
      kChips: [5000, 10000, 20000, 50000].map((v) => ({ label:this.fmt(v), cls: kAmtN === v ? 'on' : '', tap:() => this.setState({ kAmt:String(v) }) })),
      kHint, hasKHint: !!kHint, kAgreeCls: s.kAgree ? 'on' : '', kToggle: () => this.setState({ kAgree:!s.kAgree }), kGo: () => this.buyCode(), kOp: s.kBusy ? '.6' : '1',
      kDoneCode: s.kDone ? s.kDone.code : '', kDoneAmt: s.kDone ? this.fmt(s.kDone.amount) : '', kDoneBal: this.fmt(u.balance),
      kCopy: () => { if (s.kDone) this.tryCopy(s.kDone.code, 'تم نسخ الكود'); }, kAgain: () => this.setState({ kDone:null }), kHome: () => this.setState({ sub:null, tab:'home' }),
      myCodes, hasMyCodes: myCodes.length > 0,
      /* الدليل */
      subGuide: s.sub === 'guide', guideRows: guide, openGuide: () => this.setState({ sub:'guide', guideFirst:false }), closeGuide: () => this.goBack(),
      guideTitle: s.guideFirst ? 'مرحباً بك في Alliiup 👋' : 'دليل استخدام الموقع', guideSub: s.guideFirst ? 'أنشأت حسابك بنجاح. هذه خطواتك الأولى، اضغط أي زر لتجربتها الآن.' : 'كل ما تحتاجه خطوة بخطوة.', guideBtn: s.guideFirst ? 'ابدأ الاستخدام' : 'تم',
      guideDone: () => this.setState({ sub:null, tab:'home', guideFirst:false }),
      /* لوحة المدير: واتساب والتنبيه العام */
      waSupIn: s.waSupIn, waForgotIn: s.waForgotIn, onWaSup: (e) => this.setState({ waSupIn:e.target.value }), onWaForgot: (e) => this.setState({ waForgotIn:e.target.value }),
      waSupState: s.waSupIn.trim() ? (waUrl(s.waSupIn) ? 'الرابط صالح ✓' : 'الرابط غير صالح') : 'غير مضبوط', waForgotState: s.waForgotIn.trim() ? (waUrl(s.waForgotIn) ? 'الرابط صالح ✓' : 'الرابط غير صالح') : 'غير مضبوط: يُستخدم رابط الدعم الفني',
      waSupBad: !!s.waSupIn.trim() && !waUrl(s.waSupIn), waForgotBad: !!s.waForgotIn.trim() && !waUrl(s.waForgotIn),
      saveWa: () => this.saveWa(), testWaSup: () => this.openWa('sup', 'اختبار من لوحة المدير', s.waSupIn.trim()), testWaForgot: () => this.openWa('forgot', 'اختبار من لوحة المدير', (s.waForgotIn.trim() || s.waSupIn.trim())),
      bcText: s.bcText, onBcText: (e) => this.setState({ bcText:e.target.value.slice(0, 300), bcAsk:false }), bcLen: s.bcText.length, bcCount: nCust,
      bcBtn: s.bcAsk ? 'تأكيد الإرسال إلى: ' + nCust : 'إرسال التنبيه', bcSend: () => this.sendBc(), bcAskOn: s.bcAsk, bcCancel: () => this.setState({ bcAsk:false }),
      bcHist: (s.cfg.bcasts || []).map((b) => ({ text:b.text, meta:b.date + ' · وصل إلى: ' + b.count, recall:() => this.recallBc(b.id) })), hasBcHist: (s.cfg.bcasts || []).length > 0
    };
  }
  extraVals(s, u) {
    const kinds = [['tech','مشكلة فنية'],['order','مشكلة في طلب'],['other','مشكلة أخرى']];
    const lockLeft = Math.max(0, Math.ceil((s.cdLock - Date.now()) / 1000));
    const home = () => this.setState({ sub:null, tab:'home' });
    const cdAmtN = parseInt(String(s.cdAmt).replace(/\D/g, '') || '0', 10);
    const filt = s.cdFilter;
    const cdSrc = (s.codes || []).filter((c) => filt === 'all' || (filt === 'free' ? !c.used : c.used));
    const wa = (text) => this.openWa('sup', text);
    const waText = () => {
      const kl = this.kindLabel(s.supKind);
      const ord = s.supKind === 'order' ? s.supOrd.replace(/\D/g, '') : '';
      return 'مرحباً، لدي ' + (kl || 'استفسار') + (ord ? ' بخصوص الطلب رقم ' + ord : '') + (s.supText.trim() ? ':\n' + s.supText.trim() : '.') + '\nحسابي في Alliiup: ' + u.email + '\nرقم محفظتي: ' + u.wid;
    };
    return {
      /* --- customer: card code --- */
      closeCard: () => this.goBack(),
      openCardPage: () => this.setState({ sub:'card', cdDone:null, cdIn:'' }),
      cdFormOn: !s.cdDone, cdDoneOn: !!s.cdDone,
      cdIn: s.cdIn, onCdIn: (e) => this.setState({ cdIn:e.target.value.replace(/\D/g, '').slice(0, 7) }),
      cdOp: s.cdIn.length === 7 ? '1' : '.55', cdGo: () => this.redeemCard(),
      cdLockOn: lockLeft > 0, cdLockText: 'محاولات كثيرة خاطئة. حاول بعد ' + lockLeft + ' ثانية.',
      cdDoneAmt: s.cdDone ? this.fmt(s.cdDone.amt) : '', cdDoneBal: s.cdDone ? this.fmt(s.cdDone.bal) : '', cdDoneNo: s.cdDone ? '#' + s.cdDone.no : '',
      cdAgain: () => this.setState({ cdDone:null, cdIn:'' }), cdHome: home,

      /* --- sound / install / delete account --- */
      soundCls: s.sound ? 'on' : '', soundTog: () => this.toggleSound(),
      playWallet: () => Snd.play('wallet', true), playDone: () => Snd.play('done', true), playNo: () => Snd.play('no', true),
      showInstall: !OS.standalone() && !s.installed && !s.instHide, installApp: () => this.installApp(), installHide: () => this.hideInstall(),
      installNote: OS.os === 'ios' ? 'يعمل على iPhone وiPad بخطوتين' : (OS.os === 'android' ? 'يعمل على Android بضغطة واحدة' : 'يعمل كتطبيق على جهازك'),
      instCls: s.sheet === 'install' ? 'open' : '',
      instTitle: OS.os === 'ios' ? 'التثبيت على iPhone' : (OS.os === 'android' ? 'التثبيت على Android' : 'تثبيت التطبيق'),
      instInApp: OS.inApp,
      instSteps: (OS.os === 'ios' ? [
        OS.safari ? 'اضغط زر المشاركة (المربع الذي يخرج منه سهم) في أسفل Safari، وعلى iPad في أعلاه.' : 'افتح الموقع في Safari، ثم اضغط زر المشاركة (المربع الذي يخرج منه سهم).',
        'مرّر القائمة للأسفل واختر «إضافة إلى الشاشة الرئيسية».',
        'اضغط «إضافة»، ثم افتح Alliiup من الشاشة الرئيسية كأي تطبيق.'
      ] : (OS.os === 'android' ? [
        'اضغط زر القائمة ⋮ في أعلى Chrome.',
        'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
        'اضغط «تثبيت»، ثم افتح Alliiup من الشاشة الرئيسية.'
      ] : [
        'في Chrome أو Edge اضغط أيقونة التثبيت في شريط العنوان.',
        'أو من قائمة المتصفح اختر «تثبيت Alliiup».',
        'للهاتف افتح الموقع من جوالك ثم كرّر الخطوات.'
      ])).map((t, i) => ({ n:i + 1, text:t })),
      delMeRows: s.delMeOpen ? '1fr' : '0fr', delMeTog: () => this.setState({ delMeOpen:!s.delMeOpen, delMePw:'' }),
      delMeBal: this.fmt(u.balance), delMePw: s.delMePw, onDelMePw: (e) => this.setState({ delMePw:e.target.value }), delMeGo: () => this.deleteMe(),
      /* --- support kinds + whatsapp --- */
      supKinds: kinds.map((k) => ({ label:k[1], cls: s.supKind === k[0] ? 'on' : '', tap:() => this.setState({ supKind:k[0] }) })),
      supOrdOn: s.supKind === 'order', supOrd: s.supOrd, onSupOrd: (e) => this.setState({ supOrd:e.target.value.replace(/\D/g, '').slice(0, 8) }),
      supWa: () => wa(waText()),
      /* --- admin: cards page --- */
      cdAmt: cdAmtN ? this.fmt(cdAmtN) : '', onCdAmt: (e) => this.setState({ cdAmt:e.target.value.replace(/\D/g, '').slice(0, 6) }),
      cdChips: [1000, 5000, 10000, 50000].map((v) => ({ label:this.fmt(v), cls: cdAmtN === v ? 'on' : '', tap:() => this.setState({ cdAmt:String(v) }) })),
      cdGen: () => this.genCode(),
      cdNewOn: !!s.cdNew, cdNewCode: s.cdNew ? s.cdNew.code : '', cdNewAmt: s.cdNew ? this.fmt(s.cdNew.amount) : '',
      cdNewCopy: () => { if (s.cdNew) this.tryCopy(s.cdNew.code, 'تم نسخ الكود'); }, cdNewClose: () => this.setState({ cdNew:null }),
      cdFilters: [['free','غير مستعملة','#7fdc98'],['used','مستعملة','#ff8a8a'],['all','الكل','#cf8bff']].map((f) => ({ label:f[1], cls: filt === f[0] ? 'on' : '', tap:() => this.setState({ cdFilter:f[0] }) })),
      cdFree: (s.codes || []).filter((c) => !c.used).length, cdUsed: (s.codes || []).filter((c) => c.used).length,
      noCdRows: cdSrc.length === 0,
      cdRows: cdSrc.map((c) => ({ code:c.code, amountText:this.fmt(c.amount), chipText: c.used ? 'مستعمل' : 'غير مستعمل', chipBg: c.used ? '#3a1c20' : '#1f3a2a', chipFg: c.used ? '#ff8a8a' : '#7fdc98',
        meta: (c.owner ? 'اشتراه الزبون ' + (c.ownerName || c.owner) + ' · ' : '') + (c.used ? 'استعمله ' + (c.usedName || c.usedBy) + ' · ' + c.usedAt + ' · عملية #' + c.no : 'أُنشئ ' + c.created + (c.owner ? '' : ' · بواسطة ' + c.by)),
        canDel: !c.used && !c.owner, copy:() => this.tryCopy(c.code, 'تم نسخ الكود'), del:() => this.delCode(c.id) }))
    };
  }


  /* ---------- الصوت + المزامنة بين التبويبات + تثبيت التطبيق ---------- */
  initDevice() {
    ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => document.addEventListener(ev, () => Snd.unlock(), { passive:true }));
    window.addEventListener('storage', (e) => this.onStore(e));
    document.addEventListener('click', (e) => { const t = e.target && e.target.closest ? e.target.closest('[data-copy]') : null; if (t) this.tryCopy(t.getAttribute('data-copy'), t.getAttribute('data-msg') || 'تم النسخ'); });
    Pet.init({ onHide: () => this.setState({ petHid:true }) });
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); this._bip = e; this.setState({ canPrompt:true }); });
    window.addEventListener('appinstalled', () => { this._bip = null; this.setState({ installed:true, canPrompt:false, sheet:null }); this.say('تم تثبيت التطبيق'); });
    try { if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && document.querySelector('link[rel="manifest"][href="manifest.webmanifest"]')) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
  }
  onStore(e) {
    if (e.key !== STORE_KEY || !e.newValue) return;
    let d; try { d = JSON.parse(e.newValue); } catch (x) { return; }
    if (!d || !d.users || !d.reqs || !d.tickets) return;
    const cur = this.state.cur;
    const had = cur ? ((this.state.users.find((x) => x.email === cur) || {}).notifs || []).map((n) => n.id) : [];
    const base = migrate({ users:d.users, reqs:d.reqs, tickets:d.tickets, svcs:d.svcs || this.state.svcs, mcfg:d.mcfg || this.state.mcfg, seq:d.seq, tseq:d.tseq });
    this._noSave = true;
    this.setState({ users:base.users, reqs:base.reqs, tickets:base.tickets, svcs:base.svcs, mcfg:base.mcfg, seq:base.seq, tseq:base.tseq, codes:d.codes || [], cfg:d.cfg || this.state.cfg });
    this._noSave = false;
    if (!cur) return;
    const me = base.users.find((x) => x.email === cur);
    if (!me || me.banned) { this.logout(); return; }
    const fresh = (me.notifs || []).find((n) => had.indexOf(n.id) < 0 && !n.read);
    if (fresh) Snd.play(fresh.kind || 'info');
  }
  toggleSound() {
    const on = !this.state.sound;
    lsSet(SOUND_KEY, on ? 1 : 0);
    this.setState({ sound:on });
    if (on) Snd.play('done', true);
    this.say(on ? 'تم تفعيل صوت الإشعارات' : 'تم إيقاف صوت الإشعارات');
  }
  async installApp() {
    const bp = this._bip;
    if (bp) {
      try { bp.prompt(); const r = await bp.userChoice; if (r && r.outcome === 'accepted') this.say('جارٍ تثبيت التطبيق…'); } catch (e) {}
      this._bip = null; this.setState({ canPrompt:false }); return;
    }
    this.setState({ sheet:'install' });
  }
  hideInstall() { lsSet('alliiup_inst_hide', 1); this.setState({ instHide:true }); }

  /* ---------- حذف الحساب ---------- */
  deleteMe() {
    const s = this.state, u = this.cu();
    if (u.role !== 'customer') return this.shakeSay('حسابات الإدارة والموظفين لا تُحذف من هنا');
    if (s.delMePw !== u.pass) return this.shakeSay('كلمة المرور غير صحيحة');
    this.setState({ users:s.users.filter((x) => x.email !== u.email), delMeOpen:false, delMePw:'' });
    this.logout();
    this.say('تم حذف حسابك نهائياً');
  }
  askDelAcct(email) {
    if (this.state.delAsk === email) return this.deleteAcct(email);
    this.setState({ delAsk:email });
    this.later(() => { if (this.state.delAsk === email) this.setState({ delAsk:null }); }, 4000);
  }
  deleteAcct(email) {
    const me = this.cu(), s = this.state, t = s.users.find((x) => x.email === email);
    if (me.role !== 'admin') return this.say('حذف الحسابات للمدير فقط');
    if (!t || t.role === 'admin' || t.email === me.email) return this.say('لا يمكن حذف هذا الحساب');
    this.setState({ users:s.users.filter((x) => x.email !== email),
      reqs:s.reqs.filter((r) => !(r.email === email && r.status === 'pending')),
      tickets:s.tickets.filter((x) => !(x.email === email && x.status === 'open')),
      delAsk:null, acctOpen:null, tOpen:null, tuSel: s.tuSel === email ? '' : s.tuSel });
    this.say('تم حذف الحساب: ' + t.name);
  }

  /* ---------- الرجوع: السحب من الحافة أو زر الرجوع يبقى داخل التطبيق ---------- */
  navSnap() { const s = this.state; return { screen:s.screen, tab:s.tab, sub:s.sub, sheet:s.sheet, atab:s.atab, dstep:s.dstep, vstep:s.vstep }; }
  navKeyOf(o) { return [o.screen, o.tab, o.sub, o.sheet, o.atab, o.dstep, o.vstep].join('|'); }
  initNav() {
    this._sess = 1; this._snaps = [this.navSnap()]; this._idx = 0; this._ignore = 0; this._navLock = false; this._exitUntil = 0; this._leaving = false;
    try { history.replaceState({ g:1 }, ''); history.pushState({ g:2 }, ''); history.pushState({ i:0, sess:this._sess }, ''); } catch (e) {}
    window.addEventListener('popstate', (e) => this.onPop(e));
    this.initSwipe();
  }
  navTrack() {
    if (!this._snaps || this._navLock) return;
    const snap = this.navSnap(), cur = this._snaps[this._idx];
    if (this.navKeyOf(snap) === this.navKeyOf(cur)) return;
    if (snap.screen === 'login' || cur.screen === 'login') {
      this._sess++; this._snaps = [snap]; this._idx = 0;
      try { history.replaceState({ i:0, sess:this._sess }, ''); } catch (e) {}
      return;
    }
    const prev = this._snaps[this._idx - 1];
    if (prev && this.navKeyOf(snap) === this.navKeyOf(prev)) {
      this._idx--; this._ignore++;
      try { history.back(); } catch (e) { this._ignore--; }
      return;
    }
    if (snap.sub === 'success') {
      this._snaps[this._idx] = snap;
      try { history.replaceState({ i:this._idx, sess:this._sess }, ''); } catch (e) {}
      return;
    }
    this._snaps = this._snaps.slice(0, this._idx + 1); this._snaps.push(snap); this._idx++;
    try { history.pushState({ i:this._idx, sess:this._sess }, ''); } catch (e) {}
  }
  onPop(e) {
    if (this._ignore > 0) { this._ignore--; return; }
    const st = e.state || {};
    const top = () => { try { history.pushState({ i:this._idx, sess:this._sess }, ''); } catch (x) {} };
    if (st.g === 2) {
      if (Date.now() < this._exitUntil) { this._leaving = true; try { history.back(); } catch (x) {} return; }
      this._exitUntil = Date.now() + 2500;
      this.say('اسحب مرة أخرى للخروج من الموقع');
      top(); return;
    }
    if (st.g === 1) {
      if (this._leaving) {
        try { history.back(); } catch (x) {}
        this.later(() => { this._leaving = false; this._exitUntil = 0; try { history.pushState({ g:2 }, ''); } catch (y) {} top(); }, 700);
        return;
      }
      try { history.pushState({ g:2 }, ''); } catch (x) {} top(); return;
    }
    if (st.sess !== this._sess) { try { history.back(); } catch (x) { top(); } return; }  /* بقايا جلسة قديمة: نتخطاها حتى نصل للحارس */
    if (typeof st.i !== 'number' || !this._snaps[st.i]) return;
    this._idx = st.i;
    const patch = Object.assign({}, this._snaps[st.i]);
    if (patch.sub === 'dep' && patch.dstep > 0 && !this.state.dAmt) patch.dstep = 0;
    this._navLock = true; this.setState(patch); this._navLock = false;
  }
  goBack() {
    const s = this.state;
    if (this._idx > 0) { try { history.back(); return; } catch (e) {} }
    if (s.sub || s.sheet || s.tab !== 'home') { this.setState({ sub:null, sheet:null, tab:'home' }); return; }
    try { history.back(); } catch (e) {}
  }
  initSwipe() {
    const hint = document.createElement('div');
    hint.className = 'swipehint';
    hint.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>';
    document.body.appendChild(hint);
    let sx = 0, sy = 0, edge = 0, on = false, pull = 0;
    const hide = () => { hint.style.opacity = '0'; hint.style.transform = 'translateX(0)'; };
    document.addEventListener('touchstart', (e) => {
      const t = e.touches[0]; sx = t.clientX; sy = t.clientY; pull = 0;
      edge = sx <= 28 ? 1 : (sx >= window.innerWidth - 28 ? 2 : 0);
      on = !!edge && this.state.screen !== 'login';
      hint.style.left = edge === 1 ? '0' : 'auto'; hint.style.right = edge === 2 ? '0' : 'auto';
      hint.firstChild.style.transform = edge === 1 ? 'scaleX(-1)' : 'none';
    }, { passive:true });
    document.addEventListener('touchmove', (e) => {
      if (!on) return;
      const t = e.touches[0], dx = t.clientX - sx, dy = Math.abs(t.clientY - sy);
      pull = edge === 1 ? dx : -dx;
      if (dy > 80 && pull < 50) { on = false; hide(); return; }
      if (pull > 6) {
        const m = Math.min(pull, 110) * 0.55;
        hint.style.opacity = String(Math.min(1, pull / 80));
        hint.style.transform = 'translateX(' + (edge === 1 ? m - 4 : -(m - 4)) + 'px) scale(' + (pull >= 80 ? 1.15 : 1) + ')';
      }
    }, { passive:true });
    const end = () => { if (on && pull >= 80) this.goBack(); on = false; hide(); };
    document.addEventListener('touchend', end, { passive:true });
    document.addEventListener('touchcancel', () => { on = false; hide(); }, { passive:true });
  }

  /* ---------- كروت شحن المحفظة ---------- */
  rand7() { let r; try { const a = new Uint32Array(1); crypto.getRandomValues(a); r = a[0] % 9000000; } catch (e) { r = Math.floor(Math.random() * 9000000); } return String(1000000 + r); }
  shakeSay(msg) { this.setState({ ctaShake:true }); this.later(() => this.setState({ ctaShake:false }), 500); this.say(msg); }
  kindLabel(k) { return ({ tech:'مشكلة فنية', order:'مشكلة في طلب', other:'مشكلة أخرى' })[k] || ''; }
  genCode() {
    const s = this.state, me = this.cu();
    if (me.role !== 'admin') return this.say('إنشاء الكروت للمدير فقط');
    const amt = parseInt(String(s.cdAmt).replace(/\D/g, '') || '0', 10);
    if (amt < 100) return this.say('اكتب مبلغاً لا يقل عن 100 ج.س');
    if (amt > 800000) return this.say('المبلغ أكبر من الحد الأقصى للمحفظة 800,000 ج.س');
    const taken = {}; s.codes.forEach((c) => { taken[c.code] = 1; });
    let code = '', n = 0;
    do { code = this.rand7(); n++; } while (taken[code] && n < 50);
    if (taken[code]) return this.say('تعذّر إنشاء كود فريد، حاول مرة أخرى');
    const c = { id:'c' + Date.now() + n, code, amount:amt, created:stamp(new Date()), by:me.name, used:false };
    this.setState({ codes:[c].concat(s.codes), cdNew:c, cdAmt:'', cdFilter:'free' });
    this.say('تم إنشاء الكود');
  }
  delCode(id) {
    if (this.cu().role !== 'admin') return;
    const c = this.state.codes.find((x) => x.id === id);
    if (!c || c.used) return this.say('لا يمكن حذف كود مستعمل');
    this.setState({ codes:this.state.codes.filter((x) => x.id !== id), cdNew: this.state.cdNew && this.state.cdNew.id === id ? null : this.state.cdNew });
    this.say('تم حذف الكود');
  }
  redeemCard() {
    const s = this.state, u = this.cu();
    if (s.cdDone) return;
    const wait = Math.ceil((s.cdLock - Date.now()) / 1000);
    if (wait > 0) return this.shakeSay('محاولات كثيرة خاطئة، انتظر ' + wait + ' ثانية');
    const code = s.cdIn.replace(/\D/g, '');
    if (code.length !== 7) return this.shakeSay('الكود مكوّن من 7 أرقام');
    const c = s.codes.find((x) => x.code === code);
    if (!c) {
      const tries = s.cdTries + 1;
      this.setState(tries >= 5 ? { cdTries:0, cdLock:Date.now() + 30000 } : { cdTries:tries });
      return this.shakeSay('الكود غير صحيح');
    }
    if (c.used) return this.shakeSay('كود مستعمل، لا يمكن استخدامه مرة أخرى');
    if (u.balance + c.amount > 800000) return this.shakeSay('الشحن يتجاوز الحد الأقصى لرصيد المحفظة 800,000 ج.س');
    const now = new Date(), no = this.nextNo();
    const ref = 'CRD-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
    const req = { id:'q' + Date.now(), no, type:'card', email:u.email, user:u.name, line:'كرت شحن', amount:c.amount, net:c.amount, ref, date:stamp(now), status:'ok' };
    this.patchUser(u.email, (x) => ({ balance:x.balance + c.amount, items:[{ id:Date.now(), no, title:'شحن بكرت', ref, date:stamp(now), amount:c.amount, st:'ok', kind:'dep' }].concat(x.items) }));
    this.notify(u.email, 'تم شحن محفظتك ' + this.fmt(c.amount) + ' ج.س بالكرت (عملية رقم ' + no + ').', 'wallet');
    if (c.owner && c.owner !== u.email) this.notify(c.owner, 'تم استعمال الكود ' + c.code + ' الذي اشتريته (' + this.fmt(c.amount) + ' ج.س).', 'done');
    this.setState({ codes:this.state.codes.map((x) => x.id === c.id ? Object.assign({}, x, { used:true, usedBy:u.email, usedName:u.name, usedAt:stamp(now), no }) : x),
      reqs:[req].concat(this.state.reqs), cdTries:0, cdIn:'', cdDone:{ no, amt:c.amount, bal:u.balance + c.amount } });
  }


  /* ---------- نسيت كلمة المرور: التواصل مع الدعم على واتساب ---------- */
  startForgot() { this.setState({ authMode:'forgot' }); }
  waTarget(kind) {
    const c = this.state.cfg || {}, g = (window.ALLIIUP && window.ALLIIUP.whatsapp) || '';
    return kind === 'forgot' ? (c.waForgot || c.waSup || g) : (c.waSup || g);
  }
  openWa(kind, text, raw) {
    const url = waUrl(raw || this.waTarget(kind), text);
    if (!url) return this.say('لم يُضبط رابط واتساب بعد، تواصل مع الإدارة');
    const w = window.open(url, '_blank', 'noopener');
    if (!w) { try { location.href = url; } catch (e) {} }
  }
  openWhatsApp() {
    const email = this.state.fEmail.trim();
    this.openWa('forgot', 'مرحباً، نسيت كلمة المرور لحسابي في Alliiup.' + (email ? '\nالبريد: ' + email : ''));
  }
  saveWa() {
    const s = this.state; if (this.cu().role !== 'admin') return;
    const a = s.waSupIn.trim(), b = s.waForgotIn.trim();
    if (a && !waUrl(a)) return this.shakeSay('رابط واتساب الدعم غير صحيح. اكتب رابط wa.me أو رقماً بصيغة دولية');
    if (b && !waUrl(b)) return this.shakeSay('رابط واتساب «نسيت كلمة المرور» غير صحيح. اكتب رابط wa.me أو رقماً بصيغة دولية');
    this.setState({ cfg:Object.assign({}, s.cfg, { waSup:a, waForgot:b }) });
    this.say('تم حفظ روابط واتساب');
  }
  /* ---------- تنبيه عام لكل الزبائن ---------- */
  sendBc() {
    const s = this.state, me = this.cu(); if (me.role !== 'admin') return;
    const text = s.bcText.trim();
    if (text.length < 3) return this.shakeSay('اكتب نص التنبيه أولاً');
    const n = s.users.filter((x) => x.role === 'customer' && !x.banned).length;
    if (!n) return this.shakeSay('لا يوجد زبائن لإرسال التنبيه إليهم');
    if (!s.bcAsk) { this.setState({ bcAsk:true }); return; }
    const d = stamp(new Date()), id = 'b' + Date.now();
    const users = s.users.map((x) => (x.role === 'customer' && !x.banned) ? Object.assign({}, x, { notifs:[{ id:id + x.email, title:'رسالة من المتجر', text, kind:'info', date:d, read:false, bc:id }].concat(x.notifs || []) }) : x);
    const cfg = Object.assign({}, s.cfg, { bcasts:[{ id, text, date:d, count:n, by:me.name }].concat((s.cfg.bcasts || []).slice(0, 29)) });
    this.setState({ users, cfg, bcText:'', bcAsk:false });
    this.say('تم إرسال التنبيه إلى: ' + n);
  }
  recallBc(id) {
    const s = this.state; if (this.cu().role !== 'admin') return;
    this.setState({ users:s.users.map((x) => (x.notifs || []).some((n) => n.bc === id) ? Object.assign({}, x, { notifs:x.notifs.filter((n) => n.bc !== id) }) : x),
      cfg:Object.assign({}, s.cfg, { bcasts:(s.cfg.bcasts || []).filter((b) => b.id !== id) }) });
    this.say('تم سحب التنبيه من إشعارات الزبائن');
  }
  /* ---------- شراء كود شحن من رصيد المحفظة ---------- */
  buyCode() {
    const s = this.state, u = this.cu();
    if (s.kBusy) return;
    const amt = parseInt(String(s.kAmt).replace(/\D/g, '') || '0', 10);
    if (u.balance <= 0) return this.shakeSay('محفظتك فارغة، اشحنها أولاً لتتمكن من شراء كود');
    if (amt < 5000) return this.shakeSay('أقل مبلغ لشراء كود هو 5,000 ج.س');
    if (amt > 800000) return this.shakeSay('أكبر مبلغ للكود الواحد 800,000 ج.س');
    if (amt > u.balance) return this.shakeSay('الرصيد غير كافٍ لشراء كود بهذا المبلغ');
    if (!s.kAgree) return this.shakeSay('أكّد أنك فهمت أن الكود يُستخدم مرة واحدة فقط');
    this.setState({ kBusy:true });
    this.later(() => {
      const st = this.state, me = this.cu(), now = new Date();
      if (me.balance < amt) { this.setState({ kBusy:false }); return this.shakeSay('الرصيد غير كافٍ لشراء كود بهذا المبلغ'); }
      const taken = {}; st.codes.forEach((c) => { taken[c.code] = 1; });
      let code = '', n = 0;
      do { code = this.rand7(); n++; } while (taken[code] && n < 50);
      if (taken[code]) { this.setState({ kBusy:false }); return this.say('تعذّر إنشاء كود فريد، حاول مرة أخرى'); }
      const no = this.nextNo();
      const ref = 'BCD-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const c = { id:'c' + Date.now() + n, code, amount:amt, created:stamp(now), by:me.name, owner:me.email, ownerName:me.name, buyNo:no, used:false };
      this.patchUser(me.email, (x) => ({ balance:x.balance - amt, items:[{ id:Date.now(), no, title:'شراء كود شحن', ref, date:stamp(now), amount:amt, st:'ok', kind:'bcode' }].concat(x.items) }));
      this.notify(me.email, 'تم شراء كود شحن بقيمة ' + this.fmt(amt) + ' ج.س (طلب رقم ' + no + '). الكود: ' + code + '. يُستخدم مرة واحدة فقط.', 'done');
      this.setState({ codes:[c].concat(st.codes), kDone:c, kAmt:'', kAgree:false, kBusy:false });
    }, 800);
  }
  /* ---------- فاتورة الطلب (صورة PNG) ---------- */
  async makeInvoice(x) {
    const u = this.cu(), en = window.__getLang && window.__getLang() === 'en';
    const T = (t) => (window.__tr ? window.__tr(t) : t);
    try { if (document.fonts && document.fonts.load) await document.fonts.load('700 30px Cairo'); } catch (e) {}
    const W = 900, H = 1400, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), F = "Cairo,'Segoe UI',Tahoma,sans-serif";
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    const gr = g.createLinearGradient(0, 0, W, 240); gr.addColorStop(0, '#9b30d9'); gr.addColorStop(1, '#5b1d99');
    g.fillStyle = gr; g.fillRect(0, 0, W, 240);
    g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round';
    const lx = en ? 70 : W - 160, ly = 70;
    g.beginPath(); g.moveTo(lx, ly + 90); g.lineTo(lx + 45, ly); g.lineTo(lx + 90, ly + 90); g.moveTo(lx + 20, ly + 62); g.lineTo(lx + 70, ly + 62); g.stroke();
    g.fillStyle = '#f59e0b'; g.beginPath(); g.arc(lx + 98, ly + 6, 8, 0, 7); g.fill();
    const al = en ? 'left' : 'right', ex = en ? 190 : W - 190;
    const txt = (t, xx, yy, size, w, col, align, ltr) => { g.font = w + ' ' + size + 'px ' + F; g.fillStyle = col; g.textAlign = align; g.direction = (ltr || /^[\x00-\x7F]*$/.test(t)) ? 'ltr' : (en ? 'ltr' : 'rtl'); g.fillText(t, xx, yy); };
    txt('Alliiup', ex, 112, 52, '800', '#fff', al, true);
    txt(T('فاتورة'), ex, 176, 40, '700', '#e9d5ff', al);
    const ok = x.st === 'ok', rej = x.st === 'rej';
    const stTxt = ok ? T('تم التنفيذ') : (rej ? T('مرفوض') : T('قيد المراجعة'));
    const stCol = ok ? '#15803d' : (rej ? '#b91c1c' : '#b45309'), stBg = ok ? '#dcfce7' : (rej ? '#fee2e2' : '#fef3c7');
    const bx = en ? W - 330 : 60, bw = 270;
    g.fillStyle = stBg; g.beginPath(); g.roundRect ? g.roundRect(bx, 270, bw, 74, 37) : g.rect(bx, 270, bw, 74); g.fill();
    txt(stTxt, bx + bw / 2, 320, 34, '800', stCol, 'center');
    txt(T('رقم الطلب'), en ? 70 : W - 70, 305, 26, '600', '#6b7280', al);
    txt(x.no ? '#' + x.no : '—', en ? 70 : W - 70, 342, 38, '800', '#111827', al, true);
    const kinds = { ord:'طلب خدمة', dep:'إيداع في المحفظة', bcode:'شراء كود شحن', ver:'توثيق الحساب' };
    const rows = [
      ['رقم العملية', x.ref || '—'], ['النوع', T(kinds[x.kind] || 'عملية')], ['البيان', T(x.title || '')],
      ['المبلغ', this.fmt(x.amount) + '.00 ' + T('ج.س')], ['الحالة', stTxt], ['التاريخ', x.date || ''],
      ['العميل', u.name || ''], ['رقم المحفظة', u.wid || '']
    ];
    let y = 420;
    rows.forEach((r, i) => {
      if (i % 2 === 0) { g.fillStyle = '#f9fafb'; g.fillRect(40, y - 52, W - 80, 92); }
      txt(T(r[0]), en ? 70 : W - 70, y, 28, '600', '#6b7280', al);
      txt(String(r[1]), en ? W - 70 : 70, y, 30, '800', '#111827', en ? 'right' : 'left');
      y += 92;
    });
    g.strokeStyle = '#e5e7eb'; g.lineWidth = 2; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(60, y + 10); g.lineTo(W - 60, y + 10); g.stroke(); g.setLineDash([]);
    const note = ok ? 'تم تنفيذ العملية بنجاح.' : (rej ? (x.kind === 'dep' ? 'تم رفض الطلب.' : 'تم رفض الطلب وأُعيد المبلغ إلى المحفظة.') : 'الطلب قيد المراجعة.');
    txt(T(note), W / 2, y + 70, 28, '700', stCol, 'center');
    txt(T('شكراً لاستخدامك Alliiup'), W / 2, y + 128, 26, '600', '#6b7280', 'center');
    txt(T('احتفظ برقم الطلب عند التواصل مع الدعم الفني'), W / 2, y + 170, 22, '500', '#9ca3af', 'center');
    cv.toBlob((b) => {
      if (!b) return this.say('تعذّر إنشاء الفاتورة');
      const name = 'Alliiup-invoice-' + (x.no || String(x.ref || 'order').replace(/[^\w-]/g, '')) + '.png';
      const viaViewer = () => { this.setState({ viewImg:cv.toDataURL('image/png') }); this.say('اضغط مطولاً على الصورة ثم اختر «حفظ الصورة»'); };
      if (OS.inApp) return viaViewer();
      if (OS.os === 'ios') {
        if (navigator.canShare) { try { const f = new File([b], name, { type:'image/png' }); if (navigator.canShare({ files:[f] })) { navigator.share({ files:[f], title:name }).catch(() => {}); return; } } catch (e) {} }
        return viaViewer();
      }
      const url = URL.createObjectURL(b), a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      this.say('تم تنزيل الفاتورة');
    }, 'image/png');
  }
  /* ---------- تعديل الحساب بواسطة المدير ---------- */
  adminSaveAccount(old) {
    const s = this.state, nw = s.aeEmail.trim().toLowerCase(), pw = s.aePass;
    if (this.cu().role !== 'admin') return this.say('تغيير الحساب للمدير فقط');
    const eCh = !!nw && nw !== old, pCh = pw.length > 0;
    if (!eCh && !pCh) return this.say('لم تغيّر البريد ولا كلمة المرور');
    if (eCh && !EMAIL_RE.test(nw)) return this.say('اكتب بريداً صحيحاً');
    if (eCh && s.users.some((x) => x.email === nw)) return this.say('هذا البريد مستخدم لحساب آخر');
    if (pCh && pw.length < 6) return this.say('كلمة المرور يجب ألا تقل عن 6 أحرف');
    const txt = eCh && pCh ? 'غيّرت الإدارة بريد حسابك إلى ' + nw + ' وكلمة المرور.' : (eCh ? 'غيّرت الإدارة بريد حسابك إلى ' + nw : 'غيّرت الإدارة كلمة مرور حسابك. إن لم تطلب ذلك تواصل مع الدعم.');
    const note = { id:'n' + Date.now(), text:txt, date:stamp(new Date()), read:false };
    this.setState({
      users: s.users.map((x) => x.email === old ? Object.assign({}, x, eCh ? { email:nw } : {}, pCh ? { pass:pw } : {}, { notifs:[note].concat(x.notifs || []) }) : x),
      reqs: eCh ? s.reqs.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x) : s.reqs,
      tickets: eCh ? s.tickets.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x) : s.tickets,
      acctOpen: eCh ? nw : s.acctOpen, aeEmail: eCh ? nw : s.aeEmail, aePass:''
    });
    if (eCh) { const rem = lsGet(SAVED_KEY); if (rem && rem.email === old) lsSet(SAVED_KEY, { email:nw }); }
    this.say(eCh && pCh ? 'تم تغيير البريد وكلمة المرور' : (eCh ? 'تم تغيير بريد الحساب' : 'تم تغيير كلمة مرور الحساب'));
  }
  /* ---------- شحن رصيد زبون يدوياً (للمدير فقط) ---------- */
  topupPick(email) { this.setState({ tuSel:email, tuAsk:false }); }
  topupDo() {
    const s = this.state, me = this.cu(), t = s.users.find((x) => x.email === s.tuSel);
    if (me.role !== 'admin') return this.say('شحن الرصيد اليدوي للمدير فقط');
    if (!t) return this.say('اختر الزبون أولاً');
    const amt = parseInt(String(s.tuAmt).replace(/\D/g, '') || '0', 10);
    if (amt < 1) return this.say('اكتب مبلغاً صحيحاً');
    if (amt > 10000000) return this.say('المبلغ كبير جداً');
    if (!s.tuAsk) { this.setState({ tuAsk:true }); this.say('اضغط مرة أخرى لتأكيد شحن ' + this.fmt(amt) + ' ج.س'); return; }
    const now = new Date(), no = this.nextNo();
    const ref = 'ADJ-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
    const req = { id:'q' + Date.now(), no, type:'adj', email:t.email, user:t.name, line:'شحن رصيد من الإدارة', amount:amt, net:amt, ref, note:s.tuNote.trim(), by:me.name, date:stamp(now), status:'ok' };
    this.patchUser(t.email, (x) => ({ balance:x.balance + amt, items:[{ id:Date.now(), no, title:'شحن رصيد من الإدارة', ref, date:stamp(now), amount:amt, st:'ok', kind:'dep' }].concat(x.items) }));
    this.notify(t.email, 'أضافت الإدارة ' + this.fmt(amt) + ' ج.س إلى محفظتك (عملية رقم ' + no + ').' + (req.note ? ' السبب: ' + req.note : ''), 'wallet');
    this.setState({ reqs:[req].concat(this.state.reqs), tuAmt:'', tuNote:'', tuAsk:false, tuDone:{ no, amt, name:t.name, bal:t.balance + amt } });
    this.say('تم شحن المحفظة بنجاح');
  }
  saveEmail() {
    const s = this.state, me = this.cu(), nw = s.pEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(nw)) return this.setState({ pMsg:'اكتب بريداً صحيحاً' });
    if (s.pEmPass !== me.pass) return this.setState({ pMsg:'كلمة المرور الحالية غير صحيحة' });
    if (nw === me.email) return this.setState({ pMsg:'هذا هو بريدك الحالي' });
    if (s.users.some((x) => x.email === nw)) return this.setState({ pMsg:'هذا البريد مستخدم لحساب آخر' });
    const old = me.email;
    this.setState({
      users: s.users.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      reqs: s.reqs.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      tickets: s.tickets.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      cur:nw, pEmPass:'', pMsg:'تم تغيير البريد إلى ' + nw
    });
    const rem = lsGet(SAVED_KEY); if (rem && rem.email === old) lsSet(SAVED_KEY, { email:nw });
    this.say('تم تغيير البريد الإلكتروني');
  }
  savePass() {
    const s = this.state, me = this.cu();
    if (s.pOld !== me.pass) return this.setState({ pMsg:'كلمة المرور الحالية غير صحيحة' });
    if (s.pNew.length < 6) return this.setState({ pMsg:'كلمة المرور الجديدة يجب ألا تقل عن 6 أحرف' });
    if (s.pNew !== s.pNew2) return this.setState({ pMsg:'كلمتا المرور الجديدتان غير متطابقتين' });
    this.patchUser(me.email, { pass:s.pNew });
    const rem = lsGet(SAVED_KEY); if (rem && rem.email === me.email) lsSet(SAVED_KEY, { email:me.email });
    this.setState({ pOld:'', pNew:'', pNew2:'', pMsg:'تم تغيير كلمة المرور' });
    this.say('تم تغيير كلمة المرور');
  }
  resetAll() {
    if (!this.state.confirmReset) { this.setState({ confirmReset:true }); this.say('اضغط مرة أخرى للتأكيد، سيُمسح كل شيء'); return; }
    lsDel(STORE_KEY); lsDel(SAVED_KEY);
    const b = migrate({ users:seedUsers(), reqs:seedReqs(), tickets:seedTickets(), mcfg:METHODS_DEFAULT.map((m) => Object.assign({}, m)), svcs:defSvcs() });
    this.setState({ users:b.users, reqs:b.reqs, tickets:b.tickets, mcfg:b.mcfg, svcs:b.svcs, seq:b.seq, tseq:b.tseq,
      screen:'login', cur:null, confirmReset:false, fEmail:'', fPass:'', remember:false });
    this.say('أُعيدت البيانات التجريبية');
  }

  /* ---------- حظر الحسابات (للمدير فقط) ---------- */
  banAccount(email, ban) {
    const me = this.cu();
    if (me.role !== 'admin') { this.say('الحظر للمدير فقط'); return; }
    const t = this.state.users.find((x) => x.email === email);
    if (!t || t.role === 'admin' || t.email === me.email) { this.say('لا يمكن حظر هذا الحساب'); return; }
    this.patchUser(email, { banned: !!ban });
    this.setState({ banAsk:null });
    this.say(ban ? 'تم حظر الحساب ولن يستطيع تسجيل الدخول' : 'تم رفع الحظر عن الحساب');
  }
  askBan(email) {
    const t = this.state.users.find((x) => x.email === email);
    if (t && t.banned) return this.banAccount(email, false);
    if (this.state.banAsk === email) return this.banAccount(email, true);
    this.setState({ banAsk:email });
    this.later(() => { if (this.state.banAsk === email) this.setState({ banAsk:null }); }, 4000);
  }

  /* ---------- اختيار تاريخ الميلاد ---------- */
  dobStr(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
  dobText(str) { const a = String(str).split('-'); if (a.length !== 3) return str; return Number(a[2]) + ' ' + MONTHS[Number(a[1]) - 1] + ' ' + a[0]; }
  age(str) { const a = str.split('-').map(Number), n = new Date(); let g = n.getFullYear() - a[0]; if (n.getMonth() + 1 < a[1] || (n.getMonth() + 1 === a[1] && n.getDate() < a[2])) g--; return g; }
  openDob() {
    const a = (this.state.vDob || '2000-01-01').split('-').map(Number);
    this.setState({ pdY:a[0], pdM:a[1], pdD:a[2], sheet:'dob' });
    this.later(() => { document.querySelectorAll('.wcol').forEach((col) => { const el = col.querySelector('.wi.on'); if (el) col.scrollTop = el.offsetTop - col.clientHeight / 2 + el.clientHeight / 2; }); }, 120);
  }
  pickDob(k, v) {
    const s = this.state, p = { pdY:s.pdY, pdM:s.pdM, pdD:s.pdD };
    p[k] = v;
    const max = new Date(p.pdY, p.pdM, 0).getDate();
    if (p.pdD > max) p.pdD = max;
    this.setState(p);
  }
  dobCols() {
    const s = this.state, now = new Date().getFullYear();
    const max = new Date(s.pdY, s.pdM, 0).getDate();
    const years = [], days = [];
    for (let y = now - 16; y >= now - 90; y--) years.push(y);
    for (let d = 1; d <= max; d++) days.push(d);
    const mk = (title, list, key, cur, fmt) => ({ title, items: list.map((v) => ({ txt: fmt ? fmt(v) : String(v), cls: v === cur ? 'wi on' : 'wi', tap: () => this.pickDob(key, v) })) });
    return [mk('اليوم', days, 'pdD', s.pdD), mk('الشهر', [1,2,3,4,5,6,7,8,9,10,11,12], 'pdM', s.pdM, (m) => MONTHS[m - 1]), mk('السنة', years, 'pdY', s.pdY)];
  }
  confirmDob() {
    const s = this.state, str = this.dobStr(s.pdY, s.pdM, s.pdD);
    if (this.age(str) < 18) { this.say('يجب ألا يقل العمر عن 18 سنة'); return; }
    this.setState({ vDob:str, sheet:null });
  }

  renderVals() {
    const s = this.state;
    const u = this.cu();
    const P = this.perm(u);
    const sv = this.svc(s.svcId);
    const h = new Date().getHours();
    const name = u.name || 'ضيف';
    const unread = (u.notifs || []).filter((n) => !n.read).length;
    const ico = (x) => ({ img:x.img || '', hasImg:!!x.img, noImg:!x.img });
    const mkSvc = (x, i) => Object.assign(ico(x), { name:x.name, d:x.d, grad:GRADS[x.g % GRADS.length], delay:i*55, locked: !!x.needVerify && !u.verified, unavail: !x.active, open:() => (x.active ? this.openSvc(x.id) : this.say('هذا المنتج غير متاح حالياً')) });
    const q = s.sQuery.trim();
    const activeSvcs = s.svcs.slice().sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0));
    const svcList = activeSvcs.filter((x) => (s.cat === 'all' || x.cat === s.cat) && (!q || x.name.indexOf(q) > -1)).map(mkSvc);
    const hq = s.hQuery.trim();
    const hist = u.items.filter((x) => !hq || (x.title + x.ref + x.amount + x.date + (x.no || '')).indexOf(hq.replace(/^#/, '')) > -1).map((x, i) => {
      const ok = x.st === 'ok', isOpen = s.open === x.id;
      return {
        title:x.title, ref:x.ref, date:x.date, d:(x.kind === 'dep' || x.kind === 'wd') ? ICON.wallet : ICON.game, noText: x.no ? '#' + x.no : '—', hasNo: !!x.no,
        amountText:this.fmt(x.amount) + '.00', delay:i*70,
        chipText: ok ? 'تمت الموافقة' : (x.st === 'rej' ? 'مرفوض' : 'قيد المراجعة'),
        chipBg: ok ? '#1f3a2a' : (x.st === 'rej' ? '#3a1c20' : '#3b2f14'), chipFg: ok ? '#7fdc98' : (x.st === 'rej' ? '#ff8a8a' : '#ffc766'),
        rot: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', rows: isOpen ? '1fr' : '0fr',
        toggle:() => this.setState({ open: isOpen ? null : x.id }),
        canInvoice: x.st === 'ok' || x.st === 'rej', noInvoice: !(x.st === 'ok' || x.st === 'rej'), invoice: () => this.makeInvoice(x)
      };
    });
    const mkRows = (arr) => arr.map((r, i) => Object.assign({}, r, { bd: i === arr.length - 1 ? '0' : '1px solid #2b2b35' }));
    const tabNames = ['home','services','history','settings'];
    const tabDefs = [['home','الرئيسية',ICON.home],['services','الخدمات',ICON.grid],['history','السجل',ICON.receipt],['settings','الإعدادات',ICON.sliders]];
    const L = s.last || { amt:0, fee:0, net:0, ref:'', txn:'', d0:'', d1:'', gw:'' };
    const score = Math.min(100, 35 + (s.twofa ? 35 : 0) + (s.applock ? 20 : 0) + 10);
    const lim = (label, max, used) => {
      const left = Math.max(0, max - used);
      return { label, max:this.fmt(max), used:this.fmt(used), left:this.fmt(left), pct:Math.max(2, Math.min(100, used / max * 100)).toFixed(1), usedLabel:'المستخدم', leftLabel:'المتبقي' };
    };
    const limits = [lim('الإيداع اليومي', 800000, u.deposited), lim('الإيداع الشهري', 10000000, u.deposited), lim('أقصى رصيد للمحفظة', 800000, u.balance)];
    limits[2].leftLabel = 'يمكن إضافته';
    limits.forEach((l, i) => { l.bd = i === limits.length - 1 ? '0' : '1px solid #2b2b35'; });
    const sheetOpen = s.sheet !== null;
    const meth = s.mcfg[s.dm] || s.mcfg[0];
    const dMax = Math.min(300000, Math.max(0, 800000 - u.balance));
    const dOk1 = s.dAmt >= 1000 && s.dAmt <= dMax;
    const dFee = Math.round(s.dAmt * 0.015);
    const txnOk = s.dTxn.trim().length >= 4;
    const failCta = (m) => { this.setState({ ctaShake:true }); this.later(() => this.setState({ ctaShake:false }), 500); this.say(m); };
    const cp = (k) => (s.copied === k ? ICON.check : ICON.copy);
    const chip = (st) => st === 'pending' ? ['بانتظار القرار', '#3b2f14', '#ffc766'] : (st === 'ok' ? ['تمت الموافقة', '#1f3a2a', '#7fdc98'] : ['مرفوض', '#3a1c20', '#ff8a8a']);
    const typeLabel = { dep:'إيداع', ver:'توثيق', ord:'طلب' };

    /* ---- admin: requests ---- */
    const isAdm = u.role === 'admin';
    const pend = (type) => s.reqs.filter((x) => x.type === type && x.status === 'pending').length;
    const openT = s.tickets.filter((x) => x.status === 'open').length;
    const typeText = { dep:'إيداع محفظة', ver:'توثيق حساب', ord:'شراء منتج' };
    const reqCard = (x, i) => {
      const c = chip(x.status);
      const lines = [['البريد', x.email]];
      const imgs = [];
      const show = (src, label) => { if (src) imgs.push({ src, label, open:() => this.setState({ viewImg:src }) }); };
      if (x.type === 'dep') {
        lines.push(['رقم العملية (من الزبون)', x.txn || '—'], ['المرجع', x.ref], ['الصافي بعد الرسوم', this.fmt(x.net) + ' ج.س']);
        show(x.img, 'إيصال الإيداع');
      } else if (x.type === 'ver') {
        const v = x.vinfo || {};
        lines.push(['الاسم في المستند', v.name || '—'], ['نوع المستند', v.doc || x.line], [v.doc === VDOCS[1] ? 'رقم الجواز' : 'الرقم الوطني', v.no || '—'], ['تاريخ الميلاد', v.dob ? this.dobText(v.dob) : (v.exp || '—')], ['المرجع', x.ref]);
        if (x.dupOf && x.dupOf.length) lines.push(['⚠ رقم مكرر', 'مستخدم في: ' + x.dupOf.join('، ')]);
        show(v.p1, v.doc === VDOCS[1] ? 'صفحة بيانات الجواز' : 'البطاقة (الوجه الأمامي)'); show(v.p2, 'البطاقة (الوجه الخلفي)'); show(v.face, 'صورة الوجه');
      } else {
        if (x.fields && x.fields.length) x.fields.forEach((f) => lines.push([f[0], f[1]]));
        else lines.push(['معرّف الحساب المطلوب شحنه', x.target || '—']);
        lines.push(['المرجع', x.ref]);
      }
      if (x.by) lines.push(['تم القرار بواسطة', x.by + ' · ' + (x.decided || '')]);
      const approveLabel = x.type === 'dep' ? 'قبول وإضافة الرصيد' : (x.type === 'ver' ? 'اعتماد التوثيق' : 'تم تنفيذ الطلب');
      const rejectLabel = x.type === 'dep' ? 'رفض' : 'رفض واسترداد المبلغ';
      return { user:x.user, line:x.line, date:x.date, amountText:this.fmt(x.amount), delay:Math.min(i, 8)*50, pending:x.status === 'pending',
        noText:'#' + x.no, noRaw:String(x.no), typeText:typeText[x.type] || '',
        chipText:c[0], chipBg:c[1], chipFg:c[2], lines: lines.map((a) => ({ k:a[0], v:a[1] })), imgs, noImg: imgs.length === 0 && (x.type === 'dep' || x.type === 'ver'), approveLabel, rejectLabel,
        flagged: !!(x.dupOf && x.dupOf.length), canBan: x.type === 'ver' && x.status === 'pending' && isAdm, rejectBan: () => { this.decide(x.id, false); this.banAccount(x.email, true); },
        approve:() => this.decide(x.id, true), reject:() => this.decide(x.id, false) };
    };
    const rqv = s.rq.trim().toLowerCase().replace(/^#/, '');
    const permReqs = s.reqs.filter((x) => P[x.type]);
    const sortReq = (a, b) => ((String(a.no) === rqv ? 0 : 1) - (String(b.no) === rqv ? 0 : 1)) || ((a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1));
    const reqSrc = rqv ? permReqs.filter((x) => [x.no, x.email, x.user, x.ref, x.txn, x.line, x.target].join(' ').toLowerCase().indexOf(rqv) > -1) : permReqs.filter((x) => x.type === s.rtab);
    const reqList = reqSrc.slice().sort(sortReq).map(reqCard);
    const chips = [['dep','إيداعات المحفظة'],['ver','التوثيق'],['ord','طلبات الخدمات']].filter((c) => P[c[0]]).map((c) => ({
      label:c[1], n:pend(c[0]), hasN:pend(c[0]) > 0, cls: s.rtab === c[0] ? 'on' : '', tap:() => this.setState({ rtab:c[0] }) }));
    const reqPend = (P.dep ? pend('dep') : 0) + (P.ver ? pend('ver') : 0) + (P.ord ? pend('ord') : 0);
    const stats = [];
    if (P.dep) stats.push({ n:pend('dep'), label:'إيداعات معلّقة', color:'#ffc766' });
    if (P.ver) stats.push({ n:pend('ver'), label:'توثيق معلّق', color:'#ffc766' });
    if (P.ord) stats.push({ n:pend('ord'), label:'طلبات معلّقة', color:'#ffc766' });
    if (P.sup) stats.push({ n:openT, label:'رسائل بلا رد', color:'#ff8a8a' });
    const showStats = stats.slice(0, 4);

    /* ---- admin: tabs ---- */
    const subKeys = ['team', 'meth', 'topup', 'cards', 'wa', 'bc', 'set'];
    const curKey = isAdm && subKeys.indexOf(s.atab) > -1 ? 'more' : s.atab;
    const allTabs = isAdm ? [
      ['req','الطلبات',ICON.receipt, true, reqPend],
      ['cust','الزبائن',ICON.user, true, 0],
      ['prod','المنتجات',ICON.grid, true, 0],
      ['sup','الدعم',ICON.headset, true, openT],
      ['more','المزيد',ICON.more, true, 0]
    ] : [
      ['req','الطلبات',ICON.receipt, P.dep || P.ver || P.ord, reqPend],
      ['sup','الدعم',ICON.headset, P.sup, openT],
      ['set','الإعدادات',ICON.sliders, true, 0]
    ];
    const aTabs = allTabs.filter((t) => t[3]).map((t) => ({ label:t[1], d:t[2], badge:t[4], hasBadge:t[4] > 0, cls: curKey === t[0] ? 'on' : '', go:() => { this.setState({ atab:t[0] }); setTimeout(() => { const e = document.getElementById('ascroll'); if (e) e.scrollTop = 0; }, 0); } }));
    const alerts = [];
    if (P.dep && pend('dep')) alerts.push({ text:pend('dep') + ' طلب إيداع بانتظار المراجعة', go:() => this.setState({ sheet:null, atab:'req', rtab:'dep', rq:'' }) });
    if (P.ver && pend('ver')) alerts.push({ text:pend('ver') + ' طلب توثيق بانتظار المراجعة', go:() => this.setState({ sheet:null, atab:'req', rtab:'ver', rq:'' }) });
    if (P.ord && pend('ord')) alerts.push({ text:pend('ord') + ' طلب خدمة بانتظار التنفيذ', go:() => this.setState({ sheet:null, atab:'req', rtab:'ord', rq:'' }) });
    if (P.sup && openT) alerts.push({ text:openT + ' رسالة دعم بلا رد', go:() => this.setState({ sheet:null, atab:'sup', sfilter:'open' }) });
    const alertCount = alerts.length ? alerts.reduce((a, b) => a + parseInt(b.text, 10), 0) : 0;
    const moreCards = isAdm ? [
      ['الفريق والصلاحيات', 'عيّن موظفين وحدّد وظيفة كل واحد', ICON.user, () => this.setState({ atab:'team' }), 'linear-gradient(135deg,#6d3fc9,#45228f)'],
      ['طرق الإيداع وحسابات البنوك', 'أرقام الحسابات وأيقونة كل طريقة', ICON.bank, () => this.setState({ atab:'meth' }), 'linear-gradient(135deg,#d62839,#8f1424)'],
      ['شحن رصيد زبون', 'شحن يدوي لطلب دُفع ولم يصل', ICON.wallet, () => this.setState({ atab:'topup', tuDone:null }), 'linear-gradient(135deg,#1f9d55,#0e6b37)'],
      ['كروت شحن المحفظة', 'أنشئ أكواداً من 7 أرقام بقيمة تحددها', ICON.receipt, () => this.setState({ atab:'cards', cdNew:null }), 'linear-gradient(135deg,#9b30d9,#5b1d99)'],
      ['تنبيه لجميع الزبائن', 'رسالة تظهر في إشعارات كل الزبائن', ICON.bell, () => this.setState({ atab:'bc', bcAsk:false }), 'linear-gradient(135deg,#e5484d,#a1242a)'],
      ['روابط واتساب', 'رابط الدعم الفني ورابط نسيت كلمة المرور', ICON.chat, () => this.setState({ atab:'wa', waSupIn:s.cfg.waSup || '', waForgotIn:s.cfg.waForgot || '' }), 'linear-gradient(135deg,#25d366,#128c7e)'],
      ['الإعدادات والملف الشخصي', 'بريدك وكلمة مرورك', ICON.sliders, () => this.setState({ atab:'set' }), 'linear-gradient(135deg,#3b82f6,#1d4ed8)'],
      ['الانتقال إلى المتجر', 'تصفّح واشترِ كأي زبون', ICON.grid, () => this.setState({ screen:'main', tab:'home', sub:null, sheet:null }), 'linear-gradient(135deg,#f59e0b,#d97706)']
    ].map((c, i) => ({ title:c[0], note:c[1], d:c[2], go:c[3], grad:c[4], delay:i*50 })) : [];
    const subTitles = { team:'الفريق والصلاحيات', meth:'طرق الإيداع وحسابات البنوك', topup:'شحن رصيد زبون', cards:'كروت شحن المحفظة', wa:'روابط واتساب', bc:'تنبيه لجميع الزبائن', set:'الإعدادات والملف الشخصي' };

    /* ---- support ---- */
    const thread = (t) => t.msgs.map((m) => ({ text:m.text, hasText:!!m.text, date:m.date, who: m.from === 'staff' ? 'الدعم · ' + m.name : m.name, mine: m.from === 'staff',
      img:m.img || '', hasImg:!!m.img, open:() => this.setState({ viewImg:m.img }),
      bg: m.from === 'staff' ? '#14291c' : '#26222f', bc: m.from === 'staff' ? '#1f6b3a' : '#3a3447', al: m.from === 'staff' ? 'flex-end' : 'flex-start' }));
    const stChip = (st) => st === 'open' ? ['لم يُرد عليها', '#3b1c20', '#ff8a8a'] : (st === 'answered' ? ['تم الرد عليها', '#1f3a2a', '#7fdc98'] : ['مغلقة', '#2a2a33', '#a8a8b8']);
    const sf = [['open','لم يُرد عليها','#ff8a8a'],['answered','تم الرد عليها','#7fdc98'],['closed','مغلقة','#a8a8b8'],['all','الكل','#cf8bff']];
    const sqv = s.sq.trim().toLowerCase().replace(/^#/, '');
    const supList = s.tickets.filter((t) => sqv ? [t.no, t.email, t.user, t.subject].join(' ').toLowerCase().indexOf(sqv) > -1 : (s.sfilter === 'all' || t.status === s.sfilter));
    const draftOf = (id) => s.drafts[id] || '';
    const setDraft = (id) => (e) => this.setState({ drafts:Object.assign({}, this.state.drafts, { [id]:e.target.value }) });
    const clearDraft = (id) => Object.assign({}, this.state.drafts, { [id]:'' });
    const imgOf = (id) => s.dimg[id] || '';
    const aTickets = supList.map((t, i) => {
      const c = stChip(t.status), last = t.msgs[t.msgs.length - 1], isOpen = s.supOpen === t.id;
      const doSend = (close) => {
        const txt = draftOf(t.id).trim(), im = imgOf(t.id);
        if (!txt && !im) { this.say('اكتب الرد أو أرفق صورة أولاً'); return; }
        this.addMsg(t.id, 'staff', txt, close ? 'closed' : 'answered', im);
        this.setState({ drafts:clearDraft(t.id) }); this.setDimg(t.id, '');
        this.notify(t.email, 'ردّ الدعم على تذكرتك رقم ' + t.no + ' «' + t.subject + '»' + (txt ? ': ' + txt.slice(0, 60) : ' بصورة مرفقة'));
        this.say(close ? 'تم الرد وإغلاق التذكرة' : 'تم إرسال الرد');
      };
      return { user:t.user, email:t.email, subject:t.subject, kindText:this.kindLabel(t.kind), hasKind:!!t.kind, date:last.date, preview:last.text || '📷 صورة', delay:Math.min(i, 8)*50, noText:'#' + t.no,
        chipText:c[0], chipBg:c[1], chipFg:c[2], bar:c[2], thread:thread(t), draft:draftOf(t.id), onDraft:setDraft(t.id),
        wantImg:!!t.needImg && t.status !== 'closed', draftImg:imgOf(t.id), hasDraftImg:!!imgOf(t.id), onPhoto:this.onPhoto((url) => this.setDimg(t.id, url)), rmImg:() => this.setDimg(t.id, ''),
        askImg:() => this.requestImg(t.id),
        rows: isOpen ? '1fr' : '0fr', rot: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', toggle:() => this.setState({ supOpen: isOpen ? null : t.id }),
        canReply: t.status !== 'closed', isClosed: t.status === 'closed',
        sendOnly:() => doSend(false), sendClose:() => doSend(true),
        closeIt:() => { this.setState({ tickets:this.state.tickets.map((x) => x.id === t.id ? Object.assign({}, x, { status:'closed' }) : x) }); this.say('تم إغلاق التذكرة'); },
        reopen:() => { this.setState({ tickets:this.state.tickets.map((x) => x.id === t.id ? Object.assign({}, x, { status:'open' }) : x) }); this.say('أُعيد فتح التذكرة'); } };
    });
    const supFilters = sf.map((f) => ({ label:f[1], n: f[0] === 'all' ? s.tickets.length : s.tickets.filter((t) => t.status === f[0]).length, color:f[2], cls: (!sqv && s.sfilter === f[0]) ? 'on' : '', tap:() => this.setState({ sfilter:f[0], sq:'' }) }));
    const myT = s.tickets.filter((t) => t.email === u.email).map((t, i) => {
      const c = stChip(t.status), isOpen = s.supSel === t.id, last = t.msgs[t.msgs.length - 1];
      return { subject:t.subject, noText:'#' + t.no, date:last.date, delay:Math.min(i, 8)*50, chipText: t.status === 'open' ? 'قيد المعالجة' : c[0], chipBg: t.status === 'open' ? '#3b2f14' : c[1], chipFg: t.status === 'open' ? '#ffc766' : c[2],
        thread:thread(t), rows: isOpen ? '1fr' : '0fr', rot: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', toggle:() => this.setState({ supSel: isOpen ? null : t.id }),
        canReply: t.status !== 'closed', draft:draftOf(t.id), onDraft:setDraft(t.id),
        wantImg:!!t.needImg && t.status !== 'closed', draftImg:imgOf(t.id), hasDraftImg:!!imgOf(t.id), onPhoto:this.onPhoto((url) => this.setDimg(t.id, url)), rmImg:() => this.setDimg(t.id, ''),
        send:() => {
          const txt = draftOf(t.id).trim(), im = imgOf(t.id);
          if (!txt && !im) { this.say('اكتب ردك أو أرفق صورة أولاً'); return; }
          this.addMsg(t.id, 'user', txt, 'open', im);
          this.setState({ drafts:clearDraft(t.id) }); this.setDimg(t.id, '');
          this.say('أُرسل ردك إلى الدعم');
        } };
    });

    /* ---- accounts: customers + team ---- */
    const jobChips = (email, cur) => JOBS.map((j) => ({ label:j[1], cls: cur === j[0] ? 'on' : '', tap:() => this.setJob(email, j[0]) }));
    const acct = (x) => ({
      delAcct:() => this.askDelAcct(x.email), delLabel: s.delAsk === x.email ? 'اضغط للتأكيد: حذف نهائي' : 'حذف الحساب', canDelAcct: isAdm && x.role !== 'admin' && x.email !== u.email,
      acctRows: s.acctOpen === x.email ? '1fr' : '0fr', acctBtn: s.acctOpen === x.email ? 'إغلاق التعديل' : 'تعديل البريد وكلمة المرور',
      acctToggle:() => this.setState({ acctOpen: s.acctOpen === x.email ? null : x.email, aeEmail:x.email, aePass:'' }),
      aeEmail: s.aeEmail, aePass: s.aePass, onAeEmail:(e) => this.setState({ aeEmail:e.target.value }), onAePass:(e) => this.setState({ aePass:e.target.value }),
      genPass:() => this.setState({ aePass:genPass() }), saveAcct:() => this.adminSaveAccount(x.email),
      banned:!!x.banned, ban:() => this.askBan(x.email), banLabel: x.banned ? 'رفع الحظر' : (s.banAsk === x.email ? 'تأكيد الحظر؟' : 'حظر الحساب'), banBg: x.banned ? '#1f3a2a' : '#3a1c20', banFg: x.banned ? '#7fdc98' : '#ff8a8a'
    });
    const vState = (x) => x.verified ? ['موثّق', '#1f3a2a', '#7fdc98'] : (x.vpending ? ['قيد التوثيق', '#3b2f14', '#ffc766'] : ['غير موثّق', '#2a2a33', '#a8a8b8']);
    const staffRows = s.users.filter((x) => x.role === 'staff').map((x, i) => Object.assign({
      name:x.name, email:x.email, jobLabel:jobName(x.job), delay:i*50,
      chips:jobChips(x.email, x.job), fire:() => this.fire(x.email),
      rows: s.tOpen === x.email ? '1fr' : '0fr', toggle:() => this.setState({ tOpen: s.tOpen === x.email ? null : x.email }), btn: s.tOpen === x.email ? 'تم' : 'تغيير الوظيفة' }, acct(x)));
    const cqv = s.cq.trim().toLowerCase();
    const custAll = s.users.filter((x) => x.role === 'customer');
    const cfs = [['all','الكل', custAll.length], ['ver','موثّقون', custAll.filter((x) => x.verified).length], ['unv','غير موثّقين', custAll.filter((x) => !x.verified).length], ['ban','محظورون', custAll.filter((x) => x.banned).length]];
    const custList = custAll.filter((x) => {
      if (cqv) return [x.email, x.name, x.wid].join(' ').toLowerCase().indexOf(cqv) > -1;
      return s.cfilter === 'all' || (s.cfilter === 'ver' && x.verified) || (s.cfilter === 'unv' && !x.verified) || (s.cfilter === 'ban' && x.banned);
    });
    const custRows = custList.map((x, i) => {
      const vs = vState(x);
      return Object.assign({
        name:x.name, email:x.email, wid:x.wid, balanceText:this.fmt(x.balance) + ' ج.س', date:(x.date || '').slice(0, 10), initial:(x.name || '?').charAt(0),
        vText:vs[0], vBg:vs[1], vFg:vs[2], delay:Math.min(i, 10)*40,
        orders:s.reqs.filter((r) => r.email === x.email && (r.type === 'ord' || r.type === 'dep')).length,
        topup:() => this.setState({ atab:'topup', tuQ:x.email, tuSel:x.email, tuAsk:false, tuDone:null }),
        chips:jobChips(x.email, null), rows: s.tOpen === x.email ? '1fr' : '0fr', toggle:() => this.setState({ tOpen: s.tOpen === x.email ? null : x.email }), btn: s.tOpen === x.email ? 'إغلاق' : 'تعيين كموظف'
      }, acct(x));
    });
    const custFilters = cfs.map((f) => ({ label:f[1], n:f[2], cls: (!cqv && s.cfilter === f[0]) ? 'on' : '', tap:() => this.setState({ cfilter:f[0], cq:'' }) }));

    /* ---- manual top-up ---- */
    const tq = s.tuQ.trim().toLowerCase();
    const tuMatches = tq ? s.users.filter((x) => x.role !== 'admin' && [x.email, x.name, x.wid].join(' ').toLowerCase().indexOf(tq) > -1).slice(0, 5) : [];
    const tuSelU = s.users.find((x) => x.email === s.tuSel);
    const tuAmtN = parseInt(String(s.tuAmt).replace(/\D/g, '') || '0', 10);
    const tuLog = s.reqs.filter((x) => x.type === 'adj').slice(0, 8).map((x) => ({ noText:'#' + x.no, user:x.user, email:x.email, amountText:this.fmt(x.amount) + ' ج.س', date:x.date, note:x.note || '', hasNote:!!x.note, by:x.by }));

    return {
      acc: s.acc,
      splashOn: s.splash, panelCls: s.splash ? 'first' : '', isLogin: s.screen === 'login', isMain: s.screen === 'main', isAdmin: s.screen === 'admin',
      ctaShk: s.ctaShake ? 'shk' : '',

      /* ---------- login / signup ---------- */
      authLogin: s.authMode === 'login', authSignup: s.authMode === 'signup',
      authTitle: s.authMode === 'login' ? 'مرحباً بعودتك' : (s.authMode === 'forgot' ? 'استعادة كلمة المرور' : 'إنشاء حساب جديد'),
      authShk: s.authShake ? 'shk' : '',
      fName: s.fName, fEmail: s.fEmail, fPass: s.fPass, fPass2: s.fPass2,
      onFName: (e) => this.setState(this.petUpd({ fName:e.target.value })), onFEmail: (e) => this.setState(this.petUpd({ fEmail:e.target.value })),
      onFPass: (e) => this.setState(this.petUpd({ fPass:e.target.value })), onFPass2: (e) => this.setState(this.petUpd({ fPass2:e.target.value })),
      pwType: s.showPw ? 'text' : 'password', eyeD: s.showPw ? ICON.eye : ICON.eyeOff, togglePw: () => this.setState({ showPw: !s.showPw }),
      rememberCls: s.remember ? 'on' : '', toggleRemember: () => this.setState({ remember: !s.remember }),
      logging: s.logging, loginLabel: s.logging ? 'جارٍ تسجيل الدخول…' : 'تسجيل الدخول', signupLabel: s.logging ? 'جارٍ إنشاء الحساب…' : 'إنشاء الحساب',
      doLogin: () => this.doLogin(), doSignup: () => this.doSignup(),
      goSignup: () => this.setState({ authMode:'signup', petErr:false }), goLogin: () => this.setState({ authMode:'login', petErr:false }),
      toastLang: () => this.toggleLang(),
      dir: (window.__getLang && window.__getLang() === 'en') ? 'ltr' : 'rtl',
      langBtn: (window.__getLang && window.__getLang() === 'en') ? 'العربية' : 'English',
      toastForgot: () => this.startForgot(),
      authForgot: s.authMode === 'forgot', authNormal: s.authMode !== 'forgot', openWhatsApp: () => this.openWhatsApp(),
      backLogin: () => this.setState({ authMode:'login' }),
      toastGoogle: () => this.say('الدخول عبر Google غير متاح في هذا النموذج'),

      /* ---------- customer: home ---------- */
      greet: h < 12 ? 'صباح الخير' : 'مساء الخير', name, initial: (window.__tr ? window.__tr(name) : name).charAt(0), emailText: u.email, joinDate: (u.date || '').slice(0, 10),
      tabHome: s.tab === 'home', tabServices: s.tab === 'services', tabHistory: s.tab === 'history', tabSettings: s.tab === 'settings',
      tabIdx: tabNames.indexOf(s.tab),
      tabs: tabDefs.map((t) => ({ label:t[1], d:t[2], cls: s.tab === t[0] ? 'on' : '', go:() => this.setState({ tab:t[0], open:null }) })),
      unread: unread > 9 ? '9+' : String(unread), badgeCls: unread ? '' : 'off',
      ringBell: () => {
        const ids = (u.notifs || []).filter((n) => !n.read).map((n) => n.id);
        this.setState({ sheet:'inbox', unreadAtOpen:ids });
        if (ids.length) this.patchUser(u.email, (x) => ({ notifs:x.notifs.map((n) => Object.assign({}, n, { read:true })) }));
      },
      inbox: (u.notifs || []).slice(0, 30).map((n) => ({ text:n.text, title:n.title || '', hasTitle:!!n.title, date:n.date, cls: s.unreadAtOpen.indexOf(n.id) > -1 ? 'new' : '' })),
      noInbox: (u.notifs || []).length === 0,
      balanceText: this.fmt(u.balance) + ' ج.س', balCls: s.hideBal ? 'hid' : '', balEyeD: s.hideBal ? ICON.eyeOff : ICON.eye,
      toggleBal: () => this.setState({ hideBal: !s.hideBal }),
      openDeposit: () => this.setState({ sub:'dep', dstep:0, sheet:null }),
      goServices: () => this.setState({ tab:'services' }),
      featured: ['usdt','sona','pubg'].map((id) => activeSvcs.find((x) => x.id === id)).filter(Boolean).concat(activeSvcs.filter((x) => ['usdt','sona','pubg'].indexOf(x.id) < 0)).slice(0, 3).map((x, i) => mkSvc(x, i)),
      wide: mkSvc(activeSvcs.find((x) => x.id === 'ff') || activeSvcs[0] || SERVICES[1], 4),
      copyLabel: s.copied === 1 ? 'تم النسخ ✓' : 'شارك الكود', refCode: u.ref,
      copyInvite: () => this.tryCopy(u.ref, 'تم نسخ كود الإحالة', 1),

      /* services / history */
      cats: CATS.map((c) => ({ label:c[1], cls: s.cat === c[0] ? 'on' : '', tap:() => this.setState({ cat:c[0] }) })),
      svcList, noSvc: svcList.length === 0, onSearch: (e) => this.setState({ sQuery: e.target.value }),
      hist, noHist: hist.length === 0, onHSearch: (e) => this.setState({ hQuery: e.target.value, open:null }),

      /* settings */
      walletId: u.wid, walletCopyD: cp(2),
      copyWallet: () => this.tryCopy(u.wid, 'تم نسخ رقم المحفظة', 2),
      toastPoints: () => this.say('اجمع النقاط مع كل عملية شحن'),
      toastVerify: () => this.setState({ sub:'verify', vstep:0 }),
      verifyTitle: u.verified ? 'حسابك موثّق' : (u.vpending ? 'طلب التوثيق قيد المراجعة' : 'توثيق الحساب'),
      verifySub: u.verified ? 'جميع الخدمات وطرق الإيداع مفتوحة لحسابك' : u.vpending ? 'بانتظار موافقة الإدارة' : 'وثّق حسابك لفتح كل الخدمات وحدود أعلى',
      levelText: u.verified ? 'موثّق' : 'عادي',
      acctRows: mkRows([
        { label:'الملف الشخصي', d:ICON.user, go:() => this.setState({ sub:'profile', pMsg:'', pOld:'', pNew:'', pNew2:'', pEmPass:'', pEmail:u.email }) },
        { label:'الأمان', d:ICON.shield, go:() => this.setState({ sub:'security' }) },
        { label:'مستوى الحساب والحدود', d:ICON.medal, go:() => this.setState({ sub:'limits' }) },
        { label:'ادعُ أصدقاءك واكسب', d:ICON.gift, go:() => this.tryCopy(u.ref, 'تم نسخ كود الإحالة، شاركه مع أصدقائك', 1) }
      ]),
      prefRows: mkRows([
        { label:'اللغة', d:ICON.globe, go:() => this.toggleLang() },
        ...(OS.standalone() || s.installed ? [] : [{ label:'تثبيت التطبيق على هاتفك', d:ICON.download, go:() => this.installApp() }]),
        { label:'مظهر التطبيق', d:ICON.moon, go:() => this.setState({ sheet:'app' }) },
        { label:'تخصيص الإشعارات', d:ICON.bell, go:() => this.setState({ sheet:'notif' }) }
      ]),
      helpRows: mkRows([
        { label:'الدعم الفني', d:ICON.headset, go:() => this.setState({ sub:'support', supText:'' }) },
        { label:'عن التطبيق', d:ICON.info, go:() => this.say('Alliiup — الإصدار 2.0 (نموذج تفاعلي)') }
      ]),
      logout: () => this.logout(),

      /* ---------- sub pages ---------- */
      subSuccess: s.sub === 'success', subProfile: s.sub === 'profile', subSecurity: s.sub === 'security', subLimits: s.sub === 'limits',
      subDep: s.sub === 'dep', subVerify: s.sub === 'verify', subSupport: s.sub === 'support',
      subCard: s.sub === 'card', ...this.extraVals(s, u), ...this.extraVals2(s, u),
      closeSub: () => this.setState({ sub:null, tab:'home' }),
      lastNo: L.no ? '#' + L.no : '', lastAmt: this.fmt(L.amt), lastFee: this.fmt(L.fee), lastNet: this.fmt(L.net), lastRef: L.ref, lastTxn: L.txn, lastDate: L.d0, lastGw: L.gw,
      refCopyD: cp(3), copyRef: () => this.tryCopy(L.ref, 'تم نسخ رقم العملية', 3),
      timeline: [
        { title:'تم إرسال إشعار الإيداع', text:'وصل طلبك مع رقم العملية والإيصال إلى الإدارة.', time:L.d0, color:'#f59e0b', line:'#4a3a1a', delay:900 },
        { title:'مراجعة الإدارة', text:'ستطابق الإدارة رقم العملية والإيصال مع المبلغ.', time:L.d1, color:'#f59e0b', line:'#4a3a1a', delay:1150 },
        { title:'إضافة الرصيد', text:'يُضاف الرصيد إلى محفظتك فور الموافقة وسيصلك إشعار.', time:'بعد الموافقة', color:'#6b7280', line:'transparent', delay:1400 }
      ],
      delCls: s.delShake ? 'shk' : '',
      tryDelete: () => { this.setState({ delShake:true }); this.later(() => this.setState({ delShake:false }), 500); this.say('تواصل مع الدعم الفني لحذف الحساب'); },
      toastEdit: () => this.setState({ sub:'support', supText:'' }),
      score, ringOff: (339.3 * (1 - score / 100)).toFixed(1),
      twofa: s.twofa, twofaCls: s.twofa ? 'on' : '', toggle2fa: () => this.setState({ twofa: !s.twofa }),
      applock: s.applock, lockCls: s.applock ? 'on' : '', toggleLock: () => this.setState({ applock: !s.applock }),
      toastPw: () => this.setState({ sub:null, sheet:null }),
      toastDevices: () => this.say('جهاز واحد متصل: هذا الجهاز'),
      openNotif: () => this.setState({ sheet:'notif' }), limits,

      /* ---------- customer support ---------- */
      closeSup: () => this.setState({ sub:null, tab:'settings' }),
      supText: s.supText, onSup: (e) => this.setState({ supText: e.target.value }),
      supImg: s.supImg, hasSupImg: !!s.supImg, onSupPhoto: this.onPhoto((url) => this.setState({ supImg:url })), rmSupImg: () => this.setState({ supImg:'' }),
      sendSup: () => {
        const txt = s.supText.trim();
        if (!s.supKind) return failCta('اختر نوع المشكلة أولاً');
        if (!txt) return failCta('اكتب رسالتك أولاً');
        const kl = this.kindLabel(s.supKind), ord = s.supKind === 'order' ? s.supOrd.replace(/\D/g, '') : '';
        const now = stamp(new Date());
        const body = (ord ? 'رقم الطلب: ' + ord + '\n' : '') + txt;
        const t = { id:'t' + Date.now(), no:this.nextTno(), email:u.email, user:u.name, kind:s.supKind, subject:kl + ' · ' + txt.slice(0, 26), date:now, status:'open', msgs:[{ from:'user', name:u.name, text:body, img:s.supImg, date:now }] };
        this.setState({ tickets:[t].concat(this.state.tickets), supText:'', supSel:t.id, supImg:'', supKind:'', supOrd:'' });
        this.say('وصلت رسالتك إلى فريق الدعم');
      },
      noMyT: myT.length === 0, myTickets: myT,

      /* ---------- deposit flow ---------- */
      depLoading: s.depLoading, vLoading: s.vLoading,
      dBack: () => (s.dstep > 0 ? this.setState({ dstep: s.dstep - 1 }) : this.setState({ sub:null })),
      dTitle: s.dstep === 0 ? 'تغذية المحفظة' : meth.name,
      d0: s.dstep === 0, dWiz: s.dstep > 0, d1: s.dstep === 1, d2: s.dstep === 2, d3: s.dstep === 3, d23: s.dstep >= 2,
      canAdd: this.fmt(Math.max(0, 800000 - u.balance)), dailyLeft: this.fmt(Math.max(0, 800000 - u.deposited)),
      limRot: s.dLim ? 'rotate(180deg)' : 'rotate(0deg)', limRows: s.dLim ? '1fr' : '0fr', toggleLim: () => this.setState({ dLim: !s.dLim }),
      methods: s.mcfg.map((m, i) => ({ m, i })).filter((x) => x.m.on).map((x, k) => {
        const locked = x.m.vo && !u.verified;
        return { img:x.m.img || '', hasImg:!!x.m.img, noImg:!x.m.img, name:x.m.name, d:x.m.d, grad:x.m.grad, delay:140 + k*80, locked, border: locked ? '#6b2c33' : '#2f2f3a',
          tap:() => { if (locked) { this.say('هذه الطريقة للحسابات الموثّقة فقط'); this.setState({ sub:'verify', vstep:0 }); } else { this.setState({ dm:x.i, dstep:1 }); } } };
      }),
      noMethods: s.mcfg.filter((m) => m.on).length === 0,
      mName: meth.name, mD: meth.d, mGrad: meth.grad, mImg: meth.img || '', mHasImg: !!meth.img, mNoImg: !meth.img,
      dSteps: ['المبلغ','الإيداع','الإثبات'].map((label, i) => {
        const done = i < s.dstep - 1, active = i === s.dstep - 1;
        return { n:i + 1, label, done, todo:!done, bg:(done || active) ? 'var(--ac)' : '#2c2c36', sc: active ? '1.12' : '1',
          fg:(done || active) ? 'var(--tx)' : '#a8a8b8', flex: i < 2 ? '1 1 0' : '0 0 auto', line: i < 2, fill: i < s.dstep - 1 ? '1' : '0' };
      }),
      dAmtInput: s.dAmtInput, dAmtText: this.fmt(s.dAmt),
      onDAmt: (e) => { const raw = e.target.value.replace(/[^0-9]/g, '').slice(0, 7); this.setState({ dAmtInput: raw ? this.fmt(raw) : '', dAmt: raw ? parseInt(raw, 10) : 0 }); },
      dChips: [50000, 100000, 250000].map((v) => ({ label:this.fmt(v), cls: s.dAmt === v ? 'on' : '', tap:() => this.setState({ dAmt:v, dAmtInput:this.fmt(v) }) })),
      dMaxText: this.fmt(dMax), dHintColor: (s.dAmt > 0 && !dOk1) ? '#ff8a8a' : '#a8a8b8',
      dFeeText: this.fmt(dFee), dNetText: this.fmt(Math.max(0, s.dAmt - dFee)),
      dEdit: () => this.setState({ dstep:1 }),
      dAcc: meth.acc, dOwner: meth.owner,
      accCopyD: cp(4), accCopyLabel: s.copied === 4 ? 'تم' : 'نسخ', nmCopyD: cp(5), nmCopyLabel: s.copied === 5 ? 'تم' : 'نسخ',
      copyAcc: () => this.tryCopy(meth.acc, 'تم نسخ رقم الحساب', 4), copyNm: () => this.tryCopy(meth.owner, 'تم نسخ اسم صاحب الحساب', 5),
      instRot: s.dInst ? 'rotate(180deg)' : 'rotate(0deg)', instRows: s.dInst ? '1fr' : '0fr', toggleInst: () => this.setState({ dInst: !s.dInst }),
      dTxn: s.dTxn, onDTxn: (e) => this.setState({ dTxn:e.target.value }),
      noProof: !s.dProofImg, hasProof: !!s.dProofImg, dProofImg: s.dProofImg || '',
      onProofFile: this.onFile((url) => this.setState({ dProofImg:url })),
      removeProof: () => this.setState({ dProofImg:null }),
      viewProof: () => this.setState({ viewImg:s.dProofImg }),
      agreeCls: s.dAgree ? 'on' : '', toggleAgree: () => this.setState({ dAgree: !s.dAgree }),
      dCtaLabel: s.depLoading ? 'جارٍ الإرسال…' : ['','التالي: بيانات الإيداع','أودعت المبلغ – التالي: إثبات الدفع','إرسال إشعار الإيداع'][s.dstep],
      dCtaOp: ((s.dstep === 1 && !dOk1) || (s.dstep === 3 && !(s.dProofImg && s.dAgree && txnOk))) ? '.55' : '1',
      dCta: () => {
        if (s.depLoading) return;
        if (s.dstep === 1) { if (!dOk1) return failCta(s.dAmt > dMax ? 'المبلغ أعلى من الحد المسموح' : 'أدخل مبلغاً لا يقل عن 1,000 ج.س'); this.setState({ dstep:2 }); }
        else if (s.dstep === 2) this.setState({ dstep:3 });
        else if (s.dstep === 3) {
          if (!txnOk) return failCta('اكتب رقم العملية كما يظهر في إيصالك');
          if (!s.dProofImg) return failCta('أرفق صورة الإيصال أولاً');
          if (!s.dAgree) return failCta('وافق على الشروط للمتابعة');
          this.submitDeposit();
        }
      },

      /* ---------- verification flow ---------- */
      vBack: () => (s.vstep === 0 || s.vstep === 6 ? this.setState({ sub:null }) : this.setState({ vstep: s.vstep - 1 })),
      v0: s.vstep === 0, v1: s.vstep === 1, v2: s.vstep === 2, v3: s.vstep === 3, v4: s.vstep === 4, v5: s.vstep === 5, v6: s.vstep === 6,
      vWiz: s.vstep >= 1 && s.vstep <= 5, vStepText: 'الخطوة ' + s.vstep + ' من 5',
      vIntroTitle: u.verified ? 'حسابك موثّق' : (u.vpending ? 'طلبك قيد المراجعة' : 'توثيق الحساب'),
      vDoneTitle: 'تم إرسال طلب التوثيق', vDoneText: 'تم خصم الرسوم وأُرسل طلبك مع المستندات إلى الإدارة. ستُفتح جميع الخدمات فور اعتماد الطلب وسيصلك إشعار.',
      vSeg: ['المستند','الصور','البيانات','الوجه','المراجعة'].map((label, i) => ({ label, bg: i < s.vstep ? 'var(--ac2)' : '#2a2433', fg: i === s.vstep - 1 ? 'var(--tx)' : '#a8a8b8' })),
      vRules: [
        { t:'المستندات المقبولة: البطاقة القومية / الهوية الوطنية، جواز السفر.' },
        { t:'أن يكون عمرك 18 سنة أو أكثر.' },
        { t:'أن يكون المستند سارياً لمدة 30 يوماً على الأقل.' },
        { t:'مستند أصلي تصوّره الآن بالكاميرا، وكل البيانات واضحة.' }
      ],
      vDocs: [
        { label:'البطاقة القومية / الهوية الوطنية', d:'M3 5h18v14H3z M7 10h4 M7 14h6 M15 10h2' },
        { label:'جواز السفر', d:ICON.globe }
      ].map((d, i) => ({ label:d.label, d:d.d, cls: s.vdoc === i ? 'on' : '', tap:() => this.setState({ vdoc:i }) })),
      vDocName: VDOCS[Math.max(0, s.vdoc)],
      vPhotos: (s.vdoc === 1 ? [['صفحة بيانات الجواز (التي فيها صورتك واسمك)','vP1']] : [['البطاقة: الوجه الأمامي','vP1'],['البطاقة: الوجه الخلفي','vP2']]).map((p) => {
        const img = s[p[1]];
        return { label: img ? 'تم التقاط ' + p[0] : 'تصوير: ' + p[0], sub: img ? 'اضغط لإعادة التصوير' : 'يفتح الكاميرا (أو اختر صورة)', img: img || '', has: !!img, none: !img,
          onFile: this.onFile((url) => this.setState({ [p[1]]: url })), view:() => this.setState({ viewImg:img }),
          bc: img ? '#1f6b3a' : '#5a5a70', bs: img ? 'solid' : 'dashed' };
      }),
      vNoLabel: s.vdoc === 1 ? 'رقم الجواز' : 'الرقم الوطني', vNoPh: s.vdoc === 1 ? 'رقم الجواز كما في الصفحة' : 'الرقم الوطني كما في البطاقة', vPhotoHint: s.vdoc === 1 ? 'صوّر صفحة البيانات في الجواز فقط (صورة واحدة). تأكد من وضوح كل البيانات.' : 'صوّر البطاقة من الجهتين: الأمامي ثم الخلفي. تأكد من وضوح كل البيانات.',
      vDobText: s.vDob ? this.dobText(s.vDob) : 'اختر تاريخ الميلاد', vDobHas: !!s.vDob, vDobNone: !s.vDob, openDob: () => this.openDob(),
      dobCls: s.sheet === 'dob' ? 'open' : '', dobCols: this.dobCols(), dobPreview: this.dobText(this.dobStr(s.pdY, s.pdM, s.pdD)), confirmDob: () => this.confirmDob(),
      vWarn: 'تنبيه: إدخال رقم وطني أو رقم جواز مزوّر أو مكرر (مستخدم في حساب آخر) يؤدي إلى تعليق حسابك أو حظره نهائياً.',
      vName: s.vName, onVName: (e) => this.setState({ vName:e.target.value }),
      vNo: s.vNo, onVNo: (e) => this.setState({ vNo:e.target.value }),
      faceImg: s.vFace || '', faceOn: !!s.vFace, faceOff: !s.vFace, faceCls: s.vFace ? '' : 'pulse',
      faceBc: s.vFace ? '#1f6b3a' : '#5a5a70', faceLabel: s.vFace ? 'إعادة الالتقاط' : 'التقاط صورة الوجه',
      onFaceFile: this.onFile((url) => this.setState({ vFace:url })),
      balanceText: this.fmt(u.balance) + ' ج.س',
      vCtaLabel: s.vLoading ? 'جارٍ الإرسال…' : (s.vstep === 0 && (u.verified || u.vpending) ? 'رجوع' : ['ابدأ التوثيق','التالي','التالي','التالي','التالي','إرسال الطلب (5,000 ج.س)','العودة للإعدادات'][s.vstep]),
      vCtaOp: ((s.vstep === 1 && s.vdoc < 0) || (s.vstep === 2 && !(s.vP1 && (s.vdoc === 1 || s.vP2))) || (s.vstep === 4 && !s.vFace)) ? '.55' : '1',
      vCta: () => {
        if (s.vLoading) return;
        const st = s.vstep;
        if (st === 0) { if (u.verified || u.vpending) this.setState({ sub:null }); else this.setState({ vstep:1 }); }
        else if (st === 1) { if (s.vdoc < 0) return failCta('اختر نوع المستند أولاً'); this.setState({ vstep:2 }); }
        else if (st === 2) { if (!s.vP1) return failCta(s.vdoc === 1 ? 'صوّر صفحة بيانات الجواز أولاً' : 'صوّر الوجه الأمامي للبطاقة أولاً'); if (s.vdoc !== 1 && !s.vP2) return failCta('صوّر الوجه الخلفي للبطاقة أولاً'); this.setState({ vstep:3 }); }
        else if (st === 3) {
          if (s.vName.trim().length < 3) return failCta('اكتب الاسم الكامل كما في المستند');
          if (s.vNo.trim().length < 4) return failCta(s.vdoc === 1 ? 'اكتب رقم الجواز' : 'اكتب الرقم الوطني');
          if (!s.vDob) return failCta('اختر تاريخ الميلاد'); if (this.age(s.vDob) < 18) return failCta('يجب ألا يقل العمر عن 18 سنة');
          this.setState({ vstep:4 });
        }
        else if (st === 4) { if (!s.vFace) return failCta('التقط صورة الوجه أولاً'); this.setState({ vstep:5 }); }
        else if (st === 5) this.submitVerify(failCta);
        else this.setState({ sub:null, tab:'settings' });
      },
      vReview: [['الاسم', s.vName.trim() || '—'], [s.vdoc === 1 ? 'رقم الجواز' : 'الرقم الوطني', s.vNo.trim() || '—'], ['تاريخ الميلاد', s.vDob ? this.dobText(s.vDob) : '—']].map((r) => ({ k:r[0], v:r[1] })),

      /* ---------- image viewer ---------- */
      viewOn: !!s.viewImg, viewImg: s.viewImg || '', closeView: () => this.setState({ viewImg:null }),

      /* ---------- admin / staff ---------- */
      aRole: u.role === 'admin' ? 'صلاحيات كاملة' : jobName(u.job), aName: u.name,
      canSwitch: u.role === 'admin' || u.role === 'staff', switchLabel: u.role === 'admin' ? 'لوحة التحكم' : 'لوحة العمل',
      toStore: () => this.setState({ screen:'main', tab:'home', sub:null, sheet:null }),
      toPanel: () => this.setState({ screen:'admin', sub:null, sheet:null }),
      aTabs, aN: aTabs.length, aIdx: Math.max(0, aTabs.findIndex((t) => t.cls === 'on')),
      aStats: showStats.map((t, i) => Object.assign(t, { delay:i*60 })), aCols: Math.max(1, showStats.length),
      aReq: s.atab === 'req', aSup: s.atab === 'sup', aProd: s.atab === 'prod', aTeam: s.atab === 'team', aSet: s.atab === 'set',
      aCust: s.atab === 'cust', aMore: s.atab === 'more', aMeth: s.atab === 'meth', aTopup: s.atab === 'topup', aCards: s.atab === 'cards', aWa: s.atab === 'wa', aBc: s.atab === 'bc',
      aSub: isAdm && subKeys.indexOf(s.atab) > -1, subTitle: subTitles[s.atab] || '', backMore: () => this.setState({ atab:'more' }),
      moreCards,
      rChips: chips, showChips: chips.length > 1 && !rqv,
      rq: s.rq, onRq: (e) => this.setState({ rq:e.target.value }), clearRq: () => this.setState({ rq:'' }), hasRq: !!rqv, rqCount: reqList.length,
      reqList, reqEmpty: reqList.length === 0,
      aBellN: alertCount ? String(alertCount) : '', aBellCls: alertCount ? '' : 'off',
      openABell: () => this.setState({ sheet:'abell' }), alerts, noAlerts: alerts.length === 0,

      supFilters, aTickets, supEmpty: aTickets.length === 0, sq: s.sq, onSq: (e) => this.setState({ sq:e.target.value }), supHasSq: !!sqv,

      /* customers */
      cq: s.cq, onCq: (e) => this.setState({ cq:e.target.value }), custFilters, custRows, noCust: custRows.length === 0, custCount: custAll.length,

      /* manual top-up */
      tuQ: s.tuQ, onTuQ: (e) => this.setState({ tuQ:e.target.value, tuSel:'', tuAsk:false }),
      tuList: tuMatches.map((x) => ({ name:x.name, email:x.email, wid:x.wid, balanceText:this.fmt(x.balance) + ' ج.س', cls: s.tuSel === x.email ? 'on' : '', pick:() => this.topupPick(x.email) })),
      tuNoMatch: !!tq && tuMatches.length === 0 && !tuSelU,
      tuHasSel: !!tuSelU, tuName: tuSelU ? tuSelU.name : '', tuEmail: tuSelU ? tuSelU.email : '', tuWid: tuSelU ? tuSelU.wid : '', tuBal: tuSelU ? this.fmt(tuSelU.balance) + ' ج.س' : '',
      tuAmt: tuAmtN ? this.fmt(tuAmtN) : '', onTuAmt: (e) => this.setState({ tuAmt:e.target.value.replace(/\D/g, '').slice(0, 8), tuAsk:false }),
      tuChips: [1000, 5000, 10000, 50000].map((v) => ({ label:this.fmt(v), cls: tuAmtN === v ? 'on' : '', tap:() => this.setState({ tuAmt:String(v), tuAsk:false }) })),
      tuNote: s.tuNote, onTuNote: (e) => this.setState({ tuNote:e.target.value }),
      tuBtn: s.tuAsk ? 'اضغط للتأكيد: شحن ' + this.fmt(tuAmtN) + ' ج.س' : 'شحن المحفظة', tuBtnBg: s.tuAsk ? 'linear-gradient(135deg,#e5484d,#b3303a)' : '',
      tuGo: () => this.topupDo(), tuLog, noTuLog: tuLog.length === 0,
      tuDoneOn: !!s.tuDone, tuDoneText: s.tuDone ? 'تم شحن ' + this.fmt(s.tuDone.amt) + ' ج.س لمحفظة ' + s.tuDone.name + ' (عملية رقم ' + s.tuDone.no + '). رصيده الآن ' + this.fmt(s.tuDone.bal) + ' ج.س.' : '',
      tuDoneClose: () => this.setState({ tuDone:null }),

      newProd: s.newProd, onNewProd: (e) => this.setState({ newProd: e.target.value }),
      pq: s.pq, onPq: (e) => this.setState({ pq:e.target.value }),
      newCats: CATS.filter((c) => c[0] !== 'all').map((c) => ({ label:c[1], cls: s.ncat === c[0] ? 'on' : '', tap:() => this.setState({ ncat:c[0] }) })),
      addProd: () => {
        const nm = s.newProd.trim();
        if (!nm) return failCta('اكتب اسم المنتج أولاً');
        const p = { id:'p' + Date.now(), name:nm, cat:s.ncat, d:ICON.star, g: s.svcs.length % GRADS.length, active:true, needVerify:false, img:'', opt:defOpt(), packs: PACKS.map((p) => p.slice()) };
        this.setState({ svcs: s.svcs.concat([p]), newProd:'', aEdit:p.id, pq:'' });
        this.say('تمت إضافة المنتج. اضبط خياراته الآن من اللوحة المفتوحة');
      },
      prodRows: s.svcs.filter((p) => !s.pq.trim() || p.name.indexOf(s.pq.trim()) > -1).map((p, i) => {
        const o = p.opt || defOpt();
        const setO = (patch) => this.upd(p.id, (x) => Object.assign({}, x, { opt:Object.assign({}, x.opt || defOpt(), patch) }));
        const tg = (label, key) => ({ label, cls: o[key] ? 'on' : '', tog:() => setO({ [key]:!o[key] }) });
        const need = o.mode === 'whatsapp' ? 'التواصل عبر واتساب' : ('يطلب: ' + ([o.fUid ? o.uidLabel : '', o.fMail ? 'البريد/المستخدم' : '', o.fPass ? 'كلمة المرور' : '', o.fPhone ? 'الهاتف' : ''].filter(Boolean).join(' + ') || 'بدون بيانات'));
        return Object.assign({
        name:p.name, d:p.d, grad:GRADS[p.g % GRADS.length], delay:Math.min(i, 8)*40, op: p.active ? '1' : '.55',
        catLabel:(CATS.find((c) => c[0] === p.cat) || ['', ''])[1], state: p.needVerify ? 'يتطلب توثيق' : 'بدون توثيق', avColor: p.active ? '#2fd16b' : '#ff5a5f', avText: p.active ? 'متاح' : 'غير متاح', needText:need, cls: p.active ? 'on' : '',
        nvCls: p.needVerify ? 'on' : '', nvTog:() => this.upd(p.id, (x) => Object.assign({}, x, { needVerify: !x.needVerify })),
        tog:() => this.upd(p.id, (x) => Object.assign({}, x, { active: !x.active })),
        edit:() => this.setState({ aEdit: s.aEdit === p.id ? null : p.id }),
        onIcon:this.onIcon((url) => this.upd(p.id, (x) => Object.assign({}, x, { img:url }))), rmIcon:() => this.upd(p.id, (x) => Object.assign({}, x, { img:'' })),
        modeChips:[{ label:'الطلب من رصيد المحفظة', cls: o.mode === 'form' ? 'on' : '', tap:() => setO({ mode:'form' }) }, { label:'التواصل عبر واتساب', cls: o.mode === 'whatsapp' ? 'on' : '', tap:() => setO({ mode:'whatsapp' }) }],
        isForm: o.mode === 'form', isWa: o.mode === 'whatsapp',
        fieldToggles:[tg('معرّف الحساب / الآيدي', 'fUid'), tg('البريد أو اسم المستخدم', 'fMail'), tg('كلمة مرور الحساب', 'fPass'), tg('رقم هاتف الزبون', 'fPhone'), tg('خانة ملاحظات (اختيارية)', 'fNote')],
        uidLabel:o.uidLabel, onUidLabel:(e) => setO({ uidLabel:e.target.value }), mailLabel:o.mailLabel, onMailLabel:(e) => setO({ mailLabel:e.target.value }),
        passWarn: !!o.fPass && o.mode === 'form', notice:o.notice, onNotice:(e) => setO({ notice:e.target.value }), wa:o.wa, onWa:(e) => setO({ wa:e.target.value }),
        cats: CATS.filter((c) => c[0] !== 'all').map((c) => ({ label:c[1], cls: p.cat === c[0] ? 'on' : '', tap:() => this.upd(p.id, (x) => Object.assign({}, x, { cat:c[0] })) })),
        editLabel: s.aEdit === p.id ? 'تم' : 'تعديل', rows: s.aEdit === p.id ? '1fr' : '0fr',
        addPack:() => this.upd(p.id, (x) => Object.assign({}, x, { packs: x.packs.concat([['باقة جديدة', 1000]]) })),
        onName:(e) => this.upd(p.id, (x) => Object.assign({}, x, { name:e.target.value })),
        packs: p.packs.map((k, j) => ({
          label:k[0], val:String(k[1]),
          onLabel:(e) => this.upd(p.id, (x) => Object.assign({}, x, { packs: x.packs.map((q, i2) => i2 === j ? [e.target.value, q[1]] : q) })),
          del:() => { if (p.packs.length <= 1) { this.say('يجب أن يبقى منتج داخلي واحد على الأقل'); return; } this.upd(p.id, (x) => Object.assign({}, x, { packs: x.packs.filter((q, i2) => i2 !== j) })); },
          dec:() => this.setPrice(p.id, j, k[1] - 100), inc:() => this.setPrice(p.id, j, k[1] + 100),
          onVal:(e) => { const v = parseInt(e.target.value.replace(/[^0-9]/g, '') || '0', 10); this.setPrice(p.id, j, v, true); }
        })),
        del:() => { this.setState({ svcs: this.state.svcs.filter((x) => x.id !== p.id) }); this.say('تم حذف المنتج'); }
      }, ico(p)); }),

      staffRows, noStaff: staffRows.length === 0, jobsInfo: JOBS.map((j) => ({ label:j[1], note:j[2] })),

      pName: u.name, pEmail: s.pEmail, onPEmail: (e) => this.setState({ pEmail:e.target.value, pMsg:'' }), saveEmail: () => this.saveEmail(),
      pEmPass: s.pEmPass, onPEmPass: (e) => this.setState({ pEmPass:e.target.value, pMsg:'' }),
      pOld: s.pOld, onPOld: (e) => this.setState({ pOld:e.target.value, pMsg:'' }),
      pNew: s.pNew, onPNew: (e) => this.setState({ pNew:e.target.value, pMsg:'' }),
      pNew2: s.pNew2, onPNew2: (e) => this.setState({ pNew2:e.target.value, pMsg:'' }),
      savePass: () => this.savePass(), pMsg: s.pMsg, hasPMsg: !!s.pMsg,
      isSuper: P.cfg,
      mcfgRows: s.mcfg.map((m, i) => Object.assign({
        title:m.name, name:m.name, acc:m.acc, owner:m.owner, onCls: m.on ? 'on' : '', voCls: m.vo ? 'on' : '', grad:m.grad, d:m.d,
        onIcon:this.onIcon((url) => this.updM(i, { img:url })), rmIcon:() => this.updM(i, { img:'' }),
        onName:(e) => this.updM(i, { name:e.target.value }), onAcc:(e) => this.updM(i, { acc:e.target.value }), onOwner:(e) => this.updM(i, { owner:e.target.value }),
        togOn:() => this.updM(i, { on: !m.on }), togVo:() => this.updM(i, { vo: !m.vo }) }, ico(m))),
      resetLabel: s.confirmReset ? 'اضغط للتأكيد — سيُمسح كل شيء' : 'إعادة البيانات التجريبية', resetData: () => this.resetAll(),

      /* ---------- sheets ---------- */
      scrimCls: sheetOpen ? 'on' : '', closeSheet: () => this.setState({ sheet:null }),
      svcCls: s.sheet === 'svc' ? 'open' : '', appCls: s.sheet === 'app' ? 'open' : '', notCls: s.sheet === 'notif' ? 'open' : '',
      inboxCls: s.sheet === 'inbox' ? 'open' : '', abellCls: s.sheet === 'abell' ? 'open' : '',
      curName: sv.name, curD: sv.d, curGrad: GRADS[sv.g % GRADS.length], curImg: sv.img || '', curHasImg: !!sv.img, curNoImg: !sv.img,
      isWaMode: (sv.opt || defOpt()).mode === 'whatsapp', isFormMode: (sv.opt || defOpt()).mode !== 'whatsapp',
      svcNotice: (sv.opt || defOpt()).notice, hasNotice: !!(sv.opt || defOpt()).notice,
      oUid: (sv.opt || defOpt()).fUid, oUidLabel: (sv.opt || defOpt()).uidLabel, oMail: (sv.opt || defOpt()).fMail, oMailLabel: (sv.opt || defOpt()).mailLabel,
      oPass: (sv.opt || defOpt()).fPass, oPhone: (sv.opt || defOpt()).fPhone, oNote: (sv.opt || defOpt()).fNote,
      ofMail: s.ofMail, ofPass: s.ofPass, ofPhone: s.ofPhone, ofNote: s.ofNote, ofPwType: s.ofShowPw ? 'text' : 'password', toggleOfPw: () => this.setState({ ofShowPw: !s.ofShowPw }), ofEyeD: s.ofShowPw ? ICON.eye : ICON.eyeOff,
      onOfMail: (e) => this.setState({ ofMail:e.target.value }), onOfPass: (e) => this.setState({ ofPass:e.target.value }), onOfPhone: (e) => this.setState({ ofPhone:e.target.value }), onOfNote: (e) => this.setState({ ofNote:e.target.value }),
      uidText: s.uidText, onUid: (e) => this.setState({ uidText:e.target.value }),
      packs: sv.packs.map((p, i) => ({ label:p[0], priceText:this.fmt(p[1]), cls: Math.min(s.pack, sv.packs.length - 1) === i ? 'on' : '', tap:() => this.setState({ pack:i }) })),
      svcLoading: s.svcLoading, svcLabel: s.svcLoading ? 'جارٍ إرسال الطلب…' : ((sv.opt || defOpt()).mode === 'whatsapp' ? 'اطلب عبر واتساب' : 'اشحن الآن'), svcShake: s.svcShake ? 'shk' : '',
      confirmService: () => this.confirmService(),
      accents: ACCENTS.map((a) => ({ name:a[1], color:a[2], cls: s.acc === a[0] ? 'on' : '', tick: s.acc === a[0] ? '1' : '0', tap:() => this.setState({ acc:a[0] }) })),
      notifs: NOTIFS.map((n, i) => ({ label:n[0], note:n[1], d:n[2], on:s.notif[i], cls: s.notif[i] ? 'on' : '', bd: i === NOTIFS.length - 1 ? '0' : '1px solid #2b2b35',
        tap:() => { const next = this.state.notif.slice(); next[i] = !next[i]; this.setState({ notif:next }); } })),
      toastCls: s.toastOn ? 'on' : '', toastText: s.toast
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new Component();
  mountApp(app, '#app', '#tpl');
});
