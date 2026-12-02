import React from 'react';
import { Button, Tag } from './ds.jsx';


const DV = n => `/assets/icons/${n}.svg`;
const SI = (n, c) => `/assets/icons/${n}.svg`;
const SKILLS = [
  ['AI & automation', [['Claude Code', SI('claude','D97757')], ['Claude Design', SI('claude','D97757')], ['MediaPipe', SI('mediapipe','0097A7')], ['AI APIs', '']]],
  ['Frontend & mobile', [['React', DV('react')], ['React Native CLI', DV('react')], ['Tailwind CSS', DV('tailwindcss')], ['Material UI', DV('materialui')], ['Vite', DV('vitejs')], ['TanStack Query', SI('reactquery','FF4154')]]],
  ['Languages', [['TypeScript', DV('typescript')], ['JavaScript', DV('javascript')], ['HTML', DV('html5')], ['CSS', DV('css3')]]],
  ['Design', [['UI/UX', ''], ['Design systems', ''], ['Figma', DV('figma')]]],
  ['Backend & data', [['Node.js', DV('nodejs')], ['Express.js', SI('express','ffffff')], ['MongoDB', DV('mongodb')], ['Firebase', DV('firebase')], ['REST APIs', '']]],
  ['Tools', [['Git', DV('git')], ['GitHub', SI('github','ffffff')], ['Airtable', SI('airtable','18BFFF')], ['Slack', DV('slack')], ['Jira', DV('jira')], ['Confluence', DV('confluence')]]],
];
const PROJECTS = [
  { id: 'portal', title: 'DevAccelerator Client Portal', img: '/assets/portal.png', pos: 'left top', date: 'May 2026 - Present', status: 'Featured', desc: 'AI career platform: CV customisation, LinkedIn optimisation, job tracking and programme progress in one place.', techs: ['React', 'TypeScript', 'Claude Code', 'Claude Design', 'Airtable', 'Slack', 'UI/UX', 'Design systems', 'Figma', 'Git', 'GitHub', 'AI APIs', 'Confluence', 'Jira', 'Tailwind CSS'], featured: true, live: 'https://web.devaccelerator.app/' },
  { id: 'motus', title: 'MOTUS: AI movement coach', img: '/assets/motus-2.png', pos: 'center 30%', date: '2026', status: 'Featured', desc: 'Tracks body landmarks through the phone camera, computes joint angles in real time and coaches you live.', techs: ['React Native CLI', 'TypeScript', 'MediaPipe', 'AI APIs', 'UI/UX', 'Git', 'GitHub', 'Figma', 'Tailwind CSS'], featured: true },
  { id: 'klimate', title: 'Klimate: weather dashboard', img: '/assets/klimate.png', pos: 'left top', date: '', desc: 'Weather app with favourites, city search and hourly temperature charts, built to learn TanStack Query.', techs: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Figma', 'REST APIs', 'Git', 'GitHub'], repo: 'https://github.com/tomasorpa/WeatherApp', live: 'https://klimate-beryl.vercel.app/' },
  { id: 'quick-blog', title: 'Quick Blog', img: '/assets/quickblogmock.png', date: 'Aug - Sep 2025', desc: 'Blogging platform where admins write, publish and generate posts with AI, behind role-based login.', techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'AI APIs', 'REST APIs', 'JavaScript', 'Git', 'GitHub', 'Tailwind CSS'], repo: 'https://github.com/tomasorpa/quick-blog' },
  { id: 'expense', title: 'Expense Tracker', img: '/assets/expensetracker.png', date: 'Jul - Aug 2025', desc: 'MERN expense manager with secure auth, persistent sessions and filterable financial history.', techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JavaScript', 'Git', 'GitHub', 'Tailwind CSS'], repo: 'https://github.com/tomasorpa/expense-tracker-backend' },
  { id: 'pets', title: 'Pet Adoption Center', img: '/assets/petwebsitemock.png', date: 'May - Jun 2025', desc: 'Framework-free adoption site: dynamic listings, search and filters, and an inquiry flow in vanilla JavaScript.', techs: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'MongoDB', 'Git', 'GitHub', 'Figma'], repo: 'https://github.com/tomasorpa/pet-adoption' },
  { id: 'translator', title: 'Google Translator Clone', img: '/assets/translatormock.png', date: 'Dec 2024 - Jan 2025', desc: 'Detects any input language and translates to English, Spanish or French through an AI translation API.', techs: ['React', 'TypeScript', 'Node.js', 'Express.js', 'AI APIs', 'REST APIs', 'Git', 'GitHub'], repo: 'https://github.com/tomasorpa/Translator-clone' },
  { id: 'calendar', title: 'Calendar App', img: '/assets/calendarmock.png', date: 'Nov - Dec 2024', desc: 'Team calendar on the MERN stack with multi-user auth and real-time event create, edit and delete.', techs: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JavaScript', 'Git', 'GitHub'], repo: 'https://github.com/tomasorpa/calendar-app-backend' },
  { id: 'journal', title: 'Journal App', img: '/assets/journalmock.png', date: 'Sep - Oct 2024', desc: 'Personal journal with full CRUD, real-time Firebase sync and media uploads via Cloudinary.', techs: ['React', 'Material UI', 'Firebase', 'JavaScript', 'Git', 'GitHub'], repo: 'https://github.com/tomasorpa/JournalApp', live: 'https://journalapp-tomasorpa.vercel.app/' },
];
export default class Portfolio extends React.Component {
  static defaultProps = { accent: "claude-orange", heroLayout: "hello", timelineStyle: "cn-tower", contactForm: false, expandFirstCase: false, animations: true, bookingUrl: "", cardStyle: "grid", titleFont: "chakra-petch" };
  // Light-motion policy: continuous canvas animation only on capable desktops, never when reduced motion,
  // data-saver or a hidden tab. Everywhere else the scenes are drawn on scroll only.
  richMotion() {
    if (this.props.animations === false || document.hidden) return false;
    if (this._rich === undefined) {
      const c = navigator.connection;
      this._rich = !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine) and (min-width: 1100px)').matches
        && !(c && c.saveData) && (navigator.hardwareConcurrency || 4) >= 4;
    }
    return this._rich;
  }
  state = { open: null, sel: [], q: '', qFocus: false, qIdx: 0, gpaTip: false, vw: typeof window !== 'undefined' ? window.innerWidth : 1200, menu: false };
  toggleSkill(n) { this.setState(s => ({ sel: s.sel.includes(n) ? s.sel.filter(x => x !== n) : [...s.sel, n] })); }
  skillVals() {
    const sel = this.state.sel;
    const match = list => PROJECTS.filter(p => list.every(t => p.techs.includes(t)));
    const count = n => match(sel.includes(n) ? sel : [...sel, n]).length;
    const chipBase = { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 12px 7px 10px', borderRadius: 3, fontFamily: 'inherit', fontSize: 14.5, whiteSpace: 'nowrap', transition: 'background-color .15s ease, background-size .6s cubic-bezier(.4,0,.2,1), color .15s ease' };
    const skillGroups = SKILLS.map(([title, items], gi) => ({ title, idx: String(gi + 1).padStart(2, '0'), qty: '(' + String(items.length).padStart(2, '0') + ')', items: items.map(([name, icon]) => {
      const c = count(name), on = sel.includes(name);
      return { name, icon, iconStyle: { width: 18, height: 18, flex: 'none', display: 'block', background: `url("${icon}") center / contain no-repeat` }, on, disabled: !c, count: c || '', title: c ? `${c} project${c > 1 ? 's' : ''} built with ${[...sel.filter(x => x !== name), name].join(' + ')}` : (sel.length ? 'No project combines this with your selection' : 'Used at work, no public project yet'),
        onClick: () => c && this.toggleSkill(name),
        wire: c ? '1' : undefined,
        style: { ...chipBase, cursor: c ? 'pointer' : 'default', border: 0, boxShadow: 'inset 0 0 0 1px ' + (on ? 'var(--primary)' : 'var(--border-strong)'), background: 'linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, ' + (on ? 'rgba(var(--acc-rgb), 0.16)' : 'rgba(255,255,255,0.03)'), color: on ? 'var(--text-strong)' : (c ? 'var(--label)' : 'var(--text-dim)') },
        countStyle: { minWidth: 18, height: 18, padding: '0 5px', boxSizing: 'border-box', borderRadius: 9, fontSize: 11, fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums', background: on ? 'var(--primary)' : 'rgba(255,255,255,0.08)', color: on ? '#fff' : 'var(--text-muted)' } };
    }) }));
    const list = sel.length ? match(sel) : [];
    const iconOf = n => { for (const [, items] of SKILLS) for (const [nm, ic] of items) if (nm === n) return ic; return ''; };
    const shownProjects = list.map((p, pi) => ({ ...p, idx: String(pi + 1).padStart(2, '0'),
      status: p.featured ? 'Featured' : (p.live ? 'Live' : 'Archived'), tagVariant: p.featured || p.live ? 'accent' : 'quiet',
      imgStyle: { width: '100%', height: '100%', backgroundImage: `url("${p.img}")`, backgroundSize: 'cover', backgroundPosition: p.pos || 'center top' },
      techs: [...p.techs.filter(t => sel.includes(t)), ...p.techs.filter(t => !sel.includes(t) && !['Git', 'GitHub'].includes(t))].slice(0, 6).map(t => ({ name: t, style: { fontSize: 12, padding: '3px 9px', borderRadius: 20, whiteSpace: 'nowrap', border: '1px solid ' + (sel.includes(t) ? 'rgba(var(--acc-rgb), 0.5)' : 'var(--border)'), color: sel.includes(t) ? 'var(--primary-light)' : 'var(--text-dim)' } })),
      isCase: p.id === 'motus', liveHref: p.live || '', repoHref: p.repo || '', hasLive: !!p.live, hasRepo: !!p.repo,
      external: !p.featured, cta: p.featured ? 'Read case study' : 'View code on GitHub',
      onOpen: () => { if (p.featured) { this.setState({ open: p.id }); const el = document.getElementById('projects'); el && window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' }); } else window.open(p.repo, '_blank'); } }));
    const n = list.length;
    const q = this.state.q.trim().toLowerCase();
    const all = []; SKILLS.forEach(([, items]) => items.forEach(([nm, ic]) => { if (!all.find(x => x[0] === nm)) all.push([nm, ic]); }));
    const opts = all.filter(([nm]) => !sel.includes(nm) && count(nm) > 0 && (!q || nm.toLowerCase().includes(q)))
      .sort((a, b) => (q ? (a[0].toLowerCase().startsWith(q) ? 0 : 1) - (b[0].toLowerCase().startsWith(q) ? 0 : 1) : 0) || count(b[0]) - count(a[0])).slice(0, 6);
    const idx = Math.min(this.state.qIdx, Math.max(opts.length - 1, 0));
    const pick = nm => { this.toggleSkill(nm); this.setState({ q: '', qIdx: 0 }); };
    const suggestions = opts.map(([nm, ic], i) => ({ name: nm, icon: ic, count: count(nm), active: i === idx,
      iconStyle: { width: 16, height: 16, flex: 'none', display: 'block', background: `url("${ic}") center / contain no-repeat` },
      onPick: ev => { ev.preventDefault(); pick(nm); },
      style: { display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, border: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, whiteSpace: 'nowrap', color: 'var(--label)', background: i === idx ? 'var(--surface-hover)' : 'transparent' } }));
    const show = this.state.qFocus && (q.length > 0 || true);
    const techVals = {
      techQuery: this.state.q, suggestions, showSuggest: show && (opts.length > 0 || q.length > 0), noSuggest: show && q.length > 0 && !opts.length,
      techPlaceholder: sel.length ? 'Add technology…' : 'Type a technology…',
      onTechInput: ev => this.setState({ q: ev.target.value, qIdx: 0 }),
      onTechFocus: () => this.setState({ qFocus: true }),
      onTechBlur: () => this.setState({ qFocus: false }),
      onTechKey: ev => {
        if (ev.key === 'ArrowDown') { ev.preventDefault(); this.setState({ qIdx: Math.min(idx + 1, opts.length - 1) }); }
        else if (ev.key === 'ArrowUp') { ev.preventDefault(); this.setState({ qIdx: Math.max(idx - 1, 0) }); }
        else if (ev.key === 'Enter' && opts[idx]) { ev.preventDefault(); pick(opts[idx][0]); }
        else if (ev.key === 'Backspace' && !this.state.q && sel.length) this.toggleSkill(sel[sel.length - 1]);
        else if (ev.key === 'Escape') ev.target.blur();
      }
    };
    return { ...techVals, skillGroups, shownProjects, hasFilter: sel.length > 0, noFilter: sel.length === 0,
      filterSummary: sel.length ? `${n} project${n === 1 ? '' : 's'} using` : `${PROJECTS.length} projects behind this toolkit`,
      selChips: sel.map(name => { const icon = iconOf(name); return { name, icon, title: `Remove ${name}`, iconStyle: { width: 15, height: 15, flex: 'none', display: 'block', background: `url("${icon}") center / contain no-repeat` }, onRemove: () => this.toggleSkill(name) }; }),
      clearFilter: () => this.setState({ sel: [] }) };
  }
  toggle(k) { this.setState(s => ({ open: s.open === k ? null : k })); }
  serpRef = React.createRef();
  stairsRef = (el) => {
    if (this.stairIO) { this.stairIO.disconnect(); this.stairIO = null; }
    if (!el) return;
    if (this.props.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!this.state.stairsIn) this.setState({ stairsIn: true }); return; }
    this.stairIO = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { this.setState({ stairsIn: true }); this.stairIO && this.stairIO.disconnect(); } }, { threshold: 0, rootMargin: '0px 0px -15% 0px' });
    this.stairIO.observe(el);
    clearTimeout(this.stairT); this.stairT = setTimeout(() => { if (!this.state.stairsIn) this.setState({ stairsIn: true }); }, 4000);
  };
  stairVals() {
    const sel = this.state.expSel === undefined ? 3 : this.state.expSel, on = !!this.state.stairsIn, ease = 'cubic-bezier(.2,.7,.2,1)';
    const kind = this.props.timelineStyle ?? 'cn-tower', pyr = kind === 'pyramid', wire = kind === 'wireframe' || kind === 'wire-pyramid' || kind === 'cn-tower';
    const wireCards = [[72, 68], [3, 46], [72, 30], [6, 4]];
    const nodes = pyr ? [[29, 85.7], [65, 64.3], [41, 42.9], [53, 21.4]] : [[42, 92.9], [54, 71.4], [63, 46.4], [70, 12.5]];
    const right = pyr ? [false, true, false, true] : [false, false, false, false], gapP = pyr ? 3 : 5;
    const out = { isWireArt: wire, isMountainArt: !pyr && !wire, isPyramidArt: pyr, mtWide: this.state.vw >= 1100, mtNarrow: this.state.vw < 1100,
      mtRoute: { stroke: 'var(--primary-light)', strokeDasharray: 1 },
      mtPromo: { position: 'absolute', left: '58%', top: '22%', transform: 'translate(-50%, -50%)', zIndex: 3, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 20, background: 'var(--primary)', color: '#fff', fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', whiteSpace: 'nowrap', boxShadow: 'var(--shadow)', opacity: on ? 1 : 0, transition: 'opacity .5s ease 1.6s' } };
    for (let i = 0; i < 4; i++) {
      const isOn = sel === i, dl = 200 + i * 420, top = i === 3;
      out['mt' + i] = {
        on: isOn, select: () => { this.userPicked = true; this.setState({ expSel: i }); },
        dot: { position: 'absolute', left: nodes[i][0] + '%', top: nodes[i][1] + '%', width: 18, height: 18, marginLeft: -9, marginTop: -9, outline: isOn ? '2px solid rgba(var(--acc-rgb), 0.45)' : 'none', outlineOffset: 3, boxSizing: 'border-box', borderRadius: '50%', display: 'flex', zIndex: 2, border: top ? '0' : '2px solid var(--primary-light)', background: top ? 'transparent' : (isOn ? 'var(--primary-light)' : 'var(--page-bg)'), padding: 0, cursor: 'pointer', transition: 'opacity .4s ease, transform .4s ' + ease + ', background .15s ease, box-shadow .2s ease' },
        line: wire ? { display: 'none' } : { position: 'absolute', left: right[i] ? 'calc(' + nodes[i][0] + '% + 9px)' : (nodes[i][0] - gapP) + '%', width: 'calc(' + gapP + '% - 9px)', top: nodes[i][1] + '%', height: 0, borderTop: '1px dashed rgba(var(--acc-rgb), 0.6)', zIndex: 1, transition: 'opacity .4s ease' },
        card: { position: 'absolute', left: wire ? wireCards[i][0] + '%' : right[i] ? (nodes[i][0] + gapP) + '%' : 'calc(' + (nodes[i][0] - gapP) + '% - min(24%, 260px))', top: wire ? wireCards[i][1] + '%' : 'calc(' + nodes[i][1] + '% - 50px)', width: 'min(24%, 260px)', boxSizing: 'border-box', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 16px', textAlign: 'left', fontFamily: 'inherit', cursor: 'pointer', isolation: 'isolate', overflow: 'hidden', background: 'linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, rgba(10,12,16,0.86)', borderRadius: 6, border: 0, boxShadow: 'inset 0 0 0 1px ' + (isOn ? 'rgba(var(--acc-rgb), 0.55)' : 'var(--border-strong)'), transition: 'opacity .5s ' + ease + ', transform .55s ' + ease + ', box-shadow .18s ease' },
        inner: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3, textAlign: 'left', position: 'relative', isolation: 'isolate', overflow: 'hidden', background: 'transparent', border: 0, borderRadius: 6, padding: '14px 16px', boxShadow: 'inset 0 0 0 1px ' + (isOn ? 'rgba(var(--acc-rgb), 0.55)' : 'var(--border-strong)'), transition: 'box-shadow .18s ease' },
        row: { position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: 0, width: '100%', border: 0, background: 'transparent', fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left', opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(12px)', transition: 'opacity .5s ' + ease + ' ' + (3 - i) * 140 + 'ms, transform .55s ' + ease + ' ' + (3 - i) * 140 + 'ms, background .15s ease' },
        dotN: { width: 14, height: 14, flex: 'none', marginLeft: 3, boxSizing: 'border-box', borderRadius: '50%', border: '2px solid var(--primary-light)', background: isOn || top ? 'var(--primary-light)' : 'var(--page-bg)', position: 'relative', zIndex: 1 }
      };
    }
    return out;
  }
  wireH(x, z) {
    if ((this.props.timelineStyle ?? 'cn-tower') === 'wire-pyramid') return Math.max(0, 1 - Math.max(Math.abs(x), Math.abs(z)) / 0.82);
    const pk = [[0, 0, 1, 0.16], [-0.48, 0.3, 0.52, 0.06], [0.46, -0.32, 0.6, 0.07], [0.22, 0.5, 0.36, 0.05], [-0.58, -0.42, 0.34, 0.06], [0.7, 0.2, 0.28, 0.05]];
    let v = 0.14 * Math.exp(-(x * x) / 0.35) * Math.exp(-(z * z) / 0.9);
    for (const [a, b, amp, s] of pk) v += amp * Math.exp(-((x - a) ** 2 + (z - b) ** 2) / s);
    v += 0.018 * Math.sin(x * 9 + z * 5) * Math.cos(z * 7 - x * 3);
    return Math.max(0, v - 0.04);
  }
  wBatch() { const B = new Map(); return { add(col, al, x1, y1, x2, y2) { const k = col + '|' + Math.round(al * 20); let a = B.get(k); if (!a) B.set(k, a = []); a.push(x1, y1, x2, y2); }, flush(ctx) { for (const [k, a] of B) { const [col, q] = k.split('|'); ctx.globalAlpha = q / 20; ctx.strokeStyle = col; ctx.beginPath(); for (let i = 0; i < a.length; i += 4) { ctx.moveTo(a[i], a[i + 1]); ctx.lineTo(a[i + 2], a[i + 3]); } ctx.stroke(); } ctx.globalAlpha = 1; } }; }
  ensureWire() {
    if (this.wireRaf) return;
    clearTimeout(this.wireIdle);
    const loop = t => { this.wireRaf = 0; if (this.wireLast && t - this.wireLast < 40 && this.wireP === this.wireLastP) { this.wireRaf = -1; this.wireIdle = setTimeout(() => { this.wireRaf = requestAnimationFrame(loop); }, 40 - (t - this.wireLast)); return; } this.wireLast = t; this.wireLastP = this.wireP; const cv = document.querySelector('[data-wire]'); if (cv) { const r = cv.getBoundingClientRect(); if (r.bottom < -50 || r.top > window.innerHeight + 50) { this.wireIdle = setTimeout(() => { this.wireRaf = requestAnimationFrame(loop); }, 250); this.wireRaf = -1; return; } } if (this.drawWire(t)) this.wireRaf = requestAnimationFrame(loop); };
    this.wireRaf = requestAnimationFrame(loop);
  }
  drawWire(t) {
    const cv = document.querySelector('[data-wire]'); if (!cv) return false;
    const box = cv.parentElement, W = box.clientWidth, H = box.clientHeight; if (!W || !H) return true;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const mobileTower = !!cv.closest('[data-mt-mbox]');
    const kindKey = mobileTower ? 'cn-tower' : (this.props.timelineStyle ?? 'cn-tower');
    if (this.wireKey !== kindKey) { this.wireGrid = null; this.wireKey = kindKey; }
    if (!this.wireGrid && kindKey === 'cn-tower') {
      const P = [[0, .06], [.03, .045], [.08, .034], [.3, .027], [.55, .021], [.6, .023], [.612, .05], [.628, .078], [.645, .083], [.662, .076], [.676, .05], [.686, .03], [.692, .021], [.772, .019], [.778, .033], [.79, .037], [.802, .026], [.81, .015], [1, .003]];
      const rAt = y => { for (let k = 1; k < P.length; k++) if (y <= P[k][0]) { const [y0, r0] = P[k - 1], [y1, r1] = P[k]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return .01; };
      const lobe = (y, th) => 1 + 1.1 * Math.pow(Math.max(0, Math.cos(3 * th)), 3) * Math.max(0, 1 - y / 0.14);
      const ys = []; for (let y = 0; y < 0.6; y += 0.03) ys.push(y); for (let y = 0.6; y <= 0.695; y += 0.008) ys.push(y); for (let y = 0.72; y < 0.775; y += 0.026) ys.push(y); for (let y = 0.775; y <= 0.812; y += 0.007) ys.push(y); for (let y = 0.85; y <= 1.0001; y += 0.05) ys.push(y);
      const pt = (y, th) => { const r = rAt(y) * lobe(y, th); return [r * Math.cos(th), y, r * Math.sin(th)]; };
      const L = [];
      ys.forEach(y => { const l = []; for (let k = 0; k <= 32; k++) l.push(pt(y, k / 32 * Math.PI * 2)); L.push(l); });
      for (let m = 0; m < 16; m++) { const th = m / 24 * Math.PI * 2; L.push(ys.map(y => pt(y, th))); }
      const C = [];
      C.push([[-0.9, 0, 0], [0.9, 0, 0]]); C.push([[-0.9, -0.03, 0], [0.9, -0.03, 0]]); C.push([[-0.9, -0.03, 0], [-0.9, 0, 0]]); C.push([[0.9, -0.03, 0], [0.9, 0, 0]]);
      const bld = (cx, w, ht, back, type) => { const x0 = cx - w / 2, x1 = cx + w / 2, z = back ? 1 : 0;
        let top = [[x0, ht], [x1, ht]];
        if (type === 'slant') top = [[x0, ht], [x1, ht - w * 0.6]];
        if (type === 'step') top = [[x0, ht - 0.05], [x0 + w * 0.18, ht - 0.05], [x0 + w * 0.18, ht - 0.025], [x0 + w * 0.32, ht - 0.025], [x0 + w * 0.32, ht], [x1 - w * 0.32, ht], [x1 - w * 0.32, ht - 0.025], [x1 - w * 0.18, ht - 0.025], [x1 - w * 0.18, ht - 0.05], [x1, ht - 0.05]];
        if (type === 'spire') top = [[x0, ht], [x0 + w * 0.3, ht], [x0 + w * 0.3, ht + 0.03], [x1 - w * 0.3, ht + 0.03], [x1 - w * 0.3, ht], [x1, ht]];
        const yTop = x => { for (let k = 1; k < top.length; k++) if (x <= top[k][0] + 1e-6) { const [a0, b0] = top[k - 1], [a1, b1] = top[k]; return a1 === a0 ? Math.min(b0, b1) : b0 + (b1 - b0) * (x - a0) / (a1 - a0); } return top[top.length - 1][1]; };
        C.push([[x0, 0, z], ...top.map(([x, y]) => [x, y, z]), [x1, 0, z]]);
        const cols = Math.max(2, Math.round(w / (back ? 0.024 : 0.016))); for (let c = 1; c < cols; c++) { const x = x0 + (x1 - x0) * c / cols; C.push([[x, 0.004, z], [x, yTop(x) - 0.006, z]]); }
        for (let y = 0.02; y < ht - 0.006; y += back ? 0.026 : 0.018) { const segs = []; C.push([[x0, y, z], [x1, y, z]].map(p => p[1] > yTop(p[0]) ? [p[0], yTop(p[0]), z] : p)); }
        if (!back) { C.push([[x0, 0.012, z], [x1, 0.012, z]]); C.push([[x0 - 0.004, 0.012, z], [x0 - 0.004, 0, z]]); }
        if (type === 'spire') { C.push([[cx - w * 0.12, ht + 0.03, z], [cx - w * 0.12, ht + 0.1, z]]); C.push([[cx + w * 0.12, ht + 0.03, z], [cx + w * 0.12, ht + 0.075, z]]); }
        else if (!back && ht > 0.3 && type !== 'slant') C.push([[cx, ht, z], [cx, ht + 0.05, z]]); };
      [[-0.8, .07, .2], [-0.7, .06, .26, 'slant'], [-0.6, .08, .18], [-0.52, .05, .3, 'step'], [-0.18, .06, .22], [-0.11, .05, .3, 'spire'], [0.1, .06, .34, 'step'], [0.2, .07, .26], [0.33, .06, .4, 'slant'], [0.43, .07, .32], [0.55, .06, .44, 'spire'], [0.64, .08, .3, 'step'], [0.74, .06, .36], [0.83, .07, .26, 'slant'], [-0.88, .05, .14], [0.9, .05, .18]].forEach(b => bld(b[0], b[1], b[2], true, b[3]));
      [[-0.794,0.061,0.242],[-0.715,0.073,0.303],[-0.648,0.061,0.255],[-0.594,0.048,0.182],[-0.527,0.061,0.23],[-0.248,0.061,0.255],[-0.182,0.073,0.291],[-0.121,0.048,0.218],[-0.067,0.061,0.17],[0.127,0.085,0.364],[0.224,0.061,0.242],[0.297,0.085,0.315],[0.376,0.073,0.182],[0.455,0.085,0.461],[0.527,0.061,0.242],[0.618,0.097,0.376],[0.721,0.085,0.473],[0.8,0.073,0.279]].forEach((b, bi) => bld(b[0], b[1], b[2], false, { 1: 'slant', 6: 'step', 9: 'slant', 13: 'spire', 15: 'step', 16: 'step', 11: 'slant' }[bi]));
      const DX = -0.39, DR = 0.22, DH = 0.105, WALL = 0.062;
      C.push([[DX - DR, 0, 0], [DX - DR, WALL, 0]]); C.push([[DX + DR, 0, 0], [DX + DR, WALL, 0]]);
      C.push([[DX - DR - 0.012, 0, 0], [DX - DR - 0.012, WALL * 0.55, 0], [DX - DR, WALL * 0.55, 0]]); C.push([[DX + DR + 0.012, 0, 0], [DX + DR + 0.012, WALL * 0.55, 0], [DX + DR, WALL * 0.55, 0]]);
      const NA = 16, aw = 2 * DR / NA;
      for (let k = 0; k < NA; k++) { const ax = DX - DR + aw * (k + 0.5), l = [[ax - aw * 0.36, 0.004, 0], [ax - aw * 0.36, WALL * 0.42, 0]]; for (let s = 0; s <= 8; s++) { const th = Math.PI - s / 8 * Math.PI; l.push([ax + Math.cos(th) * aw * 0.36, WALL * 0.42 + Math.sin(th) * aw * 0.36, 0]); } l.push([ax + aw * 0.36, 0.004, 0]); C.push(l);
        C.push([[ax - aw * 0.5, WALL * 0.62, 0], [ax - aw * 0.5, WALL * 0.92, 0]]); C.push([[ax - aw * 0.25, WALL * 0.66, 0], [ax + aw * 0.25, WALL * 0.66, 0], [ax + aw * 0.25, WALL * 0.86, 0], [ax - aw * 0.25, WALL * 0.86, 0], [ax - aw * 0.25, WALL * 0.66, 0]]); }
      [0.004, WALL * 0.58, WALL * 0.94, WALL].forEach(y => C.push([[DX - DR, y, 0], [DX + DR, y, 0]]));
      C.push([[DX - DR - 0.006, WALL + 0.006, 0], [DX + DR + 0.006, WALL + 0.006, 0]]);
      const arcs = [1, 0.82, 0.62, 0.4], arcPts = (f, sh) => { const l = []; for (let a = 0; a <= 48; a++) { const u = -1 + a / 24, uu = u * (1 - sh); l.push([DX + uu * DR, WALL + 0.006 + DH * f * Math.sqrt(Math.max(0, 1 - u * u)), 0]); } return l; };
      arcs.forEach((f, ai) => C.push(arcPts(f, ai * 0.07)));
      for (let ai = 0; ai < arcs.length; ai++) { const f0 = arcs[ai], f1 = arcs[ai + 1] ?? 0, sh0 = ai * 0.07, sh1 = (ai + 1) * 0.07, n = 12 - ai * 2;
        for (let m = 1; m < n; m++) { const u = -1 + 2 * m / n, y0 = WALL + 0.006 + DH * f0 * Math.sqrt(1 - u * u), y1 = WALL + 0.006 + DH * f1 * Math.sqrt(Math.max(0, 1 - u * u)); C.push([[DX + u * (1 - sh0) * DR, y0, 0], [DX + u * (1 - sh1) * DR, ai === arcs.length - 1 ? WALL + 0.006 : y1, 0]]); } }
      [[-0.75, 0.6], [0.75, 0.6]].forEach(([u]) => { const x = DX + u * DR; C.push([[x, WALL + 0.006, 0], [x, WALL + DH * 0.9, 0]]); C.push([[x - 0.012, WALL + DH * 0.9, 0], [x + 0.012, WALL + DH * 0.9, 0], [x + 0.012, WALL + DH * 0.96, 0], [x - 0.012, WALL + DH * 0.96, 0], [x - 0.012, WALL + DH * 0.9, 0]]); });
      this.cityLines = C;
      this.towerLines = L; this.wireGrid = []; this.wireN = 0; this.wireRoute = [[0, 0, 0, 0]];
      this.wireNodes = [[0.05, 0.1, 0], [0.026, 0.37, 0], [0.08, 0.645, 0], [0.035, 0.79, 0]];
    }
    if (!this.wireGrid) {
      const N = 42, g = [], mx = { v: 0 };
      for (let i = 0; i <= N; i++) { g[i] = []; for (let j = 0; j <= N; j++) { const x = -1 + 2 * i / N, z = -1 + 2 * j / N, y = this.wireH(x, z); g[i][j] = [x, y, z]; if (y > mx.v) mx.v = y; } }
      g.forEach(r => r.forEach(p => { p[1] /= mx.v; }));
      const route = []; let cm = 0;
      for (let k = 0; k <= 80; k++) { const u = k / 80, x = 0.95 * (1 - u), z = 0.78 * (1 - u) + 0.06 * Math.sin(u * 9) * (1 - u); const y = this.wireH(x, z) / mx.v; cm = Math.max(cm, y); route.push([x, y + 0.012, z, cm]); }
      this.wireGrid = g; this.wireRoute = route; this.wireN = N;
      this.wireNodes = [[0.6, 0.55], [-0.7, 0.35], [0.4, -0.2], [0, 0]].map(([x, z]) => [x, this.wireH(x, z) / mx.v + 0.012, z]);
      this.wireNodes[3][1] = Math.max(...g.flat().map(q => q[1])) + 0.012;
    }
    const motion = this.richMotion();
    if (kindKey === 'cn-tower') return this.drawTower(t, ctx, box, W, H, motion);
    const a = -0.5 + (motion ? 0.16 * Math.sin(t / 5200) : 0), tilt = 0.42, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt);
    const S = Math.min(W * 0.27, H * 0.66), cx = W * 0.5, cy = H * 0.74;
    const pr = (x, y, z) => { const x1 = x * ca - z * sa, z1 = x * sa + z * ca; const y2 = y * 0.95 * ct - z1 * st, z2 = y * 0.95 * st + z1 * ct; const f = 3.2 / (3.2 + z2 * -1); return [cx + x1 * f * S, cy - y2 * f * S]; };
    const p = this.wireP ?? 0, routeP = Math.max(0, Math.min(1, p / 0.9)), rt = this.wireRoute;
    const ri = Math.round(routeP * (rt.length - 1)), lev = p <= 0.001 ? -1 : p >= 0.999 ? 2 : routeP * 1.08;
    const g = this.wireGrid, N = this.wireN;
    ctx.lineWidth = 1;
    const bt = this.wBatch(); const seg = (A, B) => { const m = (A[1] + B[1]) / 2; if (m > lev) return; const front = lev - m < 0.06 && lev < 2; const P1 = pr(A[0], A[1], A[2]), P2 = pr(B[0], B[1], B[2]); bt.add(front ? this.wireAcc : '#e8ecf2', front ? 0.9 : 0.22 + 0.45 * m, P1[0], P1[1], P2[0], P2[1]); };
    if (!this.wireAcc) this.wireAcc = getComputedStyle(box).getPropertyValue('--primary-light').trim() || '#d97757';
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { if (i < N) seg(g[i][j], g[i + 1][j]); if (j < N) seg(g[i][j], g[i][j + 1]); }
    bt.flush(ctx);
    ctx.globalAlpha = 1; ctx.strokeStyle = this.wireAcc; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';

    
    if (box.matches('[data-mt-mbox]')) return motion;
    const at = [0.1, 0.4, 0.7, 1], br = box.getBoundingClientRect(), placed = [];
    const verts = []; for (let i2 = 0; i2 <= N; i2++) for (let j2 = 0; j2 <= N; j2++) { const v = g[i2][j2]; verts.push(pr(v[0], v[1], v[2])); }
    const slotsY = [0.86, 0.64, 0.42, 0.2].map(f => H * f), sideOf = [1, -1, 1, -1];
    const edgeAt = (y, s) => { let best = null; for (const v of verts) if (Math.abs(v[1] - y) < 7) { if (best === null || (s > 0 ? v[0] > best : v[0] < best)) best = v[0]; } return best; };
    for (let i = 0; i < 4; i++) {
      const nd = this.wireNodes[i], q0 = pr(nd[0], nd[1], nd[2]), cwi = (box.querySelector('[data-mt-card="' + i + '"]') || {}).offsetWidth || 260, lim = sideOf[i] > 0 ? W - cwi - 60 : cwi + 60, ex1 = edgeAt(slotsY[i], sideOf[i]), ex0 = ex1 === null ? null : (sideOf[i] > 0 ? Math.min(ex1, lim) : Math.max(ex1, lim)), q = ex0 === null ? q0 : [ex0, slotsY[i]], show = p >= [0.02, 0.25, 0.5, 0.75][i];
      const dot = box.querySelector('[data-camp="' + i + '"]'), card = box.querySelector('[data-mt-card="' + i + '"]');
      if (dot) { dot.style.left = q[0] + 'px'; dot.style.top = q[1] + 'px'; dot.style.opacity = show ? '1' : '0'; dot.style.transform = show ? 'none' : 'scale(.4)'; dot.style.pointerEvents = show ? '' : 'none'; }
      if (card) {
        const cw = card.offsetWidth, ch = card.offsetHeight, right = sideOf[i] > 0;
        const lx = right ? Math.min(W - cw, q[0] + 60) : Math.max(0, q[0] - 60 - cw);
        const ty = Math.max(0, Math.min(H - ch, q[1] - ch / 2));
        placed.push([lx, ty, cw, ch]);
        card.style.left = lx + 'px'; card.style.top = ty + 'px';
      }
      if (card) { card.style.opacity = show ? '1' : '0'; card.style.transform = show ? 'none' : 'translateY(14px)'; card.style.pointerEvents = show ? '' : 'none'; }
      if (show && card) { const c = card.getBoundingClientRect(), ex = c.left - br.left > q[0] ? c.left - br.left : c.right - br.left, ey = Math.max(c.top - br.top + 16, Math.min(c.bottom - br.top - 16, q[1])); ctx.globalAlpha = 0.85; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]); }
      if (show && this.lastShownW !== undefined && i > this.lastShownW && !this.userPicked && this.state.expSel !== i) this.setState({ expSel: i });
    }
    this.lastShownW = [0.02, 0.25, 0.5, 0.75].filter(t => p >= t).length - 1;
    return motion;
  }
  drawTower(t, ctx, box, W, H, motion) {
    if (!this.wireAcc) this.wireAcc = getComputedStyle(box).getPropertyValue('--primary-light').trim() || '#d97757';
    const p = this.wireP ?? 0, routeP = Math.max(0, Math.min(1, p / 0.9));
    const lev = p <= 0.001 ? -1 : p >= 0.999 ? 2 : routeP * 1.03;
    const sc = 0.82 + 0.18 * (p >= 0.999 ? 1 : routeP);
    const a = (motion ? t / 6000 : 0), ca = Math.cos(a), sa = Math.sin(a);
    const S = Math.min(H * 0.9, W * 0.5) * sc, cx = W * 0.5, baseY = H * 0.95;
    const pr = (x, y, z) => { const x1 = x * ca - z * sa, z1 = x * sa + z * ca; return [cx + x1 * S, baseY - y * S, z1]; };
    const prC = (x, y) => [cx + x * S, baseY - y * S, 0];
    const cb = this.wBatch();
    if (!box.matches('[data-mt-mbox]')) for (const l of this.cityLines) for (let k = 1; k < l.length; k++) {
      const A = l[k - 1], B = l[k], m = (A[1] + B[1]) / 2; if (m * 1.4 > lev) continue;
      const P1 = prC(A[0], A[1]), P2 = prC(B[0], B[1]);
      cb.add('#e8ecf2', A[2] === 1 ? 0.13 : 0.38, P1[0], P1[1], P2[0], P2[1]);
    }
    ctx.lineWidth = 1; cb.flush(ctx);
    ctx.lineWidth = 1;
    const tb = this.wBatch();
    for (const l of this.towerLines) for (let k = 1; k < l.length; k++) {
      const A = l[k - 1], B = l[k], m = (A[1] + B[1]) / 2; if (m > lev) continue;
      const P1 = pr(A[0], A[1], A[2]), P2 = pr(B[0], B[1], B[2]), zz = (P1[2] + P2[2]) / 2, front = lev < 2 && lev - m < 0.04;
      tb.add(front ? this.wireAcc : '#e8ecf2', front ? 0.95 : Math.max(0.1, Math.min(0.75, 0.42 - zz * 1.4)), P1[0], P1[1], P2[0], P2[1]);
    }
    tb.flush(ctx);
    ctx.globalAlpha = 1; ctx.strokeStyle = this.wireAcc;
    if (box.matches('[data-mt-mbox]')) return motion;
    const at = [0.1, 0.4, 0.7, 1], br = box.getBoundingClientRect(), placed = [];
    const verts = []; this.towerLines.forEach(l => l.forEach(v => verts.push(pr(v[0], v[1], v[2]))));
    const slotsY = [0.1, 0.4, 0.7, 1].map(f => baseY - f * S), sideOf = [1, -1, 1, -1];
    const edgeAt = (y, s) => { let best = null; for (const v of verts) if (Math.abs(v[1] - y) < 7) { if (best === null || (s > 0 ? v[0] > best : v[0] < best)) best = v[0]; } return best; };
    for (let i = 0; i < 4; i++) {
      const nd = this.wireNodes[i], q0 = pr(nd[0], nd[1], nd[2]), cwi = (box.querySelector('[data-mt-card="' + i + '"]') || {}).offsetWidth || 260, lim = sideOf[i] > 0 ? W - cwi - 60 : cwi + 60, ex1 = edgeAt(slotsY[i], sideOf[i]), ex0 = ex1 === null ? null : (sideOf[i] > 0 ? Math.min(ex1, lim) : Math.max(ex1, lim)), q = i === 3 ? pr(0, 1, 0) : (ex0 === null ? q0 : [ex0, slotsY[i]]), show = p >= [0.02, 0.25, 0.5, 0.75][i];
      const dot = box.querySelector('[data-camp="' + i + '"]'), card = box.querySelector('[data-mt-card="' + i + '"]');
      if (dot) { dot.style.left = q[0] + 'px'; dot.style.top = q[1] + 'px'; dot.style.opacity = show ? '1' : '0'; dot.style.transform = show ? 'none' : 'scale(.4)'; dot.style.pointerEvents = show ? '' : 'none'; }
      if (card) {
        const cw = card.offsetWidth, ch = card.offsetHeight, right = sideOf[i] > 0;
        const lx = right ? Math.min(W - cw, q[0] + 60) : Math.max(0, q[0] - 60 - cw);
        const ty = Math.max(0, Math.min(H - ch, q[1] - ch / 2));
        placed.push([lx, ty, cw, ch]);
        card.style.left = lx + 'px'; card.style.top = ty + 'px';
      }
      if (card) { card.style.opacity = show ? '1' : '0'; card.style.transform = show ? 'none' : 'translateY(14px)'; card.style.pointerEvents = show ? '' : 'none'; }
      if (show && card) { const c = card.getBoundingClientRect(), ex = c.left - br.left > q[0] ? c.left - br.left : c.right - br.left, ey = Math.max(c.top - br.top + 16, Math.min(c.bottom - br.top - 16, q[1])); ctx.globalAlpha = 0.85; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]); }
      if (show && this.lastShownW !== undefined && i > this.lastShownW && !this.userPicked && this.state.expSel !== i) this.setState({ expSel: i });
    }
    this.lastShownW = [0.02, 0.25, 0.5, 0.75].filter(t => p >= t).length - 1;
    return motion;
  }
  climb() {
    this.climbRaf = 0;
    if (!this.state.stairsIn) { const t = document.querySelector('[data-mt-trail]'); if (this.props.animations === false || (t && t.getBoundingClientRect().top < window.innerHeight * 0.9)) this.setState({ stairsIn: true }); }
    const pin = document.querySelector('[data-mt-pin]'), box = pin && pin.querySelector('[data-mt-box]');
    if (!box) { const mb = document.querySelector('[data-mt-mbox]'); if (mb) { const r = mb.getBoundingClientRect(), vh = window.innerHeight; this.wireP = this.props.animations === false ? 1 : Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (r.height + vh * 0.25))); this.ensureWire(); } return; }
    const clamp = v => Math.max(0, Math.min(1, v)), ease = 'cubic-bezier(.2,.7,.2,1)';
    const r = pin.getBoundingClientRect(), stage = box.getBoundingClientRect().height;
    const p = this.props.animations === false ? 1 : clamp((96 - r.top) / Math.max(1, r.height - stage));
    const ridgeP = clamp(p / 0.35), routeP = clamp(p / 0.9);
    const wireC = box.querySelector('[data-wire]');
    if (wireC) { this.wireP = p; this.ensureWire(); return; }
    const pyrLv = box.querySelectorAll('[data-py-level]');
    if (pyrLv.length) {
      const at = [0.02, 0.28, 0.54, 0.8];
      pyrLv.forEach(g => { const i = +g.dataset.pyLevel, s = p >= at[i]; g.style.opacity = s ? '1' : '0'; g.style.transform = s ? 'none' : 'translateY(24px)'; });
      for (let i = 0; i < 4; i++) {
        const show = p >= at[i] + 0.04;
        box.querySelectorAll('[data-camp="' + i + '"], [data-mt-card="' + i + '"], [data-mt-line="' + i + '"]').forEach(el => { el.style.opacity = show ? '1' : '0'; el.style.transform = show ? 'none' : (el.dataset.mtCard ? 'translateY(14px)' : el.dataset.camp ? 'scale(.4)' : ''); el.style.pointerEvents = show ? '' : 'none'; });
        if (show && this.lastShownP !== undefined && i > this.lastShownP && !this.userPicked && this.state.expSel !== i) this.setState({ expSel: i });
      }
      this.lastShownP = at.filter(a => p >= a + 0.04).length - 1;
      return;
    }
    const ridge = box.querySelector('[data-ridge]'), fill = box.querySelector('[data-mt-fill]'), snow = box.querySelector('[data-snow]'), route = box.querySelector('[data-route]');
    if (ridge) ridge.style.strokeDashoffset = String(1 - ridgeP);
    if (fill) fill.style.opacity = String(ridgeP);
    if (route) route.style.strokeDashoffset = String(1 - routeP);
    if (snow) { snow.style.opacity = routeP > 0.97 ? '1' : '0'; snow.style.transition = 'opacity .5s ease'; }
    if (route && !this.campAt) {
      const len = route.getTotalLength();
      this.campAt = [[420, 520], [540, 400], [630, 260], [700, 70]].map(([x, y]) => { let best = 0, bd = 1e12; for (let l = 0; l <= len; l += 2) { const q = route.getPointAtLength(l); const d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < bd) { bd = d; best = l; } } return best / len; });
    }
    const at = this.campAt || [0, 0.3, 0.6, 1];
    for (let i = 0; i < 4; i++) {
      const show = routeP >= Math.max(0.02, at[i] - 0.01);
      const dot = box.querySelector('[data-camp="' + i + '"]'), card = box.querySelector('[data-mt-card="' + i + '"]');
      if (dot) { dot.style.opacity = show ? '1' : '0'; dot.style.transform = show ? 'none' : 'scale(.4)'; dot.style.pointerEvents = show ? '' : 'none'; }
      const ln = box.querySelector('[data-mt-line="' + i + '"]'); if (ln) ln.style.opacity = show ? '1' : '0';
      if (card) { card.style.opacity = show ? '1' : '0'; card.style.transform = show ? 'none' : 'translateY(14px)'; card.style.pointerEvents = show ? '' : 'none'; }
      if (show && this.lastShown !== undefined && i > this.lastShown && this.state.expSel !== i && !this.userPicked) this.setState({ expSel: i });
    }
    this.lastShown = at.filter(a => routeP >= a - 0.01).length - 1;
  }
  syncSelectedCards() {
    document.querySelectorAll('[data-mt-card]').forEach(el => { const sel = el.getAttribute('aria-pressed') === 'true'; if (sel) this.wireTrace(el, 1); else if (!el.matches(':hover') && (el.__wT || el.__wP)) this.wireTrace(el, 0); });
  }
  wireTrace(el, target) {
    if (!target && el.getAttribute('aria-pressed') === 'true') target = 1;
    if (el.dataset.mtCard !== undefined) { const dot = (el.closest('[data-mt-box]') || document).querySelector('[data-camp="' + el.dataset.mtCard + '"]');
      if (dot) { const sel = el.getAttribute('aria-pressed') === 'true'; if (sel) target = 1; dot.__bg = el.dataset.mtCard === '3' ? 'transparent' : (sel ? 'var(--primary-light)' : 'var(--page-bg)'); dot.style.transition = (dot.style.transition || '') .includes('box-shadow') ? dot.style.transition : (dot.style.transition ? dot.style.transition + ', ' : '') + 'background .35s ease, box-shadow .35s ease';
        dot.style.background = target ? 'var(--primary-light)' : dot.__bg; dot.style.boxShadow = target ? '0 0 0 5px rgba(var(--acc-rgb), 0.22), 0 0 14px rgba(var(--acc-rgb), 0.45)' : ''; } }
    el.__wT = target;
    if (el.dataset.mtCard !== undefined) el.__wBs = el.getAttribute('aria-pressed') === 'true' ? 'inset 0 0 0 1px rgba(var(--acc-rgb), 0.55)' : 'inset 0 0 0 1px var(--border-strong)';
    if (el.__wRaf) return;
    if (el.__wP === undefined) { el.__wP = 0; el.__wBs = (el.style.boxShadow || '').split(', 0 0 ')[0] || 'inset 0 0 0 1px var(--border-strong)'; }
    let last = performance.now();
    const step = now => {
      const dt = now - last; last = now;
      el.__wP += (el.__wT > el.__wP ? 1 : -1) * dt / (el.__wT ? 520 : 320);
      el.__wP = Math.max(0, Math.min(1, el.__wP));
      const p = el.__wP, s = k => Math.max(0, Math.min(1, p * 4 - k)) * 100;
      el.style.backgroundSize = s(0) + '% 1px, 1px ' + s(1) + '%, ' + s(2) + '% 1px, 1px ' + s(3) + '%, auto';
      const g = Math.max(0, p * 4 - 3);
      el.style.boxShadow = (el.__wBs || 'inset 0 0 0 1px var(--border-strong)') + (g > 0 ? ', 0 0 ' + (8 + 18 * g) + 'px rgba(var(--acc-rgb), ' + (0.28 * g).toFixed(3) + ')' : '');
      if (p !== el.__wT) el.__wRaf = requestAnimationFrame(step); else { el.__wRaf = 0; if (!p) { el.style.boxShadow = el.__wBs || 'inset 0 0 0 1px var(--border-strong)'; el.__wP = undefined; } }
    };
    el.__wRaf = requestAnimationFrame(step);
  }
  componentDidMount() {
    this.onWireOver = e => { const src = e.target.closest && e.target.closest('[data-camp]'); const el = (() => { const t = e.target.closest && e.target.closest('[data-wire-card], [data-camp]'); if (!t) return null; if (t.dataset.camp !== undefined) { const c = (t.closest('[data-mt-box]') || document).querySelector('[data-mt-card="' + t.dataset.camp + '"]'); if (c) c.__viaDot = t; return c; } return t; })(); if (src && el && e.relatedTarget && src.contains(e.relatedTarget)) return; if (!el) return; if (e.relatedTarget && el.contains(e.relatedTarget)) return; this.wireTrace(el, 1); };
    this.onWireOut = e => { const src = e.target.closest && e.target.closest('[data-camp]'); const el = (() => { const t = e.target.closest && e.target.closest('[data-wire-card], [data-camp]'); if (!t) return null; if (t.dataset.camp !== undefined) { const c = (t.closest('[data-mt-box]') || document).querySelector('[data-mt-card="' + t.dataset.camp + '"]'); if (c) c.__viaDot = t; return c; } return t; })(); if (src && el && e.relatedTarget && src.contains(e.relatedTarget)) return; if (!el) return; if (e.relatedTarget && el.contains(e.relatedTarget)) return; this.wireTrace(el, 0); };
    document.addEventListener('mouseover', this.onWireOver); document.addEventListener('mouseout', this.onWireOut);
    this.onClimb = () => { if (!this.climbRaf) this.climbRaf = requestAnimationFrame(() => this.climb()); };
    window.addEventListener('scroll', this.onClimb, { passive: true, capture: true });
    window.addEventListener('resize', this.onClimb);
    this.climbT = setTimeout(this.onClimb, 300); this.onVis = () => { if (!document.hidden) this.onClimb(); }; document.addEventListener('visibilitychange', this.onVis); this.revealT = setTimeout(() => { if (!this.state.stairsIn) this.setState({ stairsIn: true }); }, 3000); this.onResize = () => this.setState({ vw: window.innerWidth, menu: window.innerWidth < 760 ? this.state.menu : false }); window.addEventListener('resize', this.onResize); this.applyTheme(); this.themeT = setTimeout(() => this.applyTheme(), 50); this.anim = setTimeout(() => this.setupMotion(), 400); this.measureSerp(); this.ro = new ResizeObserver(() => this.measureSerp()); this.roT = 0; }
  componentDidUpdate() {
    clearTimeout(this.selT); this.selT = setTimeout(() => this.syncSelectedCards(), 30); this.watchSerp(); this.applyTheme(); }
  applyTheme() {
    const el = document.querySelector('.dos-shell'); if (!el) return;
    const TF = { montserrat: '', 'space-grotesk': "'Space Grotesk', system-ui, sans-serif", sora: "'Sora', system-ui, sans-serif", 'chakra-petch': "'Chakra Petch', system-ui, sans-serif" }[this.props.titleFont ?? 'chakra-petch'];
    const wholePage = (this.props.titleFont ?? 'chakra-petch') === 'chakra-petch';
    if (TF) el.style.setProperty('--font-title', TF); else el.style.removeProperty('--font-title');
    if (TF && wholePage) { el.style.setProperty('--font-body', TF); el.style.fontFamily = TF; } else { el.style.removeProperty('--font-body'); el.style.fontFamily = ''; }
    const red = (this.props.accent ?? 'claude-orange') === 'canada-red';
    const purple = (this.props.accent ?? 'claude-orange') === 'purple';
    const claude = (this.props.accent ?? 'claude-orange') === 'claude-orange';
    const v = claude
      ? { '--primary': '#c15f3c', '--primary-hover': '#a94f30', '--primary-light': '#d97757', '--acc-rgb': '217, 119, 87', '--acc-light-rgb': '217, 119, 87', '--input-focus-ring': '0 0 0 3px rgba(217, 119, 87, 0.28)' }
      : purple
      ? { '--primary': '#9333ea', '--primary-hover': '#7e22ce', '--primary-light': '#c084fc', '--acc-rgb': '168, 85, 247', '--acc-light-rgb': '192, 132, 252', '--input-focus-ring': '0 0 0 3px rgba(168, 85, 247, 0.25)' }
      : red
      ? { '--primary': '#ff0000', '--primary-hover': '#d90000', '--primary-light': '#ff5c5c', '--acc-rgb': '255, 0, 0', '--acc-light-rgb': '255, 92, 92', '--input-focus-ring': '0 0 0 3px rgba(255, 0, 0, 0.25)' }
      : { '--primary': '#1e73be', '--primary-hover': '#1a66ab', '--primary-light': '#6ec1e3', '--acc-rgb': '30, 115, 190', '--acc-light-rgb': '110, 193, 227', '--input-focus-ring': '0 0 0 3px rgba(30, 115, 190, 0.22)' };
    Object.entries(v).forEach(([k, val]) => el.style.setProperty(k, val));
  }
  watchSerp() { const el = this.serpRef.current; if (el && el !== this.roEl) { this.roEl && this.ro.unobserve(this.roEl); this.roEl = el; this.ro.observe(el); this.measureSerp(); } }
  measureSerp() {
    const box = this.serpRef.current; if (!box) return;
    const W = box.clientWidth, r = 22, L = 8, Rt = W - 8;
    const pts = [...box.querySelectorAll('[data-serp-item]')].map(it => ({ x: it.offsetLeft + it.offsetWidth / 2, y: it.offsetTop }));
    if (!pts.length) return;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], right = i % 2 === 0, ex = right ? Rt : L, s = right ? 1 : -1;
      d += ` H ${ex - s * r} Q ${ex} ${a.y} ${ex} ${a.y + r} V ${b.y - r} Q ${ex} ${b.y} ${ex - s * r} ${b.y} H ${b.x}`;
    }
    if (d !== this.state.serpD) this.setState({ serpD: d });
  }
  componentWillUnmount() { document.removeEventListener('visibilitychange', this.onVis); cancelAnimationFrame(this.scanRaf); clearTimeout(this.wireIdle); document.removeEventListener('mouseover', this.onWireOver); document.removeEventListener('mouseout', this.onWireOut); cancelAnimationFrame(this.wireRaf); clearTimeout(this.revealT); clearInterval(this.climbT); cancelAnimationFrame(this.climbRaf); window.removeEventListener('scroll', this.onClimb, { capture: true }); window.removeEventListener('resize', this.onClimb); clearTimeout(this.stairT); this.stairIO && this.stairIO.disconnect(); clearTimeout(this.anim); window.removeEventListener('resize', this.onResize); clearTimeout(this.fallback); clearInterval(this.roT); this.ro && this.ro.disconnect(); this.io && this.io.disconnect(); this.mo && this.mo.disconnect(); }
  setupMotion() {
    if (this.props.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = document.querySelector('main#top'); if (!main) return;
    const ease = 'cubic-bezier(.2,.7,.2,1)';
    const prime = (el, delay, dist) => {
      if (el.__rv) return; el.__rv = 1;
      el.style.opacity = '0'; el.style.transform = `translateY(${dist}px)`;
      el.style.transition = `opacity .7s ${ease} ${delay}ms, transform .8s ${ease} ${delay}ms`;
      this.io.observe(el);
    };
    const primeLine = (el, delay) => {
      if (el.__rv) return; el.__rv = 1;
      el.style.transformOrigin = 'top'; el.style.transform = 'scaleY(0)';
      el.style.transition = `transform 1s ${ease} ${delay}ms`;
      this.io.observe(el);
    };
    this.io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      if (e.target.dataset.serpPath) { e.target.style.strokeDashoffset = '0'; this.io.unobserve(e.target); return; }
      e.target.style.opacity = ''; e.target.style.transform = e.target.dataset.line ? 'scaleY(1)' : 'none';
      this.io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    const scan = () => {
      main.querySelectorAll('section[data-screen-label^="Hero"]').forEach(h => {
        const kids = h.querySelectorAll(':scope > *, :scope > div:first-child > *');
        [...kids].filter(k => !k.querySelector(':scope > h1') || k.tagName === 'H1').forEach((k, i) => prime(k, i * 90, 20));
      });
      main.querySelectorAll('section:not([data-screen-label^="Hero"]) > *, section:not([data-screen-label^="Hero"]) > div > *').forEach(el => {
        if (el.tagName === 'OL' || el.tagName === 'DL') return;
        const grid = el.parentElement && getComputedStyle(el.parentElement).display === 'grid';
        prime(el, grid ? [...el.parentElement.children].indexOf(el) * 110 : 0, 28);
      });
      main.querySelectorAll('ol > li').forEach(li => {
        prime(li, 0, 24);

      });
      main.querySelectorAll('ol > [data-line]').forEach(l => primeLine(l, 200));
      main.querySelectorAll('[data-serp-path]').forEach(p => { if (p.__rv) return; p.__rv = 1; p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1'; p.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.4,0,.2,1) 200ms'; this.io.observe(p); });
      main.querySelectorAll('[data-serp-item]').forEach(it => prime(it, 0, 24));
      main.querySelectorAll('[data-screen-label^="Case study"]').forEach(c => prime(c, 0, 16));
    };
    scan();
    this.mo = new MutationObserver(() => { if (this.scanRaf) return; this.scanRaf = requestAnimationFrame(() => { this.scanRaf = 0; scan(); }); });
    this.mo.observe(main, { childList: true, subtree: true });
    this.fallback = setTimeout(() => main.querySelectorAll('*').forEach(el => { if (el.__rv && el.style.opacity === '0') { el.style.opacity = ''; el.style.transform = 'none'; } if (el.dataset && el.dataset.line) el.style.transform = 'scaleY(1)'; if (el.dataset && el.dataset.serpPath) el.style.strokeDashoffset = '0'; }), 6000);
  }
  renderVals() {
    const e = React.createElement;
    const pulseDot = e('span', { style: { position: 'relative', width: 12, height: 12, marginTop: 6, flex: 'none', zIndex: 1 } },
      e('span', { style: { position: 'absolute', inset: 0, borderRadius: '50%', background: 'var(--primary-light)', animation: 'beacon 1.8s cubic-bezier(.2,.6,.3,1) infinite' } }),
      e('span', { style: { position: 'absolute', inset: 0, borderRadius: '50%', background: 'var(--primary-light)', boxShadow: '0 0 0 4px rgba(217,119,87,0.18)', animation: 'beaconCore 1.8s ease-in-out infinite' } }));
    const layout = this.props.heroLayout ?? "hello";
    const open = this.state.open ?? (this.props.expandFirstCase ? "motus" : null);
    const tipOn = this.state.gpaTip;
    const gpaTip = e('span', { role: 'tooltip', style: { position: 'absolute', bottom: 'calc(100% + 8px)', right: 0, transform: `translateY(${tipOn ? 0 : 4}px) scale(${tipOn ? 1 : 0.96})`, opacity: tipOn ? 1 : 0, pointerEvents: 'none', transition: 'opacity .15s ease, transform .15s ease', background: 'var(--text-strong)', color: 'var(--page-bg)', fontSize: 12.5, fontWeight: 500, padding: '6px 10px', borderRadius: 6, whiteSpace: 'nowrap', boxShadow: '0 4px 14px rgba(0,0,0,.35)', zIndex: 5 } },
      'View transcript',
      e('span', { style: { position: 'absolute', top: '100%', right: 18, width: 8, height: 8, background: 'var(--text-strong)', transform: 'translateY(-50%) rotate(45deg)', borderRadius: 1 } }));
    const narrow = this.state.vw < 760;
    return {
      isGridCard: (this.props.cardStyle ?? 'grid') !== 'corners', isCornerCard: (this.props.cardStyle ?? 'grid') !== 'grid',
      gpaTip,
      isWide: !narrow, isNarrow: narrow,
      menuOpen: narrow && this.state.menu, menuClosed: !(narrow && this.state.menu),
      toggleMenu: () => this.setState(s => ({ menu: !s.menu })),
      closeMenu: () => this.setState({ menu: false }),
      gpaEnter: () => { clearTimeout(this.tipT); this.tipT = setTimeout(() => this.setState({ gpaTip: true }), 150); },
      gpaLeave: () => { clearTimeout(this.tipT); this.setState({ gpaTip: false }); },
      ...this.skillVals(),
      pulseDot,
      isRed: (this.props.accent ?? 'claude-orange') === 'canada-red',
      serpRef: this.serpRef,
      serpD: this.state.serpD || '',
      isSerpentine: this.props.timelineStyle === 'serpentine',
      isLineTimeline: this.props.timelineStyle === 'line',
      isMountain: ['wireframe', 'wire-pyramid', 'cn-tower', 'mountain', 'pyramid'].includes(this.props.timelineStyle ?? 'cn-tower'), stairsRef: this.stairsRef,
      ...this.stairVals(),
      isHello: layout === "hello",
      isStatement: layout === "statement",
      isCard: layout === "profile-card",
      motusOpen: open === "motus",
      portalOpen: open === "portal",
      motusLabel: open === "motus" ? "Close case study" : "Read case study",
      portalLabel: open === "portal" ? "Close case study" : "Read case study",
      motusIcon: open === "motus" ? "x" : "chevronDown",
      portalIcon: open === "portal" ? "x" : "chevronDown",
      toggleMotus: () => this.toggle("motus"),
      togglePortal: () => this.toggle("portal"),
      openCV: () => window.open("/assets/Tomas_Ortega_Palencia_CV.pdf", "_blank"),
      openTranscript: () => window.open("/assets/Georgian_Transcript.pdf", "_blank"),
      openRecs: () => window.open("https://www.linkedin.com/in/tomasortegap/details/recommendations/", "_blank"),
      openCerts: () => window.open("https://www.linkedin.com/in/tomasortegap/details/certifications/", "_blank"),
      openLinkedIn: () => window.open("https://www.linkedin.com/in/tomasortegap", "_blank"),
      bookCall: () => { window.location.href = this.props.bookingUrl || "mailto:tomasorpa@gmail.com?subject=Let%27s%20book%20a%20call"; }
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
      <div className="dos-shell" style={{minHeight: "100vh", background: "radial-gradient(900px 600px at 85% -5%, rgba(var(--acc-rgb), 0.10), transparent 70%), radial-gradient(800px 600px at 0% 100%, rgba(var(--acc-rgb), 0.05), transparent 70%), var(--page-bg)", backgroundAttachment: "fixed", color: "var(--text)", fontFamily: "var(--font-body)"}}>
        <header style={{position: "sticky", top: "0", zIndex: "10", background: "#0a0c10", borderBottom: "1px solid var(--border)"}}>
          <nav style={{maxWidth: "1080px", margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)", minHeight: "60px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px"}}>
            <a href="#top" aria-label="Tomas Ortega Palencia, back to top" style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "17px", letterSpacing: "-0.01em", color: "var(--text-strong)", whiteSpace: "nowrap", flex: "none", display: "flex", alignItems: "center", gap: "10px"}}>
              <img src="/assets/53cb07fb-eef4-447c-b09a-9c8415d77b2d.webp" alt="" style={{width: "42px", height: "42px", display: "block", flex: "none", objectFit: "contain"}} />
            </a>
            <div style={{display: "flex", alignItems: "center", gap: "clamp(10px, 3vw, 28px)", justifyContent: "flex-end", minWidth: "0", flexShrink: "1"}}>
              {(v.isWide) ? (<>
                <div style={{display: "flex", gap: "24px", fontSize: "14.5px", whiteSpace: "nowrap", minWidth: "0"}}>
                  <a href="#experience" style={{color: "var(--text-muted)"}} className="h0">
                    {"Experience"}
                  </a>
                  <a href="#projects" style={{color: "var(--text-muted)"}} className="h1">
                    {"Projects"}
                  </a>
                  <a href="#skills" style={{color: "var(--text-muted)"}} className="h2">
                    {"Skills"}
                  </a>
                  <a href="#education" style={{color: "var(--text-muted)"}} className="h3">
                    {"Education"}
                  </a>
                  <a href="#contact" style={{color: "var(--text-muted)"}} className="h4">
                    {"Contact"}
                  </a>
                </div>
              </>) : null}
              <button type="button" onClick={v.bookCall} data-wire-card="1" style={{height: "38px", flex: "none", display: "inline-flex", alignItems: "center", gap: "8px", padding: "0 16px", border: "0", borderRadius: "3px", boxShadow: "inset 0 0 0 1px rgba(var(--acc-rgb), 0.55)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, rgba(var(--acc-rgb), 0.14)", color: "var(--text-strong)", fontFamily: "var(--font-mono)", fontSize: "12.5px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", whiteSpace: "nowrap", cursor: "pointer"}} className="h5">
                <span aria-hidden="true" style={{color: "var(--primary-light)"}}>
                  {">"}
                </span>
                <span>
                  {"Book a call"}
                </span>
              </button>
              {(v.isNarrow) ? (<>
                <button type="button" onClick={v.toggleMenu} aria-label="Menu" aria-expanded={v.menuOpen} data-wire-card="1" style={{width: "40px", height: "40px", flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "3px", border: "1px solid var(--border-strong)", background: "rgba(255,255,255,0.04)", color: "var(--text-strong)", cursor: "pointer"}}>
                  {(v.menuClosed) ? (<>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 7h16" />
                      <path d="M4 12h16" />
                      <path d="M4 17h16" />
                    </svg>
                  </>) : null}
                  {(v.menuOpen) ? (<>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </>) : null}
                </button>
              </>) : null}
            </div>
          </nav>
          {(v.menuOpen) ? (<>
            <div style={{borderTop: "1px solid var(--border)", padding: "8px 20px 16px", display: "flex", flexDirection: "column", background: "#0a0c10"}}>
              <a href="#experience" onClick={v.closeMenu} style={{padding: "14px 4px", fontSize: "16px", color: "var(--label)", borderBottom: "1px solid var(--border)"}} className="h6">
                {"Experience"}
              </a>
              <a href="#projects" onClick={v.closeMenu} style={{padding: "14px 4px", fontSize: "16px", color: "var(--label)", borderBottom: "1px solid var(--border)"}} className="h7">
                {"Projects"}
              </a>
              <a href="#skills" onClick={v.closeMenu} style={{padding: "14px 4px", fontSize: "16px", color: "var(--label)", borderBottom: "1px solid var(--border)"}} className="h8">
                {"Skills"}
              </a>
              <a href="#education" onClick={v.closeMenu} style={{padding: "14px 4px", fontSize: "16px", color: "var(--label)", borderBottom: "1px solid var(--border)"}} className="h9">
                {"Education"}
              </a>
              <a href="#contact" onClick={v.closeMenu} style={{padding: "14px 4px", fontSize: "16px", color: "var(--label)", borderBottom: "1px solid var(--border)"}} className="h10">
                {"Contact"}
              </a>
            </div>
          </>) : null}
        </header>
        <main id="top">
          {(v.isHello) ? (<>
          </>) : null}
          {(v.isStatement) ? (<>
            <section data-screen-label="Hero: statement" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(88px, 14vw, 160px) clamp(20px, 4vw, 24px) clamp(72px, 12vw, 140px)", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"}}>
              <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px"}}>
                {(v.isRed) ? (<>
                  <span aria-label="Canada" style={{display: "inline-block", width: "16px", height: "16px", flex: "none", background: "var(--primary)", WebkitMask: "url(\"/assets/d9ec941d-266c-4294-bc5f-1844b7f0fccd.svg\") center / contain no-repeat", mask: "url(\"/assets/d9ec941d-266c-4294-bc5f-1844b7f0fccd.svg\") center / contain no-repeat"}} />
                </>) : null}
                <span>
                  {"AI Product Engineer · Toronto"}
                </span>
              </div>
              <h1 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(40px, 6vw, 72px)", lineHeight: "1.02", letterSpacing: "-0.035em", color: "var(--text-strong)", margin: "0", maxWidth: "900px", textWrap: "balance"}}>
                {"I design and ship AI products, end to end."}
              </h1>
              <p style={{fontSize: "clamp(18px, 1.8vw, 21.5px)", lineHeight: "1.6", color: "var(--text-muted)", maxWidth: "620px", margin: "32px 0 0", textWrap: "pretty"}}>
                {"From the first user flow to production React and TypeScript, with Claude Code and agentic workflows doing the heavy lifting in between."}
              </p>
              <div style={{display: "flex", gap: "12px", marginTop: "44px", flexWrap: "wrap", justifyContent: "center"}}>
                <Button onClick={v.bookCall}>
                  <span style={{whiteSpace: "nowrap"}}>
                    {"Book a call"}
                  </span>
                </Button>
                <Button variant="ghost" external={true} onClick={v.openLinkedIn}>
                  <span style={{whiteSpace: "nowrap"}}>
                    {"LinkedIn"}
                  </span>
                </Button>
                <a className="dos-btn dos-btn--ghost dos-btn--out" href="/assets/Tomas_Ortega_Palencia_CV.pdf" target="_blank" rel="noopener" style={{whiteSpace: "nowrap", textDecoration: "none"}}>
                  {"View CV "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </div>
              <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0", width: "100%", maxWidth: "900px", marginTop: "clamp(56px, 10vw, 110px)", borderTop: "1px solid var(--border)"}}>
                <div style={{padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "6px"}}>
                  <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                    {"Currently"}
                  </div>
                  <div style={{fontSize: "15.5px", color: "var(--label)"}}>
                    {"Junior AI Product Engineer at DevAccelerator"}
                  </div>
                </div>
                <div style={{padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "6px"}}>
                  <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                    {"Shipped"}
                  </div>
                  <div style={{fontSize: "15.5px", color: "var(--label)"}}>
                    {"Client Portal · MOTUS"}
                  </div>
                </div>
                <div style={{padding: "28px 20px 0", display: "flex", flexDirection: "column", gap: "6px"}}>
                  <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                    {"Open to"}
                  </div>
                  <div style={{fontSize: "15.5px", color: "var(--label)"}}>
                    {"AI product & frontend roles · Remote"}
                  </div>
                </div>
              </div>
            </section>
          </>) : null}
          {(v.isCard) ? (<>
            <section data-screen-label="Hero: profile card" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(72px, 12vw, 140px) clamp(20px, 4vw, 24px) clamp(72px, 11vw, 120px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "clamp(40px, 7vw, 72px)"}}>
              <div style={{flex: "1 1 440px", minWidth: "0"}}>
                <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px"}}>
                  {(v.isRed) ? (<>
                    <span aria-label="Canada" style={{display: "inline-block", width: "16px", height: "16px", flex: "none", background: "var(--primary)", WebkitMask: "url(\"/assets/d9ec941d-266c-4294-bc5f-1844b7f0fccd.svg\") center / contain no-repeat", mask: "url(\"/assets/d9ec941d-266c-4294-bc5f-1844b7f0fccd.svg\") center / contain no-repeat"}} />
                  </>) : null}
                  <span style={{color: "#d97757"}}>
                    {"AI Product Engineer · Toronto"}
                  </span>
                </div>
                <h1 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(36px, 4.8vw, 56px)", lineHeight: "1.04", letterSpacing: "-0.035em", color: "var(--text-strong)", margin: "0", textWrap: "balance"}}>
                  {"I design and ship AI products, end to end."}
                </h1>
                <p style={{fontSize: "19px", lineHeight: "1.65", color: "var(--text-muted)", maxWidth: "520px", margin: "28px 0 0", textWrap: "pretty"}}>
                  {"From the first user flow to production React and TypeScript, with Claude Code and agentic workflows doing the heavy lifting in between."}
                </p>
                <div style={{display: "flex", gap: "12px", marginTop: "40px", flexWrap: "wrap"}}>
                  <Button onClick={v.bookCall}>
                    <span style={{whiteSpace: "nowrap"}}>
                      {"Book a call"}
                    </span>
                  </Button>
                  <Button variant="ghost" external={true} onClick={v.openLinkedIn}>
                    <span style={{whiteSpace: "nowrap"}}>
                      {"LinkedIn"}
                    </span>
                  </Button>
                </div>
              </div>
              <div style={{flex: "0 1 380px", minWidth: "0", position: "relative", isolation: "isolate", overflow: "hidden", border: "0", borderRadius: "6px", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, rgba(10,12,16,0.6)", padding: "clamp(22px, 5vw, 32px)", display: "flex", flexDirection: "column", gap: "28px"}} data-wire-card="1">
                {(v.isGridCard) ? (<>
                  <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                </>) : null}
                {(v.isCornerCard) ? (<>
                  <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                    <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                  </span>
                </>) : null}
                <div style={{display: "flex", alignItems: "center", gap: "20px"}}>
                  <img src="/assets/d2c53d53-5d78-4de7-839b-a4abd6f7c325.webp" alt="Tomas Ortega Palencia" style={{width: "96px", height: "96px", flex: "none", borderRadius: "50%", objectFit: "cover", objectPosition: "center 20%", background: "#f1f5f9", border: "1px solid var(--border-strong)", display: "block"}} />
                  <div style={{minWidth: "0"}}>
                    <div style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em", color: "var(--text-strong)"}}>
                      {"Tomas Ortega Palencia"}
                    </div>
                    <div style={{fontSize: "14.5px", color: "var(--text-muted)", marginTop: "4px"}}>
                      {"AI Product Engineer"}
                    </div>
                    <div style={{fontSize: "13.5px", color: "var(--text-dim)", marginTop: "2px"}}>
                      {"Toronto, ON · Remote-friendly"}
                    </div>
                  </div>
                </div>
                <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)"}}>
                  <div style={{padding: "18px 8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", textAlign: "center", minWidth: "0"}}>
                    <div style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "27px", letterSpacing: "-0.02em", color: "var(--text-strong)", fontVariantNumeric: "tabular-nums"}}>
                      {"2+"}
                    </div>
                    <div style={{fontSize: "12.5px", color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                      {"Years shipping"}
                    </div>
                  </div>
                  <div style={{padding: "18px 8px", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", textAlign: "center", minWidth: "0"}}>
                    <div style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "27px", letterSpacing: "-0.02em", color: "var(--text-strong)", fontVariantNumeric: "tabular-nums"}}>
                      {"4"}
                    </div>
                    <div style={{fontSize: "12.5px", color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                      {"Roles"}
                    </div>
                  </div>
                  <div style={{padding: "18px 8px", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", textAlign: "center", minWidth: "0"}}>
                    <div style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "27px", letterSpacing: "-0.02em", color: "var(--text-strong)", fontVariantNumeric: "tabular-nums"}}>
                      {"+18"}
                    </div>
                    <div style={{fontSize: "12.5px", color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                      {"Certifications"}
                    </div>
                  </div>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "18px"}}>
                  <div style={{display: "flex", gap: "14px", alignItems: "center"}}>
                    <span style={{width: "34px", height: "34px", flex: "none", borderRadius: "4px", background: "transparent", boxShadow: "inset 0 0 0 1px rgba(var(--acc-rgb), 0.5)", color: "var(--primary-light)", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        <rect width="20" height="14" x="2" y="6" rx="2" />
                      </svg>
                    </span>
                    <div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "2px"}}>
                      <span style={{fontSize: "11.5px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                        {"Open to"}
                      </span>
                      <span style={{fontSize: "15px", color: "var(--label)"}}>
                        {"AI product & frontend roles · Remote "}
                      </span>
                    </div>
                  </div>
                </div>
                <a className="dos-btn dos-btn--block" href="/assets/Tomas_Ortega_Palencia_CV.pdf" target="_blank" rel="noopener" style={{justifyContent: "center", textDecoration: "none", color: "#fff"}}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                  <span>
                    {"View CV"}
                  </span>
                </a>
              </div>
            </section>
          </>) : null}
          <section data-screen-label="Hero: hello" style={{maxWidth: "1080px", margin: "0 auto", minHeight: "min(760px, calc(100vh - 64px))", boxSizing: "border-box", padding: "clamp(72px, 12vw, 140px) clamp(20px, 4vw, 24px) clamp(48px, 8vw, 80px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "clamp(24px, 3vw, 32px)"}}>
            <h1 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(48px, 9vw, 112px)", lineHeight: "1", letterSpacing: "-0.03em", color: "var(--text-strong)", margin: "0", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0 clamp(12px, 2vw, 24px)"}}>
              <span>
                {"Hi,"}
              </span>
              <span style={{display: "inline-block", width: "clamp(72px, 9vw, 116px)", aspectRatio: "1 / 1", padding: "4px", boxSizing: "border-box", background: "#f4f4f2", borderRadius: "clamp(14px, 1.6vw, 20px)", boxShadow: "0 10px 24px rgba(0,0,0,0.45), 0 2px 4px rgba(0,0,0,0.3)", animation: "heroTilt 6s ease-in-out infinite", transformOrigin: "50% 60%"}}>
                <img src="/assets/9b4c50c6-7ffe-4b8e-a839-0f84ce3a6437.webp" alt="Tomas Ortega Palencia" style={{width: "100%", height: "100%", display: "block", objectFit: "cover", objectPosition: "center 22%", borderRadius: "clamp(10px, 1.2vw, 16px)", filter: "grayscale(1) contrast(1.05)"}} />
              </span>
              <span>
                {"I'm Tomas!"}
              </span>
            </h1>
            <p style={{fontSize: "clamp(17px, 1.7vw, 20px)", lineHeight: "1.7", color: "var(--text-muted)", maxWidth: "640px", margin: "0", textWrap: "pretty"}}>
              {"An AI Product Engineer in Toronto who designs and ships AI products end to end, from the first user flow to production React and TypeScript, with Claude Code and agentic workflows doing the heavy lifting."}
            </p>
            <a href="#experience" aria-label="Scroll to experience" style={{marginTop: "clamp(16px, 3vw, 32px)", width: "44px", height: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--text-strong)", animation: "heroBob 2.4s ease-in-out infinite"}} className="h11">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v16" />
                <path d="m5 13 7 7 7-7" />
              </svg>
            </a>
          </section>
          <section id="experience" data-screen-label="Experience" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(72px, 11vw, 120px) clamp(20px, 4vw, 24px)", borderTop: "1px solid var(--border)"}}>
            <div style={{display: "flex", flexWrap: "wrap", gap: "48px 80px"}}>
              <div style={{flex: "0 1 260px"}}>
                <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "16px"}}>
                  {"Experience"}
                </div>
                <h2 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: "1.08", letterSpacing: "-0.03em", color: "var(--text-strong)", margin: "0"}}>
                  {"Where I've built."}
                </h2>
                <p style={{fontSize: "15px", lineHeight: "1.65", color: "var(--text-muted)", margin: "16px 0 0", maxWidth: "260px", textWrap: "pretty"}}>
                  {"Click a job on the mountain to see its details below."}
                </p>
              </div>
              {(v.isMountain) ? (<>
                <div ref={v.stairsRef} style={{flex: "1 1 100%", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px"}}>
                  {(v.mtWide) ? (<>
                    <div data-mt-pin="1" style={{position: "relative", height: "calc(min(560px, 100vh - 140px) + 80vh)"}}>
                      <div style={{position: "sticky", top: "96px"}}>
                        <div data-mt-box="1" style={{position: "relative", width: "100%", height: "min(560px, calc(100vh - 140px))"}}>
                          {(v.isWireArt) ? (<>
                            <canvas data-wire="1" aria-hidden="true" style={{position: "absolute", inset: "0", width: "100%", height: "100%", display: "block"}} />
                          </>) : null}
                          {(v.isMountainArt) ? (<>
                            <svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true" style={{position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible"}}>
                              <defs>
                                <lineargradient id="mtFill" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0" style={{stopColor: "var(--primary)", stopOpacity: "0.30"}} />
                                  <stop offset="1" style={{stopColor: "var(--primary)", stopOpacity: "0.02"}} />
                                </lineargradient>
                                <lineargradient id="mtBack" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0" style={{stopColor: "var(--primary)", stopOpacity: "0.12"}} />
                                  <stop offset="1" style={{stopColor: "var(--primary)", stopOpacity: "0"}} />
                                </lineargradient>
                              </defs>
                              <path d="M290 560 C311.7 553.3 378.3 546.7 420 520 C461.7 493.3 505 443.3 540 400 C575 356.7 603.3 315 630 260 C656.7 205 680.8 86.7 700 70 C719.2 53.3 730 140 745 160 C760 180 775.8 185.8 790 190 C804.2 194.2 815 173.3 830 185 C845 196.7 864.2 224.2 880 260 C895.8 295.8 914.2 350 925 400 C935.8 450 941.7 533.3 945 560 Z" data-mt-fill="1" fill="url(#mtFill)" stroke="none" />
                              <path data-ridge="1" d="M290 560 C311.7 553.3 378.3 546.7 420 520 C461.7 493.3 505 443.3 540 400 C575 356.7 603.3 315 630 260 C656.7 205 680.8 86.7 700 70 C719.2 53.3 730 140 745 160 C760 180 775.8 185.8 790 190 C804.2 194.2 815 173.3 830 185 C845 196.7 864.2 224.2 880 260 C895.8 295.8 914.2 350 925 400 C935.8 450 941.7 533.3 945 560" pathLength="1" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.55)", strokeDasharray: "1"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                              <path data-snow="1" d="M700 70 C690 86 682 100 674 114 L688 108 L698 122 L710 110 L724 126 L734 124 C726 106 714 88 700 70 Z" style={{fill: "var(--text-strong)", fillOpacity: "0.85"}} />
                              <path d="M420 520 C461.7 493.3 505 443.3 540 400 C575 356.7 603.3 315 630 260 C656.7 205 680.8 86.7 700 70" data-route="1" pathLength="1" fill="none" style={v.mtRoute} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </>) : null}
                          {(v.isPyramidArt) ? (<>
                            <svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true" style={{position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible"}}>
                              <defs>
                                <clippath id="mtBand0">
                                  <rect x="0" y="420" width="1000" height="121" />
                                </clippath>
                                <clippath id="mtBand1">
                                  <rect x="0" y="300" width="1000" height="121" />
                                </clippath>
                                <clippath id="mtBand2">
                                  <rect x="0" y="180" width="1000" height="121" />
                                </clippath>
                                <clippath id="mtBand3">
                                  <rect x="0" y="40" width="1000" height="141" />
                                </clippath>
                              </defs>
                              <g data-py-level="0" style={{transition: "opacity .5s ease, transform .6s cubic-bezier(.2,.7,.2,1)"}}>
                                <g clipPath="url(#mtBand0)">
                                  <polygon points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60 515,140 508,200 530,280 522,350 548,430 570,540" style={{fill: "rgba(var(--acc-rgb), 0.16)"}} />
                                  <polygon points="500,60 515,140 508,200 530,280 522,350 548,430 570,540 740,540 722,505 700,470 690,430 672,390 650,360 628,300 600,250 590,210 560,165 548,150 530,120 512,84" style={{fill: "rgba(var(--acc-rgb), 0.06)"}} />
                                  <polyline points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 512,84 530,120 548,150 560,165 590,210 600,250 628,300 650,360 672,390 690,430 700,470 722,505 740,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 515,140 508,200 530,280 522,350 548,430 570,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.35)"}} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                </g>
                                <line x1="200" x2="800" y1="420" y2="420" style={{stroke: "rgba(var(--acc-rgb), 0.28)", strokeDasharray: "4 6"}} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                              </g>
                              <g data-py-level="1" style={{transition: "opacity .5s ease, transform .6s cubic-bezier(.2,.7,.2,1)"}}>
                                <g clipPath="url(#mtBand1)">
                                  <polygon points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60 515,140 508,200 530,280 522,350 548,430 570,540" style={{fill: "rgba(var(--acc-rgb), 0.22)"}} />
                                  <polygon points="500,60 515,140 508,200 530,280 522,350 548,430 570,540 740,540 722,505 700,470 690,430 672,390 650,360 628,300 600,250 590,210 560,165 548,150 530,120 512,84" style={{fill: "rgba(var(--acc-rgb), 0.09)"}} />
                                  <polyline points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 512,84 530,120 548,150 560,165 590,210 600,250 628,300 650,360 672,390 690,430 700,470 722,505 740,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 515,140 508,200 530,280 522,350 548,430 570,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.35)"}} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                </g>
                                <line x1="200" x2="800" y1="300" y2="300" style={{stroke: "rgba(var(--acc-rgb), 0.28)", strokeDasharray: "4 6"}} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                              </g>
                              <g data-py-level="2" style={{transition: "opacity .5s ease, transform .6s cubic-bezier(.2,.7,.2,1)"}}>
                                <g clipPath="url(#mtBand2)">
                                  <polygon points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60 515,140 508,200 530,280 522,350 548,430 570,540" style={{fill: "rgba(var(--acc-rgb), 0.28)"}} />
                                  <polygon points="500,60 515,140 508,200 530,280 522,350 548,430 570,540 740,540 722,505 700,470 690,430 672,390 650,360 628,300 600,250 590,210 560,165 548,150 530,120 512,84" style={{fill: "rgba(var(--acc-rgb), 0.12)"}} />
                                  <polyline points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 512,84 530,120 548,150 560,165 590,210 600,250 628,300 650,360 672,390 690,430 700,470 722,505 740,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 515,140 508,200 530,280 522,350 548,430 570,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.35)"}} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                </g>
                                <line x1="200" x2="800" y1="180" y2="180" style={{stroke: "rgba(var(--acc-rgb), 0.28)", strokeDasharray: "4 6"}} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                              </g>
                              <g data-py-level="3" style={{transition: "opacity .5s ease, transform .6s cubic-bezier(.2,.7,.2,1)"}}>
                                <g clipPath="url(#mtBand3)">
                                  <polygon points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60 515,140 508,200 530,280 522,350 548,430 570,540" style={{fill: "rgba(var(--acc-rgb), 0.34)"}} />
                                  <polygon points="500,60 515,140 508,200 530,280 522,350 548,430 570,540 740,540 722,505 700,470 690,430 672,390 650,360 628,300 600,250 590,210 560,165 548,150 530,120 512,84" style={{fill: "rgba(var(--acc-rgb), 0.15)"}} />
                                  <polygon points="500,60 475,110 462,128 478,122 490,140 504,126 520,142 530,120 512,84" style={{fill: "var(--text-strong)", fillOpacity: "0.9"}} />
                                  <polyline points="260,540 285,505 290,480 322,440 318,420 350,380 372,340 368,320 395,280 410,240 432,210 452,170 448,150 475,110 500,60" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 512,84 530,120 548,150 560,165 590,210 600,250 628,300 650,360 672,390 690,430 700,470 722,505 740,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.75)"}} strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                  <polyline points="500,60 515,140 508,200 530,280 522,350 548,430 570,540" fill="none" style={{stroke: "rgba(var(--acc-rgb), 0.35)"}} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                                </g>
                              </g>
                              <line x1="120" x2="880" y1="540" y2="540" style={{stroke: "var(--border-strong)"}} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                            </svg>
                          </>) : null}
                          <span data-mt-line="0" aria-hidden="true" style={v.mt0.line} />
                          <span data-mt-line="1" aria-hidden="true" style={v.mt1.line} />
                          <span data-mt-line="2" aria-hidden="true" style={v.mt2.line} />
                          <span data-mt-line="3" aria-hidden="true" style={v.mt3.line} />
                          <button type="button" data-camp="0" onClick={v.mt0.select} aria-label="Show this role" style={v.mt0.dot} />
                          <button type="button" data-camp="1" onClick={v.mt1.select} aria-label="Show this role" style={v.mt1.dot} />
                          <button type="button" data-camp="2" onClick={v.mt2.select} aria-label="Show this role" style={v.mt2.dot} />
                          <button type="button" data-camp="3" onClick={v.mt3.select} aria-label="Show this role" style={v.mt3.dot}>
                            {v.pulseDot}
                          </button>
                          <button type="button" data-mt-card="0" onClick={v.mt0.select} aria-pressed={v.mt0.on} data-wire-card="1" style={v.mt0.card}>
                            {(v.isGridCard) ? (<>
                              <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                            </>) : null}
                            {(v.isCornerCard) ? (<>
                              <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                                <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              </span>
                            </>) : null}
                            <span style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                              <span>
                                {"VOLUNTEER"}
                              </span>
                              <span style={{whiteSpace: "nowrap", letterSpacing: "0", textTransform: "none", fontVariantNumeric: "tabular-nums"}}>
                                {"2024–2024"}
                              </span>
                            </span>
                            <span style={{display: "flex", alignItems: "center", gap: "10px", minWidth: "0"}}>
                              <img src="/assets/b85b6fcf-a60f-4e05-9d05-9eafad73470c.jpg" alt="" style={{width: "28px", height: "28px", borderRadius: "8px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                              <span style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
                                <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "15.5px", lineHeight: "1.2", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                                  {"Web Developer"}
                                </span>
                                <span style={{fontSize: "13px", color: "var(--text-muted)"}}>
                                  {"Sai Dham Food Bank"}
                                </span>
                              </span>
                            </span>
                          </button>
                          <button type="button" data-mt-card="1" onClick={v.mt1.select} aria-pressed={v.mt1.on} data-wire-card="1" style={v.mt1.card}>
                            {(v.isGridCard) ? (<>
                              <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                            </>) : null}
                            {(v.isCornerCard) ? (<>
                              <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                                <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              </span>
                            </>) : null}
                            <span style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                              <span>
                                {"INTERNSHIP"}
                              </span>
                              <span style={{whiteSpace: "nowrap", letterSpacing: "0", textTransform: "none", fontVariantNumeric: "tabular-nums"}}>
                                {"2025–2026"}
                              </span>
                            </span>
                            <span style={{display: "flex", alignItems: "center", gap: "10px", minWidth: "0"}}>
                              <img src="/assets/19ae36cc-e079-40d7-8f4e-d4014d5df143.jpg" alt="" style={{width: "28px", height: "28px", borderRadius: "8px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                              <span style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
                                <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "15.5px", lineHeight: "1.2", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                                  {"Frontend Developer"}
                                </span>
                                <span style={{fontSize: "13px", color: "var(--text-muted)"}}>
                                  {"Tech Forge Canadian Consulting Inc."}
                                </span>
                              </span>
                            </span>
                          </button>
                          <button type="button" data-mt-card="2" onClick={v.mt2.select} aria-pressed={v.mt2.on} data-wire-card="1" style={v.mt2.card}>
                            {(v.isGridCard) ? (<>
                              <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                            </>) : null}
                            {(v.isCornerCard) ? (<>
                              <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                                <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              </span>
                            </>) : null}
                            <span style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                              <span>
                                {"CONTRACT"}
                              </span>
                              <span style={{whiteSpace: "nowrap", letterSpacing: "0", textTransform: "none", fontVariantNumeric: "tabular-nums"}}>
                                {"2026–2026"}
                              </span>
                            </span>
                            <span style={{display: "flex", alignItems: "center", gap: "10px", minWidth: "0"}}>
                              <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "28px", height: "28px", borderRadius: "8px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                              <span style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
                                <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "15.5px", lineHeight: "1.2", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                                  {"Junior AI Frontend Engineer"}
                                </span>
                                <span style={{fontSize: "13px", color: "var(--text-muted)"}}>
                                  {"DevAccelerator"}
                                </span>
                              </span>
                            </span>
                          </button>
                          <button type="button" data-mt-card="3" onClick={v.mt3.select} aria-pressed={v.mt3.on} data-wire-card="1" style={v.mt3.card}>
                            {(v.isGridCard) ? (<>
                              <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                            </>) : null}
                            {(v.isCornerCard) ? (<>
                              <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                                <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                                <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              </span>
                            </>) : null}
                            <span style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--primary-light)"}}>
                              <Tag variant="accent" style={{fontSize: "13.5px", fontFamily: "Poppins, system-ui, -apple-system, sans-serif"}}>
                                {"Promoted"}
                              </Tag>
                              <span style={{whiteSpace: "nowrap", letterSpacing: "0", textTransform: "none", fontVariantNumeric: "tabular-nums"}}>
                                {"2026–Present"}
                              </span>
                            </span>
                            <span style={{display: "flex", alignItems: "center", gap: "10px", minWidth: "0"}}>
                              <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "28px", height: "28px", borderRadius: "8px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                              <span style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
                                <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "15.5px", lineHeight: "1.2", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                                  {"Junior AI Product Engineer"}
                                </span>
                                <span style={{fontSize: "13px", color: "var(--text-muted)"}}>
                                  {"DevAccelerator"}
                                </span>
                              </span>
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>) : null}
                  {(v.mtNarrow) ? (<>
                    {(v.isWireArt) ? (<>
                      <div data-mt-mbox="1" style={{position: "relative", width: "100%", height: "clamp(320px, 90vw, 440px)", marginBottom: "8px"}}>
                        <canvas data-wire="1" aria-hidden="true" style={{position: "absolute", inset: "0", width: "100%", height: "100%", display: "block"}} />
                      </div>
                    </>) : null}
                    <div data-mt-trail="1" style={{position: "relative", display: "flex", flexDirection: "column", gap: "10px", paddingLeft: "4px"}}>
                      <span aria-hidden="true" style={{position: "absolute", left: "13px", top: "18px", bottom: "18px", width: "2px", background: "linear-gradient(to bottom, var(--primary-light), rgba(var(--acc-rgb), 0.15))"}} />
                      <button type="button" onClick={v.mt3.select} aria-pressed={v.mt3.on} style={v.mt3.row}>
                        <span aria-hidden="true" style={v.mt3.dotN} />
                        <span style={v.mt3.inner}>
                          {(v.isGridCard) ? (<>
                            <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                          </>) : null}
                          {(v.isCornerCard) ? (<>
                            <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                              <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                            </span>
                          </>) : null}
                          <span style={{fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--primary-light)"}}>
                            {"Summit · Sep 2026 - Present"}
                          </span>
                          <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "16.5px", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                            {"Junior AI Product Engineer"}
                          </span>
                          <span style={{fontSize: "13.5px", color: "var(--text-muted)"}}>
                            {"DevAccelerator"}
                          </span>
                        </span>
                      </button>
                      <button type="button" onClick={v.mt2.select} aria-pressed={v.mt2.on} style={v.mt2.row}>
                        <span aria-hidden="true" style={v.mt2.dotN} />
                        <span style={v.mt2.inner}>
                          {(v.isGridCard) ? (<>
                            <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                          </>) : null}
                          {(v.isCornerCard) ? (<>
                            <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                              <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                            </span>
                          </>) : null}
                          <span style={{fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                            {"Camp II · May 2026 - Sep 2026"}
                          </span>
                          <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "16.5px", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                            {"Junior AI Frontend Engineer"}
                          </span>
                          <span style={{fontSize: "13.5px", color: "var(--text-muted)"}}>
                            {"DevAccelerator"}
                          </span>
                        </span>
                      </button>
                      <button type="button" onClick={v.mt1.select} aria-pressed={v.mt1.on} style={v.mt1.row}>
                        <span aria-hidden="true" style={v.mt1.dotN} />
                        <span style={v.mt1.inner}>
                          {(v.isGridCard) ? (<>
                            <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                          </>) : null}
                          {(v.isCornerCard) ? (<>
                            <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                              <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                            </span>
                          </>) : null}
                          <span style={{fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                            {"Camp I · May 2025 - May 2026"}
                          </span>
                          <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "16.5px", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                            {"Frontend Developer"}
                          </span>
                          <span style={{fontSize: "13.5px", color: "var(--text-muted)"}}>
                            {"Tech Forge Canadian Consulting Inc."}
                          </span>
                        </span>
                      </button>
                      <button type="button" onClick={v.mt0.select} aria-pressed={v.mt0.on} style={v.mt0.row}>
                        <span aria-hidden="true" style={v.mt0.dotN} />
                        <span style={v.mt0.inner}>
                          {(v.isGridCard) ? (<>
                            <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                          </>) : null}
                          {(v.isCornerCard) ? (<>
                            <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                              <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                              <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                            </span>
                          </>) : null}
                          <span style={{fontFamily: "var(--font-mono)", fontSize: "11.5px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                            {"Base camp · Jan 2024 - Oct 2024"}
                          </span>
                          <span style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "16.5px", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                            {"Web Developer"}
                          </span>
                          <span style={{fontSize: "13.5px", color: "var(--text-muted)"}}>
                            {"Sai Dham Food Bank"}
                          </span>
                        </span>
                      </button>
                    </div>
                  </>) : null}
                  <div style={{position: "relative", isolation: "isolate", overflow: "hidden", border: "0", borderRadius: "6px", boxShadow: "inset 0 0 0 1px rgba(var(--acc-rgb), 0.35)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", padding: "clamp(20px, 3vw, 26px) clamp(18px, 3vw, 28px)"}} data-wire-card="1">
                    {(v.isGridCard) ? (<>
                      <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                    </>) : null}
                    {(v.isCornerCard) ? (<>
                      <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                        <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                        <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                        <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                        <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      </span>
                    </>) : null}
                    {(v.mt0.on) ? (<>
                      <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px 24px", flexWrap: "wrap"}}>
                          <div style={{display: "flex", alignItems: "flex-start", gap: "14px", minWidth: "0", flex: "1 1 320px"}}>
                            <img src="/assets/b85b6fcf-a60f-4e05-9d05-9eafad73470c.jpg" alt="" style={{width: "40px", height: "40px", borderRadius: "10px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                            <div style={{display: "flex", flexDirection: "column", gap: "4px", minWidth: "0", flex: "1 1 220px"}}>
                              <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "21px", lineHeight: "1.25", letterSpacing: "-0.02em", color: "var(--text-strong)", margin: "0"}}>
                                {"Web Developer"}
                              </h3>
                              <span style={{fontSize: "15px", color: "var(--label)"}}>
                                {"Sai Dham Food Bank"}
                              </span>
                            </div>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px 12px", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                            <span style={{whiteSpace: "nowrap"}}>
                              {"Jan 2024 - Oct 2024"}
                            </span>
                            <span style={{color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                              {"· Toronto, ON"}
                            </span>
                            <Tag variant="quiet">
                              {"Volunteer"}
                            </Tag>
                          </div>
                        </div>
                        <ul style={{margin: "0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px", lineHeight: "1.65", color: "var(--text-muted)", maxWidth: "760px"}}>
                          <li>
                            {"Built and optimized responsive pages with React, JavaScript, CSS and WordPress to support the food bank's digital initiatives."}
                          </li>
                        </ul>
                      </div>
                    </>) : null}
                    {(v.mt1.on) ? (<>
                      <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px 24px", flexWrap: "wrap"}}>
                          <div style={{display: "flex", alignItems: "flex-start", gap: "14px", minWidth: "0", flex: "1 1 320px"}}>
                            <img src="/assets/19ae36cc-e079-40d7-8f4e-d4014d5df143.jpg" alt="" style={{width: "40px", height: "40px", borderRadius: "10px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                            <div style={{display: "flex", flexDirection: "column", gap: "4px", minWidth: "0", flex: "1 1 220px"}}>
                              <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "21px", lineHeight: "1.25", letterSpacing: "-0.02em", color: "var(--text-strong)", margin: "0"}}>
                                {"Frontend Developer"}
                              </h3>
                              <span style={{fontSize: "15px", color: "var(--label)"}}>
                                {"Tech Forge Canadian Consulting Inc."}
                              </span>
                            </div>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px 12px", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                            <span style={{whiteSpace: "nowrap"}}>
                              {"May 2025 - May 2026"}
                            </span>
                            <span style={{color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                              {"· Toronto, ON"}
                            </span>
                            <Tag variant="quiet">
                              {"Internship"}
                            </Tag>
                          </div>
                        </div>
                        <ul style={{margin: "0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px", lineHeight: "1.65", color: "var(--text-muted)", maxWidth: "760px"}}>
                          <li>
                            {"Developed responsive React interfaces and reusable components with Tailwind CSS and Material UI."}
                          </li>
                          <li>
                            {"Refactored legacy frontend code, cutting component size and complexity by up to 73%."}
                          </li>
                        </ul>
                      </div>
                    </>) : null}
                    {(v.mt2.on) ? (<>
                      <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px 24px", flexWrap: "wrap"}}>
                          <div style={{display: "flex", alignItems: "flex-start", gap: "14px", minWidth: "0", flex: "1 1 320px"}}>
                            <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "40px", height: "40px", borderRadius: "10px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                            <div style={{display: "flex", flexDirection: "column", gap: "4px", minWidth: "0", flex: "1 1 220px"}}>
                              <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "21px", lineHeight: "1.25", letterSpacing: "-0.02em", color: "var(--text-strong)", margin: "0"}}>
                                {"Junior AI Frontend Engineer"}
                              </h3>
                              <span style={{fontSize: "15px", color: "var(--label)"}}>
                                {"DevAccelerator"}
                              </span>
                            </div>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px 12px", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                            <span style={{whiteSpace: "nowrap"}}>
                              {"May 2026 - Sep 2026"}
                            </span>
                            <span style={{color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                              {"· Remote"}
                            </span>
                          </div>
                        </div>
                        <ul style={{margin: "0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px", lineHeight: "1.65", color: "var(--text-muted)", maxWidth: "760px"}}>
                          <li>
                            {"Built the Client Portal from an empty repo to production: dashboards, job tracker, implementation checklists, progress tracking and AI features."}
                          </li>
                          <li>
                            {"Owned 100% of the portal's UI/UX, validating every flow with teammates and the founder before implementation."}
                          </li>
                          <li>
                            {"Automated internal processes with n8n and Claude Code across Airtable, Slack and HubSpot; used Git worktrees for parallel agentic development."}
                          </li>
                        </ul>
                      </div>
                    </>) : null}
                    {(v.mt3.on) ? (<>
                      <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px 24px", flexWrap: "wrap"}}>
                          <div style={{display: "flex", alignItems: "flex-start", gap: "14px", minWidth: "0", flex: "1 1 320px"}}>
                            <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "40px", height: "40px", borderRadius: "10px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                            <div style={{display: "flex", flexDirection: "column", gap: "4px", minWidth: "0", flex: "1 1 220px"}}>
                              <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "21px", lineHeight: "1.25", letterSpacing: "-0.02em", color: "var(--text-strong)", margin: "0"}}>
                                {"Junior AI Product Engineer"}
                              </h3>
                              <span style={{fontSize: "15px", color: "var(--label)"}}>
                                {"DevAccelerator"}
                              </span>
                            </div>
                          </div>
                          <div style={{display: "flex", alignItems: "center", gap: "8px 12px", flexWrap: "wrap", fontSize: "13.5px", color: "var(--primary-light)", fontVariantNumeric: "tabular-nums"}}>
                            {v.pulseDot}
                            <span style={{whiteSpace: "nowrap"}}>
                              {"Sep 2026 - Present"}
                            </span>
                            <span style={{color: "var(--text-dim)", whiteSpace: "nowrap"}}>
                              {"· Remote"}
                            </span>
                            <Tag variant="accent">
                              {"Promoted"}
                            </Tag>
                          </div>
                        </div>
                        <ul style={{margin: "0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px", lineHeight: "1.65", color: "var(--text-muted)", maxWidth: "760px"}}>
                          <li>
                            {"Lead end-to-end product design and AI-assisted development, turning requirements into user flows, polished interfaces and production-ready components."}
                          </li>
                          <li>
                            {"Integrate AI across spec, design, build, review and testing with Claude Code and Claude Design."}
                          </li>
                        </ul>
                      </div>
                    </>) : null}
                  </div>
                </div>
              </>) : null}
              {(v.isLineTimeline) ? (<>
                <ol style={{flex: "1 1 480px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", position: "relative"}}>
                  <span data-line="1" style={{position: "absolute", left: "9px", top: "12px", bottom: "8px", width: "2px", borderRadius: "2px", background: "linear-gradient(to bottom, var(--primary-light), rgba(var(--acc-rgb), 0.55) 45%, rgba(var(--acc-rgb), 0))"}} />
                  <li style={{display: "grid", gridTemplateColumns: "20px minmax(0, 1fr)", gap: "24px"}}>
                    <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                      {" "}
                      {v.pulseDot}
                      {" "}
                    </div>
                    <div style={{paddingBottom: "56px"}}>
                      <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                        <span>
                          {"Sep 2026 - Present · Remote"}
                        </span>
                        <Tag variant="accent">
                          {"Promoted"}
                        </Tag>
                      </div>
                      <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                        {"Junior AI Product Engineer"}
                      </h3>
                      <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                        <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block"}} />
                        <span>
                          {"DevAccelerator"}
                        </span>
                      </div>
                      <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                        <li>
                          {"Lead end-to-end product design and AI-assisted development, turning requirements into user flows, polished interfaces and production-ready components."}
                        </li>
                        <li>
                          {"Integrate AI across spec, design, build, review and testing with Claude Code and Claude Design."}
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li style={{display: "grid", gridTemplateColumns: "20px minmax(0, 1fr)", gap: "24px"}}>
                    <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                      <span style={{width: "12px", height: "12px", borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--page-bg)", marginTop: "6px", flex: "none", boxSizing: "border-box", position: "relative"}} />
                    </div>
                    <div style={{paddingBottom: "56px"}}>
                      <div style={{fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                        {"May 2026 - Sep 2026 · Remote"}
                      </div>
                      <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                        {"Junior AI Frontend Engineer"}
                      </h3>
                      <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                        <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block"}} />
                        <span>
                          {"DevAccelerator"}
                        </span>
                      </div>
                      <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                        <li>
                          {"Built the Client Portal from an empty repo to production: dashboards, job tracker, implementation checklists, progress tracking and AI features."}
                        </li>
                        <li>
                          {"Owned 100% of the portal's UI/UX, validating every flow with teammates and the founder before implementation."}
                        </li>
                        <li>
                          {"Automated internal processes with n8n and Claude Code across Airtable, Slack and HubSpot; used Git worktrees for parallel agentic development."}
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li style={{display: "grid", gridTemplateColumns: "20px minmax(0, 1fr)", gap: "24px"}}>
                    <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                      <span style={{width: "12px", height: "12px", borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--page-bg)", marginTop: "6px", flex: "none", boxSizing: "border-box", position: "relative"}} />
                    </div>
                    <div style={{paddingBottom: "56px"}}>
                      <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                        <span>
                          {"May 2025 - May 2026 · Toronto, ON"}
                        </span>
                        <Tag variant="quiet">
                          {"Internship"}
                        </Tag>
                      </div>
                      <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                        {"Frontend Developer"}
                      </h3>
                      <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                        <img src="/assets/19ae36cc-e079-40d7-8f4e-d4014d5df143.jpg" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                        <span>
                          {"Tech Forge Canadian Consulting Inc."}
                        </span>
                      </div>
                      <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                        <li>
                          {"Developed responsive React interfaces and reusable components with Tailwind CSS and Material UI."}
                        </li>
                        <li>
                          {"Refactored legacy frontend code, cutting component size and complexity by up to 73%."}
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li style={{display: "grid", gridTemplateColumns: "20px minmax(0, 1fr)", gap: "24px"}}>
                    <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                      <span style={{width: "12px", height: "12px", borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--page-bg)", marginTop: "6px", flex: "none", boxSizing: "border-box", position: "relative"}} />
                    </div>
                    <div>
                      <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                        <span>
                          {"Jan 2024 - Oct 2024 · Toronto, ON"}
                        </span>
                        <Tag variant="quiet">
                          {"Volunteer"}
                        </Tag>
                      </div>
                      <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                        {"Web Developer"}
                      </h3>
                      <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                        <img src="/assets/b85b6fcf-a60f-4e05-9d05-9eafad73470c.jpg" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                        <span>
                          {"Sai Dham Food Bank"}
                        </span>
                      </div>
                      <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                        <li>
                          {"Built and optimized responsive pages with React, JavaScript, CSS and WordPress to support the food bank's digital initiatives."}
                        </li>
                      </ul>
                    </div>
                  </li>
                </ol>
              </>) : null}
              {(v.isSerpentine) ? (<>
                <div ref={v.serpRef} style={{flex: "1 1 100%", minWidth: "0", position: "relative", padding: "0 28px"}}>
                  <svg width="100%" height="100%" style={{position: "absolute", inset: "0", overflow: "visible", pointerEvents: "none"}}>
                    <defs>
                      <lineargradient id="serpGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" style={{stopColor: "var(--primary-light)"}} />
                        <stop offset="0.5" style={{stopColor: "var(--primary)", stopOpacity: "0.6"}} />
                        <stop offset="1" style={{stopColor: "var(--primary)", stopOpacity: "0"}} />
                      </lineargradient>
                    </defs>
                    <path data-serp-path="1" d={v.serpD} pathLength="1" fill="none" stroke="url(#serpGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div style={{display: "flex", flexDirection: "column", gap: "36px"}}>
                    <div data-serp-item="1" style={{position: "relative", width: "calc(50% - 36px)", minWidth: "min(100%, 300px)", boxSizing: "border-box", paddingTop: "44px", marginLeft: "0"}}>
                      <div data-serp-dot="1" style={{position: "absolute", top: "0", left: "50%", width: "12px", height: "12px", margin: "-6px 0 0 -6px", display: "flex"}}>
                        {v.pulseDot}
                      </div>
                      <div style={{background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", boxShadow: "var(--shadow)", padding: "24px 26px", transition: "transform .18s ease, border-color .18s ease"}} className="h12">
                        <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                          <span>
                            {"Sep 2026 - Present · Remote"}
                          </span>
                          <Tag variant="accent">
                            {"Promoted"}
                          </Tag>
                        </div>
                        <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                          {"Junior AI Product Engineer"}
                        </h3>
                        <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                          <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block"}} />
                          <span>
                            {"DevAccelerator"}
                          </span>
                        </div>
                        <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                          <li>
                            {"Lead end-to-end product design and AI-assisted development, turning requirements into user flows, polished interfaces and production-ready components."}
                          </li>
                          <li>
                            {"Integrate AI across spec, design, build, review and testing with Claude Code and Claude Design."}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div data-serp-item="1" style={{position: "relative", width: "calc(50% - 36px)", minWidth: "min(100%, 300px)", boxSizing: "border-box", paddingTop: "44px", marginLeft: "auto"}}>
                      <div data-serp-dot="1" style={{position: "absolute", top: "0", left: "50%", width: "12px", height: "12px", margin: "-6px 0 0 -6px", display: "flex"}}>
                        <span style={{width: "12px", height: "12px", borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--page-bg)", boxSizing: "border-box", position: "relative", zIndex: "1"}} />
                      </div>
                      <div style={{background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", boxShadow: "var(--shadow)", padding: "24px 26px", transition: "transform .18s ease, border-color .18s ease"}} className="h13">
                        <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                          <span>
                            {"May 2026 - Sep 2026 · Remote"}
                          </span>
                        </div>
                        <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                          {"Junior AI Frontend Engineer"}
                        </h3>
                        <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                          <img src="/assets/ae602e8f-e7f2-4623-b0da-d62fad0350aa.png" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block"}} />
                          <span>
                            {"DevAccelerator"}
                          </span>
                        </div>
                        <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                          <li>
                            {"Built the Client Portal from an empty repo to production: dashboards, job tracker, implementation checklists, progress tracking and AI features."}
                          </li>
                          <li>
                            {"Owned 100% of the portal's UI/UX, validating every flow with teammates and the founder."}
                          </li>
                          <li>
                            {"Automated internal processes with n8n and Claude Code across Airtable, Slack and HubSpot."}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div data-serp-item="1" style={{position: "relative", width: "calc(50% - 36px)", minWidth: "min(100%, 300px)", boxSizing: "border-box", paddingTop: "44px", marginLeft: "0"}}>
                      <div data-serp-dot="1" style={{position: "absolute", top: "0", left: "50%", width: "12px", height: "12px", margin: "-6px 0 0 -6px", display: "flex"}}>
                        <span style={{width: "12px", height: "12px", borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--page-bg)", boxSizing: "border-box", position: "relative", zIndex: "1"}} />
                      </div>
                      <div style={{background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", boxShadow: "var(--shadow)", padding: "24px 26px", transition: "transform .18s ease, border-color .18s ease"}} className="h14">
                        <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                          <span>
                            {"May 2025 - May 2026 · Toronto, ON"}
                          </span>
                          <Tag variant="quiet">
                            {"Internship"}
                          </Tag>
                        </div>
                        <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                          {"Frontend Developer"}
                        </h3>
                        <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                          <img src="/assets/19ae36cc-e079-40d7-8f4e-d4014d5df143.jpg" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                          <span>
                            {"Tech Forge Canadian Consulting Inc."}
                          </span>
                        </div>
                        <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                          <li>
                            {"Developed responsive React interfaces and reusable components with Tailwind CSS and Material UI."}
                          </li>
                          <li>
                            {"Refactored legacy frontend code, cutting component size and complexity by up to 73%."}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div data-serp-item="1" style={{position: "relative", width: "calc(50% - 36px)", minWidth: "min(100%, 300px)", boxSizing: "border-box", paddingTop: "44px", marginLeft: "auto"}}>
                      <div data-serp-dot="1" style={{position: "absolute", top: "0", left: "50%", width: "12px", height: "12px", margin: "-6px 0 0 -6px", display: "flex"}}>
                        <span style={{width: "12px", height: "12px", borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--page-bg)", boxSizing: "border-box", position: "relative", zIndex: "1"}} />
                      </div>
                      <div style={{background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", boxShadow: "var(--shadow)", padding: "24px 26px", transition: "transform .18s ease, border-color .18s ease"}} className="h15">
                        <div style={{display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                          <span>
                            {"Jan 2024 - Oct 2024 · Toronto, ON"}
                          </span>
                          <Tag variant="quiet">
                            {"Volunteer"}
                          </Tag>
                        </div>
                        <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "10px 0 8px"}}>
                          {"Web Developer"}
                        </h3>
                        <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "15.5px", color: "var(--label)"}}>
                          <img src="/assets/b85b6fcf-a60f-4e05-9d05-9eafad73470c.jpg" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                          <span>
                            {"Sai Dham Food Bank"}
                          </span>
                        </div>
                        <ul style={{margin: "16px 0 0", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", lineHeight: "1.65", color: "var(--text-muted)"}}>
                          <li>
                            {"Built and optimized responsive pages with React, JavaScript, CSS and WordPress to support the food bank's digital initiatives."}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </>) : null}
            </div>
          </section>
          <section id="projects" data-screen-label="Projects" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(72px, 11vw, 120px) clamp(20px, 4vw, 24px)", borderTop: "1px solid var(--border)"}}>
            <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "16px"}}>
              {"Selected projects"}
            </div>
            <h2 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: "1.08", letterSpacing: "-0.03em", color: "var(--text-strong)", margin: "0 0 56px", maxWidth: "640px"}}>
              {"Two products, designed and built end to end."}
            </h2>
            <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "32px"}}>
              <article style={{display: "flex", flexDirection: "column", gap: "20px"}}>
                <div style={{aspectRatio: "4 / 3", position: "relative", isolation: "isolate", borderRadius: "6px", overflow: "hidden", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, radial-gradient(70% 70% at 50% 40%, rgba(var(--acc-rgb), 0.18), transparent 70%)", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingTop: "32px", boxSizing: "border-box"}} data-wire-card="1">
                  {(v.isGridCard) ? (<>
                    <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                  </>) : null}
                  {(v.isCornerCard) ? (<>
                    <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                      <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    </span>
                  </>) : null}
                  <img src="/assets/32463c87-c288-44bd-ba52-49d93a058854.png" alt="MOTUS tracking body landmarks during a seated hamstring stretch" style={{height: "100%", width: "auto", borderRadius: "18px 18px 0 0", boxShadow: "var(--shadow)", display: "block"}} />
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "10px", padding: "0 4px"}}>
                  <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap"}}>
                    <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "0"}}>
                      {"MOTUS: AI movement coach"}
                    </h3>
                  </div>
                  <p style={{fontSize: "16px", lineHeight: "1.6", color: "var(--text-muted)", margin: "0", textWrap: "pretty"}}>
                    {"Tracks body landmarks through the phone camera, computes joint angles in real time and coaches you live."}
                  </p>
                  <div style={{fontSize: "13.5px", color: "var(--text-dim)"}}>
                    {"React Native CLI · TypeScript · MediaPipe · AI"}
                  </div>
                  <div style={{marginTop: "6px"}}>
                    <Button variant="ghost" iconRight={v.motusIcon} onClick={v.toggleMotus}>
                      <span style={{whiteSpace: "nowrap"}}>
                        {v.motusLabel}
                      </span>
                    </Button>
                  </div>
                </div>
              </article>
              <article style={{display: "flex", flexDirection: "column", gap: "20px"}}>
                <div style={{aspectRatio: "4 / 3", position: "relative", isolation: "isolate", borderRadius: "6px", overflow: "hidden", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, radial-gradient(70% 70% at 50% 40%, rgba(var(--acc-rgb), 0.18), transparent 70%)", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: "40px 0 0 40px", boxSizing: "border-box"}} data-wire-card="1">
                  {(v.isGridCard) ? (<>
                    <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                  </>) : null}
                  {(v.isCornerCard) ? (<>
                    <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                      <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    </span>
                  </>) : null}
                  <img src="/assets/93efeeab-1304-4f95-882b-f4256871d95b.png" alt="DevAccelerator Client Portal: Cover Letter Improver, step 1 of 3" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", borderRadius: "14px 0 0 0", border: "1px solid var(--border-strong)", borderRight: "0", borderBottom: "0", display: "block"}} />
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "10px", padding: "0 4px"}}>
                  <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap"}}>
                    <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "20px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "0"}}>
                      {"DevAccelerator Client Portal"}
                    </h3>
                    <Tag variant="quiet">
                      {"In production"}
                    </Tag>
                  </div>
                  <p style={{fontSize: "16px", lineHeight: "1.6", color: "var(--text-muted)", margin: "0", textWrap: "pretty"}}>
                    {"An AI career platform: CV customisation, LinkedIn optimisation, job tracking and programme progress in one place."}
                  </p>
                  <div style={{fontSize: "13.5px", color: "var(--text-dim)"}}>
                    {"React · TypeScript · Tailwind CSS · Claude Code"}
                  </div>
                  <div style={{marginTop: "6px", display: "flex", gap: "6px 18px", flexWrap: "wrap", alignItems: "center"}}>
                    <Button variant="ghost" iconRight={v.portalIcon} onClick={v.togglePortal}>
                      <span style={{whiteSpace: "nowrap"}}>
                        {v.portalLabel}
                      </span>
                    </Button>
                    <a className="dos-btn dos-btn--ghost dos-btn--out" href="https://web.devaccelerator.app/" target="_blank" rel="noopener" style={{whiteSpace: "nowrap", textDecoration: "none"}}>
                      {"Visit live site "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            {(v.motusOpen) ? (<>
              <div data-screen-label="Case study: MOTUS" style={{marginTop: "48px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "24px", boxShadow: "var(--shadow)", padding: "clamp(28px, 4vw, 48px)"}}>
                <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "12px"}}>
                  {"Case study"}
                </div>
                <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(22px, 2.4vw, 27px)", letterSpacing: "-0.02em", color: "var(--text-strong)", margin: "0 0 36px"}}>
                  {"MOTUS: coaching form in real time"}
                </h3>
                <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "36px 56px", maxWidth: "880px"}}>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Problem"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"People exercising alone, especially beginners and older adults, get no feedback on their form, so routines feel risky and are easy to abandon."}
                    </p>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Role"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"Co-builder in a 3-person team across 3 countries, working across the mobile app, the pose-tracking pipeline and the interface."}
                    </p>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Process"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"MediaPipe landmarks feed live joint-angle calculations that trigger coaching cues. AI personalises each routine to the user's mobility profile, behind an accessibility-first UI."}
                    </p>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Result"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"A working on-device coach that counts reps, tracks sets and corrects form as you move."}
                    </p>
                  </div>
                </div>
              </div>
            </>) : null}
            {(v.portalOpen) ? (<>
              <div data-screen-label="Case study: Client Portal" style={{marginTop: "48px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "24px", boxShadow: "var(--shadow)", padding: "clamp(28px, 4vw, 48px)"}}>
                <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "12px"}}>
                  {"Case study"}
                </div>
                <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(22px, 2.4vw, 27px)", letterSpacing: "-0.02em", color: "var(--text-strong)", margin: "0 0 36px"}}>
                  {"DevAccelerator Client Portal: empty repo to production"}
                </h3>
                <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "36px 56px", maxWidth: "880px"}}>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Problem"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"Developers in the programme juggled CVs, LinkedIn, applications and checklists across scattered tools, with no single view of their progress."}
                    </p>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Role"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"Owned 100% of the UI/UX and built the frontend from an empty repo, with the same person defining the flow, designing the screen and shipping the component."}
                    </p>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Process"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"Validated every flow with the founder before building. Claude Design for the design pipeline, Claude Code for implementation, n8n automations into Airtable, Slack and HubSpot."}
                    </p>
                  </div>
                  <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                      {"Result"}
                    </div>
                    <p style={{fontSize: "15.5px", lineHeight: "1.7", color: "var(--text-muted)", margin: "0"}}>
                      {"Live in production: CV and cover-letter tools, LinkedIn optimisation, a job tracker, implementation checklists and progress tracking."}
                    </p>
                  </div>
                </div>
              </div>
            </>) : null}
          </section>
          <section id="skills" data-screen-label="Skills" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(72px, 11vw, 120px) clamp(20px, 4vw, 24px)", borderTop: "1px solid var(--border)"}}>
            <div style={{display: "flex", flexWrap: "wrap", gap: "48px 80px"}}>
              <div style={{flex: "0 1 260px", display: "flex", flexDirection: "column", gap: "16px"}}>
                <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)"}}>
                  {"Skills"}
                </div>
                <h2 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: "1.08", letterSpacing: "-0.03em", color: "var(--text-strong)", margin: "0"}}>
                  {"The toolkit."}
                </h2>
                <p style={{fontSize: "15px", lineHeight: "1.65", color: "var(--text-muted)", margin: "0", maxWidth: "260px", textWrap: "pretty"}}>
                  {"Every tool links to the projects where I used it. Pick one or more to see the work."}
                </p>
              </div>
              <dl style={{flex: "1 1 480px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", padding: "6px 22px", position: "relative", isolation: "isolate", overflow: "hidden", border: "0", borderRadius: "6px", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent"}} data-wire-card="1">
                {(v.isGridCard) ? (<>
                  <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), rgba(0,0,0,0.55))", maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), rgba(0,0,0,0.55))"}} />
                </>) : null}
                {(v.isCornerCard) ? (<>
                  <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                    <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                  </span>
                </>) : null}
                <div style={{display: "flex", gap: "12px 32px", padding: "14px 0 12px", borderBottom: "1px solid var(--border-strong)", fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", fontSize: "11.5px", color: "var(--text-dim)"}}>
                  <span style={{flex: "0 0 180px"}}>
                    {"## / Category"}
                  </span>
                  <span style={{flex: "1 1 auto"}}>
                    {"Tools: click to filter"}
                  </span>
                  <span>
                    {"Qty"}
                  </span>
                </div>
                {(v.skillGroups || []).map((g, __i_g) => (<React.Fragment key={__i_g}>
                  <div style={{display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "18px 0", borderBottom: "1px dashed var(--border-strong)"}}>
                    <dt style={{flex: "0 0 180px", display: "flex", alignItems: "baseline", gap: "10px", fontSize: "15.5px", fontWeight: "500", color: "var(--label)", paddingTop: "7px"}}>
                      <span style={{fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--primary-light)"}}>
                        {g.idx}
                      </span>
                      <span>
                        {g.title}
                      </span>
                    </dt>
                    <dd style={{flex: "1 1 280px", margin: "0", display: "flex", flexWrap: "wrap", gap: "8px"}}>
                      {(g.items || []).map((s, __i_s) => (<React.Fragment key={__i_s}>
                        <button type="button" onClick={s.onClick} disabled={s.disabled} aria-pressed={s.on} title={s.title} data-wire-card={s.wire} style={s.style}>
                          {(s.icon) ? (<>
                            <span aria-hidden="true" style={s.iconStyle} />
                          </>) : null}
                          <span>
                            {s.name}
                          </span>
                          {(s.count) ? (<>
                            <span style={s.countStyle}>
                              {s.count}
                            </span>
                          </>) : null}
                        </button>
                      </React.Fragment>))}
                    </dd>
                    <span style={{fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)", paddingTop: "9px", marginLeft: "auto", fontVariantNumeric: "tabular-nums"}}>
                      {g.qty}
                    </span>
                  </div>
                </React.Fragment>))}
              </dl>
            </div>
            <div style={{marginTop: "48px", display: "flex", flexDirection: "column", gap: "28px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", minHeight: "32px"}}>
                <div style={{display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", fontSize: "15px", color: "var(--text-muted)", fontVariantNumeric: "tabular-nums"}}>
                  <span style={{whiteSpace: "nowrap"}}>
                    {v.filterSummary}
                  </span>
                  {(v.selChips || []).map((c, __i_c) => (<React.Fragment key={__i_c}>
                    <button type="button" onClick={c.onRemove} title={c.title} style={{display: "inline-flex", alignItems: "center", gap: "7px", padding: "5px 8px 5px 9px", borderRadius: "20px", border: "1px solid var(--primary)", background: "rgba(var(--acc-rgb), 0.16)", color: "var(--text-strong)", fontFamily: "inherit", fontSize: "13.5px", cursor: "pointer", whiteSpace: "nowrap"}} className="h16">
                      {(c.icon) ? (<>
                        <span aria-hidden="true" style={c.iconStyle} />
                      </>) : null}
                      <span>
                        {c.name}
                      </span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{opacity: ".7"}}>
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </React.Fragment>))}
                  <div style={{position: "relative", flex: "0 1 220px", minWidth: "160px"}}>
                    <div style={{display: "flex", alignItems: "center", gap: "8px", height: "34px", padding: "0 12px", borderRadius: "20px", border: "1px dashed var(--border-strong)", background: "rgba(255,255,255,0.03)", color: "var(--text-dim)"}} className="h17">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{flex: "none"}}>
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                      <input type="text" value={v.techQuery} onChange={v.onTechInput} onKeyDown={v.onTechKey} onFocus={v.onTechFocus} onBlur={v.onTechBlur} placeholder={v.techPlaceholder} aria-label="Add a technology to the filter" autoComplete="off" spellCheck="false" style={{flex: "1", minWidth: "0", height: "100%", border: "0", outline: "none", background: "transparent", color: "var(--text-strong)", fontFamily: "inherit", fontSize: "14px"}} />
                    </div>
                    {(v.showSuggest) ? (<>
                      <div role="listbox" style={{position: "absolute", top: "calc(100% + 6px)", left: "0", minWidth: "100%", width: "max-content", maxWidth: "280px", zIndex: "6", background: "var(--surface)", border: "1px solid var(--border-strong)", borderRadius: "12px", boxShadow: "var(--shadow)", padding: "6px", display: "flex", flexDirection: "column", gap: "2px"}}>
                        {(v.suggestions || []).map((o, __i_o) => (<React.Fragment key={__i_o}>
                          <button type="button" role="option" aria-selected={o.active} onMouseDown={o.onPick} style={o.style}>
                            {(o.icon) ? (<>
                              <span aria-hidden="true" style={o.iconStyle} />
                            </>) : null}
                            <span style={{flex: "1", textAlign: "left"}}>
                              {o.name}
                            </span>
                            <span style={{fontSize: "12px", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                              {o.count}
                            </span>
                          </button>
                        </React.Fragment>))}
                        {(v.noSuggest) ? (<>
                          <div style={{padding: "8px 10px", fontSize: "13.5px", color: "var(--text-dim)"}}>
                            {"No matching technology"}
                          </div>
                        </>) : null}
                      </div>
                    </>) : null}
                  </div>
                </div>
                {(v.hasFilter) ? (<>
                  <Button variant="ghost" icon="x" onClick={v.clearFilter}>
                    <span style={{whiteSpace: "nowrap"}}>
                      {"Clear filter"}
                    </span>
                  </Button>
                </>) : null}
              </div>
              {(v.noFilter) ? (<>
                <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", padding: "40px 16px", border: "1px dashed var(--border-strong)", borderRadius: "6px", textAlign: "center", cursor: "default", userSelect: "none"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{color: "var(--text-dim)"}}>
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 17.5h7" />
                  </svg>
                  <span style={{fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)"}}>
                    {"No technologies selected"}
                  </span>
                </div>
                <div role="note" style={{display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "10px 16px", padding: "18px 8px", cursor: "default", userSelect: "none", color: "var(--text-muted)", fontSize: "14.5px", textAlign: "center"}}>
                  <span style={{display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)"}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4" />
                      <path d="M12 8h.01" />
                    </svg>
                    <span>
                      {"Tip"}
                    </span>
                  </span>
                  <span style={{textWrap: "pretty"}}>
                    {"Pick a tool in the table above to see the projects behind it."}
                  </span>
                  <span aria-hidden="true" style={{display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--text-dim)"}} />
                </div>
              </>) : null}
              <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "24px"}}>
                {(v.shownProjects || []).map((p, __i_p) => (<React.Fragment key={__i_p}>
                  <article style={{position: "relative", isolation: "isolate", overflow: "hidden", border: "0", borderRadius: "6px", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", display: "flex", flexDirection: "column"}} data-wire-card="1">
                    {(v.isGridCard) ? (<>
                      <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                    </>) : null}
                    {(v.isCornerCard) ? (<>
                      <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                        <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                        <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                        <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                        <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                      </span>
                    </>) : null}
                    <div style={{aspectRatio: "16 / 10", margin: "10px 10px 0", borderRadius: "3px", background: "var(--surface-hover)", boxShadow: "inset 0 0 0 1px var(--border)", overflow: "hidden"}}>
                      <div role="img" aria-label={p.title} style={p.imgStyle} />
                    </div>
                    <div style={{padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: "12px", flex: "1"}}>
                      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)", fontVariantNumeric: "tabular-nums"}}>
                        <span style={{display: "flex", gap: "8px", whiteSpace: "nowrap", letterSpacing: ".04em"}}>
                          <span style={{color: "var(--primary-light)"}}>
                            {p.idx}
                          </span>
                          <span>
                            {"/"}
                          </span>
                          <span>
                            {p.date}
                          </span>
                        </span>
                        <Tag variant={p.tagVariant}>
                          {p.status}
                        </Tag>
                      </div>
                      <h3 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "18px", letterSpacing: "-0.015em", color: "var(--text-strong)", margin: "0"}}>
                        {p.title}
                      </h3>
                      <p style={{fontSize: "14px", lineHeight: "1.6", color: "var(--text-muted)", margin: "0", textWrap: "pretty"}}>
                        {p.desc}
                      </p>
                      <div style={{display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "2px"}}>
                        {(p.techs || []).map((t, __i_t) => (<React.Fragment key={__i_t}>
                          <span style={t.style}>
                            {t.name}
                          </span>
                        </React.Fragment>))}
                      </div>
                      <div style={{marginTop: "auto", paddingTop: "8px"}}>
                        <div style={{display: "flex", gap: "6px 18px", flexWrap: "wrap", alignItems: "center"}}>
                          {(p.isCase) ? (<>
                            <Button variant="ghost" onClick={p.onOpen}>
                              <span style={{whiteSpace: "nowrap"}}>
                                {"Read case study"}
                              </span>
                            </Button>
                          </>) : null}
                          {(p.hasLive) ? (<>
                            <a className="dos-btn dos-btn--ghost dos-btn--out" href={p.liveHref} target="_blank" rel="noopener" style={{whiteSpace: "nowrap", textDecoration: "none"}}>
                              {"Visit live site "}
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                              </svg>
                            </a>
                          </>) : null}
                          {(p.hasRepo) ? (<>
                            <a className="dos-btn dos-btn--ghost dos-btn--out" href={p.repoHref} target="_blank" rel="noopener" style={{whiteSpace: "nowrap", textDecoration: "none"}}>
                              {"View code "}
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                              </svg>
                            </a>
                          </>) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </React.Fragment>))}
              </div>
            </div>
          </section>
          <section id="education" data-screen-label="Education" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(72px, 11vw, 120px) clamp(20px, 4vw, 24px)", borderTop: "1px solid var(--border)"}}>
            <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "16px"}}>
              {"Education"}
            </div>
            <h2 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: "1.08", letterSpacing: "-0.03em", color: "var(--text-strong)", margin: "0 0 48px"}}>
              {"Where I learned."}
            </h2>
            <div style={{display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "18px"}}>
              <div style={{position: "relative", isolation: "isolate", overflow: "hidden", border: "0", borderRadius: "6px", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", padding: "28px", display: "flex", flexDirection: "column", gap: "20px"}} data-wire-card="1">
                {(v.isGridCard) ? (<>
                  <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
                </>) : null}
                {(v.isCornerCard) ? (<>
                  <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                    <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                    <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                  </span>
                </>) : null}
                <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
                  <span style={{width: "34px", height: "34px", flex: "none", borderRadius: "4px", background: "transparent", boxShadow: "inset 0 0 0 1px rgba(var(--acc-rgb), 0.5)", color: "var(--primary-light)", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                      <path d="M22 10v6" />
                      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                    </svg>
                  </span>
                  <div style={{fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)", display: "flex", gap: "8px"}}>
                    <span style={{color: "var(--primary-light)"}}>
                      {"01"}
                    </span>
                    <span>
                      {"/"}
                    </span>
                    <span>
                      {"Diploma"}
                    </span>
                  </div>
                  <div style={{marginLeft: "auto", display: "flex", gap: "8px", flexWrap: "wrap", flexDirection: "column"}}>
                    <Tag variant="accent">
                      {"Dean’s List"}
                    </Tag>
                    <a href="/assets/Georgian_Transcript.pdf" target="_blank" rel="noopener" aria-label="GPA 81.75: view transcript" onMouseEnter={v.gpaEnter} onMouseLeave={v.gpaLeave} onFocus={v.gpaEnter} onBlur={v.gpaLeave} style={{position: "relative", display: "inline-flex", textDecoration: "none", cursor: "pointer", borderRadius: "20px"}}>
                      <Tag variant="quiet">
                        <span style={{display: "inline-flex", alignItems: "center", gap: "4px"}}>
                          {"GPA 81.75"}
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17 17 7" />
                            <path d="M7 7h10v10" />
                          </svg>
                        </span>
                      </Tag>
                      {" "}
                      {v.gpaTip}
                      {" "}
                    </a>
                  </div>
                </div>
                <div style={{display: "flex", flexWrap: "wrap", alignItems: "stretch", justifyContent: "space-evenly", gap: "0px"}}>
                  <div style={{flex: "1 1 300px", minWidth: "0"}}>
                    <div style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "19px", letterSpacing: "-0.015em", color: "var(--text-strong)"}}>
                      {"Computer Programming Diploma"}
                    </div>
                    <div style={{fontSize: "15.5px", color: "var(--label)", marginTop: "8px", display: "flex", alignItems: "center", gap: "10px"}}>
                      <img src="/assets/b26ca328-686b-4750-81f9-1f4bfd493a39.jpg" alt="" style={{width: "24px", height: "24px", borderRadius: "6px", flex: "none", display: "block", objectFit: "cover", background: "#fff"}} />
                      <span>
                        {"Georgian College at ILAC"}
                      </span>
                    </div>
                    <div style={{fontSize: "13.5px", color: "var(--text-dim)", marginTop: "4px", fontVariantNumeric: "tabular-nums"}}>
                      {"Jan 2024 - Sep 2025 · Toronto, ON"}
                    </div>
                  </div>
                  <a className="dos-btn dos-btn--ghost dos-btn--out" href="https://www.linkedin.com/in/tomasortegap/details/recommendations/" target="_blank" rel="noopener" style={{whiteSpace: "nowrap", textDecoration: "none", marginLeft: "auto", alignSelf: "flex-end", flex: "none"}}>
                    {"Teacher recommendation "}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                  <div style={{flex: "0 1 auto", display: "flex", gap: "8px 16px", flexWrap: "wrap", alignItems: "center"}}>
                  </div>
                </div>
              </div>
            </div>
            <div style={{marginTop: "18px", position: "relative", isolation: "isolate", overflow: "hidden", border: "0", borderRadius: "6px", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", padding: "28px", display: "flex", flexDirection: "column", gap: "20px"}} data-wire-card="1">
              {(v.isGridCard) ? (<>
                <div aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "12px 12px", animation: "wireGrid 9s linear infinite", WebkitMaskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)", maskImage: "radial-gradient(130% 110% at 0% 0%, #000 25%, transparent 85%)"}} />
              </>) : null}
              {(v.isCornerCard) ? (<>
                <span aria-hidden="true" style={{position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none"}}>
                  <span style={{position: "absolute", left: "0", top: "0", borderTopWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                  <span style={{position: "absolute", right: "0", top: "0", borderTopWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                  <span style={{position: "absolute", right: "0", bottom: "0", borderBottomWidth: "1.5px", borderRightWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                  <span style={{position: "absolute", left: "0", bottom: "0", borderBottomWidth: "1.5px", borderLeftWidth: "1.5px", width: "12px", height: "12px", borderColor: "var(--primary-light)", borderStyle: "solid", borderWidth: "0"}} />
                </span>
              </>) : null}
              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", flexWrap: "wrap"}}>
                <div style={{display: "flex", alignItems: "center", gap: "14px"}}>
                  <span style={{width: "34px", height: "34px", flex: "none", borderRadius: "4px", background: "transparent", boxShadow: "inset 0 0 0 1px rgba(var(--acc-rgb), 0.5)", color: "var(--primary-light)", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                    </svg>
                  </span>
                  <div style={{fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-dim)", display: "flex", gap: "8px"}}>
                    <span style={{color: "var(--primary-light)"}}>
                      {"02"}
                    </span>
                    <span>
                      {"/"}
                    </span>
                    <span>
                      {"Certifications"}
                    </span>
                  </div>
                </div>
                <Tag variant="accent">
                  {"+18 certifications"}
                </Tag>
              </div>
              <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px"}}>
                <div style={{display: "inline-flex", flex: "0 0 auto", alignItems: "center", gap: "12px", padding: "14px 20px", borderRadius: "4px", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", fontSize: "15px", fontWeight: "500", color: "var(--label)", whiteSpace: "nowrap", cursor: "default"}} data-wire-card="1">
                  <img src="/assets/a44a8c92-6084-4bd3-9173-5bc5a9ac255f.svg" alt="" style={{width: "22px", height: "22px", display: "block", flex: "none"}} />
                  {"LinkedIn Learning"}
                </div>
                <div style={{display: "inline-flex", flex: "0 0 auto", alignItems: "center", gap: "12px", padding: "14px 20px", borderRadius: "4px", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", fontSize: "15px", fontWeight: "500", color: "var(--label)", whiteSpace: "nowrap", cursor: "default"}} data-wire-card="1">
                  <img src="/assets/922b8fb1-807f-4447-a0e6-803c60b7f4be.svg" alt="" style={{width: "22px", height: "22px", display: "block", flex: "none"}} />
                  {"Udemy"}
                </div>
                <div style={{display: "inline-flex", flex: "0 0 auto", alignItems: "center", gap: "12px", padding: "14px 20px", borderRadius: "4px", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", fontSize: "15px", fontWeight: "500", color: "var(--label)", whiteSpace: "nowrap", cursor: "default"}} data-wire-card="1">
                  <img src="/assets/a1e08ced-828b-46bb-8b78-32ddd404e22e.svg" alt="" style={{width: "22px", height: "22px", display: "block", flex: "none"}} />
                  {"Coursera"}
                </div>
                <div style={{display: "inline-flex", flex: "0 0 auto", alignItems: "center", gap: "12px", padding: "14px 20px", borderRadius: "4px", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", fontSize: "15px", fontWeight: "500", color: "var(--label)", whiteSpace: "nowrap", cursor: "default"}} data-wire-card="1">
                  <img src="/assets/de76afd9-ac74-4759-861d-79ddb7f6e332.svg" alt="" style={{width: "22px", height: "22px", display: "block", flex: "none"}} />
                  {"Meta"}
                </div>
                <div style={{display: "inline-flex", flex: "0 0 auto", alignItems: "center", gap: "12px", padding: "14px 20px", borderRadius: "4px", border: "0", boxShadow: "inset 0 0 0 1px var(--border-strong)", background: "linear-gradient(var(--primary-light), var(--primary-light)) 0 0 / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 0 / 1px 0% no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 100% 100% / 0% 1px no-repeat, linear-gradient(var(--primary-light), var(--primary-light)) 0 100% / 1px 0% no-repeat, transparent", fontSize: "15px", fontWeight: "500", color: "var(--label)", whiteSpace: "nowrap", cursor: "default"}} data-wire-card="1">
                  <img src="/assets/4101a950-be8b-4380-966e-aca16e5ab637.svg" alt="" style={{width: "22px", height: "22px", display: "block", flex: "none"}} />
                  {"Anthropic"}
                </div>
              </div>
              <div style={{display: "flex", justifyContent: "center", alignItems: "center", gap: "12px 20px", flexWrap: "wrap", paddingTop: "4px", textAlign: "center"}}>
                <span style={{fontSize: "14.5px", color: "var(--text-muted)"}}>
                  {"JavaScript, React, CSS, MongoDB, AI and modern web development."}
                </span>
                <Button variant="ghost" external={true} onClick={v.openCerts}>
                  <span style={{whiteSpace: "nowrap"}}>
                    {"View all on LinkedIn"}
                  </span>
                </Button>
              </div>
            </div>
          </section>
          <section id="contact" data-screen-label="Contact" style={{maxWidth: "1080px", margin: "0 auto", padding: "clamp(80px, 12vw, 140px) clamp(20px, 4vw, 24px) clamp(88px, 14vw, 160px)", borderTop: "1px solid var(--border)", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"}}>
            <div style={{fontSize: "12.5px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--primary-light)", marginBottom: "24px"}}>
              {"Contact"}
            </div>
            <h2 style={{fontFamily: "var(--font-title)", fontWeight: "700", fontSize: "clamp(32px, 4.4vw, 52px)", lineHeight: "1.05", letterSpacing: "-0.035em", color: "var(--text-strong)", margin: "0", maxWidth: "760px", textWrap: "balance"}}>
              {"Let's build something people actually use."}
            </h2>
            <p style={{fontSize: "19px", lineHeight: "1.6", color: "var(--text-muted)", margin: "24px 0 0", maxWidth: "520px"}}>
              {"Open to AI product and frontend roles · remote or in Toronto."}
            </p>
            <div style={{display: "flex", gap: "12px", marginTop: "40px", flexWrap: "wrap", justifyContent: "center"}}>
              <Button onClick={v.bookCall}>
                <span style={{whiteSpace: "nowrap"}}>
                  {"Book a call"}
                </span>
              </Button>
              <Button variant="ghost" external={true} onClick={v.openLinkedIn}>
                <span style={{whiteSpace: "nowrap"}}>
                  {"LinkedIn"}
                </span>
              </Button>
              <a className="dos-btn dos-btn--ghost dos-btn--out" href="/assets/Tomas_Ortega_Palencia_CV.pdf" target="_blank" rel="noopener" style={{whiteSpace: "nowrap", textDecoration: "none"}}>
                {"View CV "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
            <a href="mailto:tomasorpa@gmail.com" style={{marginTop: "28px", fontFamily: "var(--font-mono)", fontSize: "14.5px"}}>
              {"tomasorpa@gmail.com"}
            </a>
          </section>
        </main>
        <footer style={{borderTop: "1px solid var(--border)"}}>
          <div style={{maxWidth: "1080px", margin: "0 auto", padding: "28px 24px", display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", fontSize: "13.5px", color: "var(--text-dim)"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px"}}>
              <span>
                {"© 2026 Tomas Ortega Palencia"}
              </span>
            </span>
            <span>
              {"Designed in Claude Design · Built with Claude Code"}
            </span>
          </div>
        </footer>
      </div>
      </>
    );
  }
}
