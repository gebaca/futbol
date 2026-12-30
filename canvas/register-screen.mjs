// Builds the chosen register: pitch view, missing list, and a chooser for corrections.
import { readFileSync, writeFileSync } from 'node:fs';
const out = new URL('./project/', import.meta.url);

const logic = (d) => `class Component extends DCLogic {
  state = { m: null, h: [], at: {}, told: {}, conn: null, faces: null, outdoor: null, pick: ${d.pick ?? 'null'}, hold: {}, resent: {}, urgent: ${d.alert ? 3 : 'null'}, expects: {}, away: false, calling: false, say: '' };
  timers = {};
  squad() {
    const all = [[1,'Adrián Soler'],[2,'Bruno Vidal'],[3,'Carla Pons'],[4,'Dani Roca'],[5,'Emma Ferrer'],[6,'Hugo Marín'],[7,'Iker Navarro'],[8,'Jana Costa'],[9,'Leo Serra'],[10,'Lucas Prat'],[11,'Emma Riera'],[12,'Nil Torres'],[14,'Nora Gil'],[15,'Omar Haddad'],[16,'Pol Casals'],[17,'Sara Lozano'],[18,'Teo Blanco'],[19,'Unai Rey'],[20,'Vera Campos'],[21,'Xavi Molina'],[22,'Yago Prieto'],[23,'Zoe Martí'],[24,'Alma Cruz'],[25,'Biel Sala'],[26,'Clara Nieto']];
    return all.slice(0, Number(this.props.squad ?? '${d.squad}'));
  }
  start() {
    const stage = this.props.stage ?? '${d.stage}', n = this.squad().length;
    const gone = n > 16 ? [3, 6, 10, 13, 19] : [3, 6];
    return this.squad().map((p, i) => stage === 'Not started' ? 'n' : gone.includes(i) ? (${!!d.justified} && i === 3 ? 'j' : 'a') : stage === 'Complete' ? 'p' : 'n');
  }
  reply(i) { return ${!!d.reply} && i === 3 ? { reason: 'Ill', note: 'Fever since this morning.' } : null; }
  marks() { return this.state.m ?? this.start(); }
  clock(p) { return (p ?? this.props).time ?? '${d.time}'; }
  conn(p) { return this.state.conn ?? (p ?? this.props).connection ?? '${d.connection}'; }
  told(p) {
    const told = { ...this.state.told };
    if (this.clock(p) >= '17:45' && this.conn(p) === 'Synced') this.marks().forEach((s, i) => { if (s === 'a' || s === 'j') told[i] = true; });
    return told;
  }
  componentDidMount() {
    if (this.state.urgent !== null) this.alarm();
    if (!${!!d.remember}) return;
    try { const v = JSON.parse(localStorage.getItem('register-view') || '{}'); if ('faces' in v || 'outdoor' in v) this.setState({ faces: v.faces ?? null, outdoor: v.outdoor ?? null }); } catch (e) {}
  }
  view(v) {
    this.setState(v);
    if (!${!!d.remember}) return;
    try { localStorage.setItem('register-view', JSON.stringify({ faces: this.state.faces, outdoor: this.state.outdoor, ...v })); } catch (e) {}
  }
  componentDidUpdate(prev) {
    const p = this.props;
    if (prev.stage !== p.stage || prev.squad !== p.squad) { clearTimeout(this.t); this.setState({ m: null, h: [], at: {}, told: {}, conn: null, pick: null }); return; }
    if (prev.time !== p.time || prev.connection !== p.connection) { clearTimeout(this.t); this.setState({ told: this.told(prev), conn: null }); return; }
    if (this.next) {
      const el = document.querySelector('[data-f="' + this.next + '"]');
      this.next = null;
      if (el) el.focus();
    } else if (this.check) {
      this.check = false;
      const el = document.querySelector('[data-f="title"]');
      if (el && (!document.activeElement || document.activeElement === document.body)) el.focus();
    }
  }
  componentWillUnmount() { clearTimeout(this.t); clearTimeout(this.c); Object.values(this.timers).forEach(clearTimeout); }
  change(next, label, extra) {
    const m = this.marks();
    this.setState({ m: next, h: [...this.state.h, { m, label, at: this.state.at, urgent: this.state.urgent, expects: this.state.expects }], told: this.told(), pick: null, ...extra });
  }
  // An alert is announced, vibrates, sounds and takes focus. In the prototype, sound and vibration need an earlier tap.
  alarm() {
    const name = this.squad()[3][1].split(' ')[0];
    setTimeout(() => {
      this.setState({ say: 'Urgent. Is ' + name + ' here? A parent says ' + name + ' should be at training.' });
      const el = document.querySelector('[data-f="urgent"]');
      if (el && document.hasFocus()) el.focus({ preventScroll: true });
      if (!navigator.userActivation || !navigator.userActivation.hasBeenActive) return;
      try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
      try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + .3); } catch (e) {}
    }, 400);
  }
  // Arrivals and corrections wait 30 seconds, so Undo can stop them. Answers to an urgent alert (now) do not.
  release(i, wait, now) {
    clearTimeout(this.timers[i]);
    this.setState((st) => ({ hold: { ...st.hold, [i]: wait }, resent: now ? { ...st.resent, [i]: true } : st.resent }));
    if (wait) this.timers[i] = setTimeout(() => this.setState((st) => ({ hold: { ...st.hold, [i]: false }, resent: { ...st.resent, [i]: true } })), 30000);
  }
  set(i, s) {
    const m = [...this.marks()], name = this.squad()[i][1], word = { n: 'cleared', p: 'present', a: 'absent', l: 'late', j: 'justified' }[s];
    m[i] = s;
    try { if (navigator.vibrate) navigator.vibrate(15); } catch (e) {}
    const gone = m.filter((x) => x === 'a').length, tell = (s === 'p' || s === 'l') && !!this.told()[i], now = this.state.urgent === i || !!this.state.expects[i];
    this.release(i, tell && !now, tell && now);
    this.change(m, name.split(' ')[0] + ' ' + word, { at: { ...this.state.at, [i]: this.clock() }, urgent: this.state.urgent === i ? null : this.state.urgent, expects: { ...this.state.expects, [i]: false }, away: false, say: name + ' ' + word + '. ' + gone + ' absent.' });
  }
  renderVals() {
    if (this.next) this.touched = true;
    const m = this.marks(), total = m.length, squad = this.squad();
    const count = (s) => m.filter((x) => x === s).length;
    const left = count('n'), absent = count('a'), late = count('l'), justified = count('j'), present = count('p'), done = left === 0;
    const faces = this.state.faces ?? this.props.faces ?? ${d.faces}, outdoor = this.state.outdoor ?? this.props.outdoor ?? ${d.outdoor};
    const clock = this.clock(), conn = this.conn(), online = conn === 'Synced', after = clock >= '17:45', told = this.told();
    const icons = { n: '', p: 'M5 12.5l4.5 4.5L19 7.5', a: 'M6 6l12 12M18 6L6 18', l: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2', j: 'M4 5h16v11h-8l-4 4v-4H4Z' };
    const words = { n: 'Not recorded', p: 'Present', a: 'Absent', l: 'Late', j: 'Justified' };
    const t = outdoor ? { ground: '#ffffff', stripe: '#ffffff', lines: '#cfd6d1', ink: '#000000', bar: '#000000', w: 3.5 } : { ground: '#0a5c36', stripe: '#0c653c', lines: '#2f7d56', ink: '#ffffff', bar: '#073f25', w: 2.5 };
    const look = {
      n: { fill: t.ground, line: t.ink, ink: t.ink, dash: '5 4', ring: t.ink, badge: 0, outer: 0 },
      p: { fill: outdoor ? '#bfe8cf' : '#ffffff', line: t.ink, ink: outdoor ? '#000000' : '#0a4a2c', dash: '0', ring: t.ink, badge: 1, outer: 0 },
      a: { fill: '#17110c', line: '#ffffff', ink: '#ffffff', dash: '0', ring: '#17110c', badge: 1, outer: outdoor ? 0 : 1 },
      l: { fill: '#ffd21f', line: '#17110c', ink: '#17110c', dash: '0', ring: '#ffd21f', badge: 1, outer: 0 },
      j: { fill: '#aebbb3', line: '#17110c', ink: '#17110c', dash: '0', ring: '#aebbb3', badge: 1, outer: 0 } };
    const skin = ['#f0c7a4', '#d9a07a', '#a86f4b', '#f4d3b8', '#7d4e35'], hair = ['#2b1d16', '#6b4226', '#15110f', '#b9803f'];
    const cuts = ['M13 21C12 9 36 9 35 21C31 15 18 15 13 21Z', 'M12 27C9 6 39 6 36 27C35 18 30 15 24 15S13 18 12 27Z', 'M14 19C15 8 34 9 35 20C28 19 22 13 14 19Z'];
    const same = (f, a, b) => squad.filter(([, n]) => f(n) === f(a + ' ' + b)).length > 1;
    const players = squad.map(([num, name], i) => {
      const s = m[i], first = name.split(' ')[0], last = name.slice(first.length + 1), photo = i % 7 !== 5, at = this.state.at[i] ?? (s === 'a' ? '17:45' : clock), reply = this.reply(i), hold = this.state.hold[i];
      const label = !same((n) => n.split(' ')[0], first, last) ? first : same((n) => n.split(' ')[0] + n.split(' ')[1][0], first, last) ? name : first + ' ' + last[0] + '.';
      const detail = s === 'j' ? 'Explained by parent' : s === 'a' ? (this.state.expects[i] ? 'Parent expects ' + first + ' at training' : reply ? 'Parent has explained' : !after ? 'Parent message at 17:45' : told[i] ? (this.state.resent[i] ? 'Parent told again at ' + clock : 'Parent told at ' + (at > '17:45' ? at : '17:45')) : 'Message waiting for connection')
        : s === 'l' ? 'Arrived ' + at + (told[i] ? (online ? (hold ? ', parent told in 30 seconds' : ', parent told') : ', message waiting') : ', no message needed')
        : 'Marked present, ' + (online ? (hold ? 'correction in 30 seconds' : 'correction sent') : 'correction waiting');
      return { num, name, label, initials: first[0] + last[0], photo, noPhoto: !photo, shirt: !faces, face: faces,
        clip: 'face' + i, clipUrl: 'url(#face' + i + ')', tile: 'tile' + i, skin: skin[i % 5], hair: hair[i % 4], cut: cuts[i % 3],
        word: words[s], showWord: s === 'a' || s === 'l' || s === 'j' || (s === 'p' && !done), icon: icons[s], detail,
        isUrgent: s === 'a' && !!this.state.expects[i], isAbsent: s === 'a' && !reply && !this.state.expects[i], isReply: s === 'a' && !!reply && !this.state.expects[i], stripe: 'stripe' + i, stripeUrl: 'url(#stripe' + i + ')', here: () => { this.next = 'title'; this.set(i, 'p'); }, isJust: s === 'j', first, isLate: s === 'l', isFixed: s === 'p' && !!told[i],
        aria: name + ', number ' + num + ', ' + words[s] + '. ' + (done ? 'Tap to change' : s === 'n' ? 'Tap to mark absent' : 'Tap to clear'),
        review: () => { this.next = 'sheet'; this.setState({ pick: i }); }, arrive: () => { this.next = 'title'; this.set(i, 'l'); }, tap: () => { if (done) { this.next = 'sheet'; this.setState({ pick: i }); } else this.set(i, s === 'n' ? 'a' : 'n'); }, ...look[s] };
    });
    const pick = done ? this.state.pick : null, who = pick === null ? null : players[pick];
    const close = () => { this.next = 'tile' + pick; this.setState({ pick: null }); };
    const reply = who ? this.reply(pick) : null, urgent = this.state.urgent, asked = urgent === null ? null : players[urgent];
    const choices = !who ? [] : [...(reply || m[pick] === 'j' ? ['j'] : []), 'p', 'l', 'a'].map((s) => ({ word: words[s], icon: icons[s], now: m[pick] === s,
      note: m[pick] === s ? 'Recorded now' : s === 'j' || (s === 'a' && m[pick] === 'j') ? 'No new message to the parent' : s === 'a' ? (!after ? 'Parent message at 17:45' : online ? 'Tells the parent now' : 'Tells the parent once online') : told[pick] ? (s === 'l' ? 'Tells the parent they arrived at ' + clock : 'Sends the parent a correction') : 'No message to the parent',
      bg: m[pick] === s ? '#e4e8e5' : '#ffffff', choose: () => { if (m[pick] === s) close(); else { this.next = 'tile' + pick; this.set(pick, s); } } }));
    const gone = absent + late + justified, lost = players.filter((p) => p.isUrgent), away = this.state.away;
    const size = !done ? (total <= 9 ? [7, 184, 108, 1.3] : total <= 16 ? [4.6, 134, 78, 1.125] : [4.6, 124, 72, 1.125])
      : total <= 9 ? [7, 130, 80, 1.125] : total <= 16 && gone === 0 && !who && !asked ? [4.6, 134, 78, 1.125] : total <= 16 && gone <= 2 && !who && !asked && !lost.length ? [4.6, 106, 66, 1.063] : [4.6, 98, 58, 1];
    const last = this.state.h[this.state.h.length - 1];
    players.forEach((p) => { p.size = (p.label.split(/[ -]/).some((w) => w.length > 7) ? Math.min(size[3], .875) : size[3]) + 'rem'; });
    return { players, rise: this.touched ? 'panel rise' : 'panel', t, choices, who, open: !done && !away && !asked, done, panel: done && !who && !asked && !away, sheet: !!who && !asked && !away, lost, away, inside: !away, headTitle: away ? 'Sessions' : 'Under-12 Blue', headSub: away ? 'Today' : 'Training 17:30',
      goBack: () => { if (${!!d.alert}) this.setState({ away: true, pick: null, say: 'Sessions' }); }, goIn: () => this.setState({ away: false }),
      callText: this.state.calling ? 'Calling…' : 'Call the academy', call: () => { this.setState({ calling: true, say: 'Calling the academy' }); clearTimeout(this.c); this.c = setTimeout(() => this.setState({ calling: false }), 4000); }, close, reply: !!reply, replyText: reply ? 'Parent says: ' + reply.reason : '', replyNote: reply ? reply.note : '',
      urgent: !!asked, urgentName: asked ? asked.first : '', urgentFull: asked ? asked.name : '',
      here: () => { this.next = 'title'; this.set(urgent, 'p'); },
      notHere: () => { this.next = 'title'; this.change(m, asked.first + ' not here', { urgent: null, away: false, expects: { ...this.state.expects, [urgent]: true }, say: asked.name + ' is still missing. The parent and academy can see this.' }); },
      sheetKey: (e) => { if (e.key === 'Escape') close(); },
      whoText: who ? who.name + ', number ' + who.num : '',
      missing: [...players.filter((p) => p.isReply), ...players.filter((p) => p.isAbsent), ...players.filter((p) => p.isLate), ...players.filter((p) => p.isJust), ...players.filter((p) => p.isFixed)],
      title: absent === 0 ? (justified ? 'Everyone else is here' : late ? 'Everyone has arrived' : 'Everyone is here') : absent === 1 ? '1 player missing' : absent + ' players missing',
      summary: present + ' present, ' + late + ' late, ' + absent + ' absent' + (justified ? ', ' + justified + ' justified' : ''),
      prompt: done ? 'Tap to correct a player' : "Tap anyone who isn't here",
      grid: 'repeat(auto-fit, minmax(' + size[0] + 'rem, 1fr))', row: 'minmax(' + size[1] + 'px, auto)', art: size[2] + 'px',
      connText: { Offline: 'Offline. Changes are saved on this phone', Syncing: 'Sending changes…', Synced: 'All changes saved', Failed: 'Not sent yet, but safe on this phone' }[conn],
      connIcon: { Offline: 'M4 4l16 16M7 18h10M8 9a5 5 0 0 0-1 9M11 7a5 5 0 0 1 6 5a3 3 0 0 1 2 5', Syncing: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5', Synced: icons.p, Failed: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5' }[conn],
      failed: conn === 'Failed',
      retry: () => { this.check = true; this.setState({ conn: 'Syncing' }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ conn: 'Synced' }), 1400); },
      viewText: faces ? 'Shirts' : 'Faces', viewAria: faces ? 'Shirts: show numbers instead of photos' : 'Faces: show photos instead of numbers',
      switchView: () => this.view({ faces: !faces }),
      outdoor, sunBg: outdoor ? '#000000' : '#ffffff', sunInk: outdoor ? '#ffffff' : '#0a3d25', switchOutdoor: () => this.view({ outdoor: !outdoor }),
      recorded: total - left, total, say: this.state.say,
      fillText: left === total ? 'Everyone is here' : left === 1 ? 'Mark the last player present' : 'Mark the other ' + left + ' present',
      fillBg: absent ? '#ffffff' : t.bar, fillInk: absent ? '#0a3d25' : '#ffffff',
      fill: () => { this.next = 'title'; this.change(m.map((x) => x === 'n' ? 'p' : x), left + ' present', { say: 'Register complete. ' + absent + ' absent.' }); },
      canUndo: !!last, undoWhat: last ? last.label : '', undoAria: last ? 'Undo: ' + last.label : 'Undo',
      undo: () => { const h = [...this.state.h], b = h.pop(); if (!b) return; this.check = true; m.forEach((x, i) => { if (x !== b.m[i]) this.release(i, (b.m[i] === 'p' || b.m[i] === 'l') && !!this.told()[i]); }); if (b.urgent !== null) this.next = 'urgent'; this.setState({ m: b.m, h, at: b.at, urgent: b.urgent, expects: b.expects, told: this.told(), say: 'Undone: ' + b.label }); } };
  }
}`;

const icon = (d, size, w = 2.4) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex: none"><path d="${d}"></path></svg>`;
const undo = (ink) => `<sc-if value="{{canUndo}}" hint-placeholder-val="{{false}}"><button type="button" onClick="{{undo}}" aria-label="{{undoAria}}" style="min-height: 60px; max-width: 45%; padding: 4px 14px; border-radius: 12px; border: 2px solid ${ink}; background: transparent; color: ${ink}; font: inherit; text-align: left; display: flex; align-items: center; gap: 8px; flex: none; box-sizing: border-box">${icon('M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', 22)}<span style="min-width: 0; overflow-wrap: anywhere"><span style="display: block; font-size: 1.063rem; line-height: 1.2; font-weight: 700">Undo</span><span style="display: block; font-size: .875rem; line-height: 1.2; font-weight: 600">{{undoWhat}}</span></span></button></sc-if>`;
const person = `<path d="M6 48C7 37 16 35 24 35S41 37 42 48Z" fill="#0a5c36"></path><path d="M20 29h8v8c-2 3-6 3-8 0Z" fill="{{p.skin}}"></path><ellipse cx="24" cy="22" rx="10" ry="12" fill="{{p.skin}}"></ellipse><path d="{{p.cut}}" fill="{{p.hair}}"></path>`;
const status = (cond, word) => `<sc-if value="{{p.${cond}}}" hint-placeholder-val="{{false}}"><span style="display: flex; align-items: center; gap: 6px; font-size: 1.063rem; font-weight: 800; flex: none">${icon('{{p.icon}}', 22)}${word}</span></sc-if>`;

const page = (title, d) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@500;600;700;800&amp;display=swap">
<style>
body{margin:0}
button{cursor:pointer;touch-action:manipulation}
button:focus-visible{outline:3px solid #1557ff;outline-offset:-3px;box-shadow:inset 0 0 0 5px #ffffff}
h1:focus,h2:focus{outline:none}
@keyframes rise{from{clip-path:inset(100% 0 0)}to{clip-path:inset(0)}}
.rise{animation:rise .32s cubic-bezier(.16,1,.3,1)}
@media (prefers-reduced-motion:reduce){.rise{animation:none}}
</style>
</helmet>
<main style="width: 390px; height: 844px; box-sizing: border-box; overflow-x: hidden; overflow-y: auto; position: relative; display: flex; flex-direction: column; font-family: 'Saira Semi Condensed', 'Arial Narrow', Arial, sans-serif; font-variant-numeric: tabular-nums; background: {{t.ground}}; color: {{t.ink}}">
<div role="status" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap">{{say}}</div>
<div style="background: #ffffff; color: #0a3d25; padding: 12px 16px 12px 20px; display: flex; align-items: center; gap: 8px; flex: none">
<button type="button" aria-label="Back to sessions" onClick="{{goBack}}" style="width: 48px; height: 48px; margin: 0 -4px 0 -12px; border: 0; background: transparent; color: #0a3d25; display: flex; align-items: center; justify-content: center; flex: none">${icon('M15 5l-7 7 7 7', 26)}</button>
<div style="flex: 1; min-width: 0"><h1 data-f="${'title-page'}" style="margin: 0; font-size: 1.5rem; line-height: 1.1; font-weight: 800">{{headTitle}}</h1><div style="font-size: 1rem; line-height: 1.35">{{headSub}}</div></div>
<button type="button" onClick="{{switchOutdoor}}" aria-label="Outdoor mode" aria-pressed="{{outdoor}}" style="width: 48px; height: 48px; border: 2px solid #0a3d25; border-radius: 12px; background: {{sunBg}}; color: {{sunInk}}; display: flex; align-items: center; justify-content: center; padding: 0; flex: none">${icon('M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M19.100 4.900l-1.800 1.800M6.700 17.300l-1.800 1.800', 25, 2.2)}</button>
<button type="button" onClick="{{switchView}}" aria-label="{{viewAria}}" style="min-height: 48px; padding: 0 14px; border: 2px solid #0a3d25; border-radius: 12px; background: #ffffff; color: #0a3d25; font: inherit; font-size: 1.063rem; font-weight: 700; flex: none">{{viewText}}</button>
</div>
<div role="status" style="background: {{t.bar}}; color: #ffffff; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 16px 0 20px; font-size: .938rem; font-weight: 600; flex: none">
${icon('{{connIcon}}', 20, 2)}<span style="flex: 1; min-width: 0; padding: 6px 0">{{connText}}</span>
<sc-if value="{{failed}}" hint-placeholder-val="{{false}}"><button type="button" onClick="{{retry}}" style="min-height: 48px; margin: 6px 0; padding: 0 16px; border: 0; border-radius: 12px; background: #ffffff; color: #073f25; font: inherit; font-weight: 700; flex: none">Retry</button></sc-if>
</div>
<sc-if value="{{inside}}" hint-placeholder-val="{{true}}"><div style="display: flex; align-items: center; gap: 12px; padding: 10px 20px 2px; font-size: 1.188rem; line-height: 1.25; font-weight: 700; flex: none"><span style="flex: 1; min-width: 0">{{prompt}}</span><span aria-label="{{recorded}} of {{total}} recorded" role="img">{{recorded}}/{{total}}</span></div>
<div style="flex: 1 0 200px; position: relative">
<svg aria-hidden="true" viewBox="0 0 390 590" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%"><path d="M0 0h390v74H0ZM0 148h390v74H0ZM0 296h390v74H0ZM0 444h390v74H0Z" fill="{{t.stripe}}"></path><g fill="none" stroke="{{t.lines}}" stroke-width="2"><path d="M8 8H382V582H8ZM8 295H382M110 8V70H280V8M110 582V520H280V582"></path><circle cx="195" cy="295" r="56"></circle></g></svg>
<div style="position: absolute; inset: 0; overflow-y: auto; scrollbar-width: thin; padding: 14px 12px; box-sizing: border-box; display: grid; grid-template-columns: {{grid}}; grid-auto-rows: {{row}}; gap: 6px; align-content: start">
<sc-for list="{{players}}" as="p" hint-placeholder-count="16">
<button type="button" data-f="{{p.tile}}" onClick="{{p.tap}}" aria-label="{{p.aria}}" style="border: 0; padding: 4px 0 0; background: transparent; color: {{t.ink}}; font: inherit; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; min-width: 0">
<sc-if value="{{p.shirt}}" hint-placeholder-val="{{true}}"><svg aria-hidden="true" viewBox="0 0 78 74" style="width: {{art}}; flex: none"><path d="M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z" fill="{{p.fill}}" stroke="{{p.line}}" stroke-width="{{t.w}}" stroke-linejoin="round" stroke-dasharray="{{p.dash}}"></path><sc-if value="{{p.isJust}}" hint-placeholder-val="{{false}}"><g><defs><pattern id="{{p.stripe}}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4.500" height="11" fill="#7f8f86"></rect></pattern></defs><path d="M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z" fill="{{p.stripeUrl}}"></path><path d="M24 23h30v45H24Z" fill="{{p.fill}}"></path><path d="M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z" fill="none" stroke="{{p.line}}" stroke-width="{{t.w}}" stroke-linejoin="round"></path></g></sc-if><text x="39" y="44" text-anchor="middle" font-size="25" font-weight="800" fill="{{p.ink}}">{{p.num}}</text><g transform="translate(30.500 48) scale(.7)"><path d="{{p.icon}}" fill="none" stroke="{{p.ink}}" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"></path></g></svg></sc-if>
<sc-if value="{{p.face}}" hint-placeholder-val="{{false}}"><svg aria-hidden="true" viewBox="0 0 78 74" style="width: {{art}}; flex: none"><defs><clipPath id="{{p.clip}}"><circle cx="24" cy="24" r="23"></circle></clipPath></defs><circle cx="39" cy="35" r="33.500" fill="#ffffff" opacity="{{p.outer}}"></circle><circle cx="39" cy="35" r="30.500" fill="#d5eadd" stroke="{{p.ring}}" stroke-width="3" stroke-dasharray="{{p.dash}}"></circle><g transform="translate(9 5) scale(1.250)">
<sc-if value="{{p.photo}}" hint-placeholder-val="{{true}}"><g clip-path="{{p.clipUrl}}">${person}</g></sc-if>
<sc-if value="{{p.noPhoto}}" hint-placeholder-val="{{false}}"><text x="24" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#0a3d25">{{p.initials}}</text></sc-if></g>
<circle cx="13" cy="59" r="12" fill="#ffffff" stroke="#0a3d25" stroke-width="1.500"></circle><text x="13" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#0a3d25">{{p.num}}</text>
<g opacity="{{p.badge}}"><circle cx="65" cy="59" r="12" fill="{{p.fill}}" stroke="{{p.line}}" stroke-width="2"></circle><g transform="translate(57.200 51.200) scale(.65)"><path d="{{p.icon}}" fill="none" stroke="{{p.ink}}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"></path></g></g></svg></sc-if>
<span style="max-width: 100%; font-size: {{p.size}}; line-height: 1.15; font-weight: 700; overflow-wrap: anywhere">{{p.label}}</span>
<sc-if value="{{p.showWord}}" hint-placeholder-val="{{true}}"><span style="font-size: .938rem; line-height: 1.15; font-weight: 700">{{p.word}}</span></sc-if>
</button>
</sc-for>
</div>
</div></sc-if>
<sc-if value="{{away}}" hint-placeholder-val="{{false}}"><div style="flex: 1 0 200px; padding: 20px 16px; box-sizing: border-box"><button type="button" onClick="{{goIn}}" style="width: 100%; min-height: 72px; padding: 10px 16px; border: 0; border-radius: 12px; background: #ffffff; color: #0a3d25; font: inherit; text-align: left"><span style="display: block; font-size: 1.25rem; line-height: 1.15; font-weight: 800">Under-12 Blue</span><span style="display: block; font-size: 1rem; line-height: 1.35">Training 17:30. Register complete</span></button></div></sc-if>
<sc-if value="{{open}}" hint-placeholder-val="{{true}}"><div style="display: flex; gap: 10px; padding: 12px 16px 20px; flex: none; background: {{t.bar}}">
${undo('#ffffff')}
<button type="button" onClick="{{fill}}" style="min-height: 60px; min-width: 0; flex: 1; padding: 6px 12px; border: 2px solid #ffffff; border-radius: 12px; background: {{fillBg}}; color: {{fillInk}}; font: inherit; font-size: 1.125rem; line-height: 1.15; font-weight: 700">{{fillText}}</button>
</div></sc-if>
<sc-if value="{{panel}}" hint-placeholder-val="{{false}}"><div class="{{rise}}" style="flex: none; background: #ffd21f; color: #17110c; padding: 14px 16px 16px 20px">
<div style="display: flex; align-items: center; gap: 12px; min-height: 60px"><div style="flex: 1; min-width: 0"><h2 data-f="title" tabindex="-1" style="margin: 0; font-size: 1.563rem; line-height: 1.1; font-weight: 800">{{title}}</h2><div style="font-size: 1rem; line-height: 1.35; font-weight: 600">{{summary}}</div></div>
${undo('#17110c')}</div>
<div style="max-height: 14rem; overflow-y: auto; scrollbar-width: thin">
<sc-for list="{{lost}}" as="p" hint-placeholder-count="0"><div style="margin: 6px 0; padding: 12px 14px; background: #17110c; color: #ffffff"><div style="display: flex; align-items: flex-start; gap: 12px"><span style="color: #ffd21f">${icon('M12 4L2.5 20h19ZM12 10v4M12 17v.5', 28)}</span><div style="flex: 1; min-width: 0"><div style="font-size: 1.25rem; line-height: 1.15; font-weight: 800">Find {{p.name}}</div><div style="font-size: .938rem; line-height: 1.3; font-weight: 600">{{p.detail}}</div></div></div><div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px"><button type="button" onClick="{{call}}" style="flex: 1 1 8rem; min-width: 0; min-height: 48px; padding: 6px 12px; border-radius: 12px; font: inherit; font-size: 1.063rem; line-height: 1.15; font-weight: 700; border: 0; background: #ffd21f; color: #17110c">{{callText}}</button><button type="button" onClick="{{p.here}}" style="flex: 1 1 8rem; min-width: 0; min-height: 48px; padding: 6px 12px; border-radius: 12px; font: inherit; font-size: 1.063rem; line-height: 1.15; font-weight: 700; border: 2px solid #ffffff; background: transparent; color: #ffffff">{{p.first}} is here</button></div></div></sc-for>
<sc-for list="{{missing}}" as="p" hint-placeholder-count="2">
<div style="min-height: 64px; padding: 6px 0; box-sizing: border-box; display: flex; align-items: center; gap: 12px">
<svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" style="flex: none"><defs><clipPath id="list-{{p.clip}}"><circle cx="24" cy="24" r="24"></circle></clipPath></defs><circle cx="24" cy="24" r="24" fill="#ffffff"></circle>
<sc-if value="{{p.photo}}" hint-placeholder-val="{{true}}"><g clip-path="url(#list-{{p.clip}})">${person}</g></sc-if>
<sc-if value="{{p.noPhoto}}" hint-placeholder-val="{{false}}"><text x="24" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#17110c">{{p.initials}}</text></sc-if></svg>
<div style="flex: 1; min-width: 0; overflow-wrap: anywhere"><div style="font-size: 1.25rem; line-height: 1.15; font-weight: 800">{{p.name}}</div><div style="font-size: .938rem; line-height: 1.3; font-weight: 600">{{p.detail}}</div></div>
<sc-if value="{{p.isAbsent}}" hint-placeholder-val="{{true}}"><button type="button" onClick="{{p.arrive}}" aria-label="Arrived: {{p.name}}" style="min-height: 48px; padding: 0 16px; border: 0; border-radius: 12px; background: #17110c; color: #ffffff; font: inherit; font-size: 1.063rem; font-weight: 700; flex: none">Arrived</button></sc-if>
<sc-if value="{{p.isReply}}" hint-placeholder-val="{{false}}"><button type="button" onClick="{{p.review}}" aria-label="Review: {{p.name}}" style="min-height: 48px; padding: 0 16px; border: 0; border-radius: 12px; background: #17110c; color: #ffffff; font: inherit; font-size: 1.063rem; font-weight: 700; flex: none">Review</button></sc-if>
${status('isLate', 'Late')}${status('isJust', 'Justified')}${status('isFixed', 'Present')}
</div>
</sc-for>
</div>
</div></sc-if>
<sc-if value="{{sheet}}" hint-placeholder-val="{{false}}"><div class="{{rise}}" role="group" aria-label="Correct this player" onKeyDown="{{sheetKey}}" style="flex: none; background: #ffffff; color: #0a3d25; border-top: 3px solid #0a3d25; padding: 14px 16px 16px">
<div style="display: flex; align-items: center; gap: 12px; padding: 0 0 10px 4px"><h2 data-f="sheet" tabindex="-1" style="flex: 1; min-width: 0; margin: 0; font-size: 1.375rem; line-height: 1.15; font-weight: 800">{{whoText}}</h2><button type="button" onClick="{{close}}" style="min-height: 48px; padding: 0 16px; border: 2px solid #0a3d25; border-radius: 12px; background: #ffffff; color: #0a3d25; font: inherit; font-size: 1.063rem; font-weight: 700; flex: none">Cancel</button></div>
<sc-if value="{{reply}}" hint-placeholder-val="{{false}}"><div style="margin: 0 0 10px; padding: 10px 14px; background: #ffd21f; color: #17110c"><div style="font-size: 1.063rem; line-height: 1.25; font-weight: 800">{{replyText}}</div><div style="font-size: 1rem; line-height: 1.35">{{replyNote}}</div></div></sc-if>
<div style="display: flex; flex-direction: column; gap: 8px">
<sc-for list="{{choices}}" as="c" hint-placeholder-count="3">
<button type="button" onClick="{{c.choose}}" aria-pressed="{{c.now}}" style="min-height: 60px; padding: 6px 14px; border: 2px solid #0a3d25; border-radius: 12px; background: {{c.bg}}; color: #0a3d25; font: inherit; text-align: left; display: flex; align-items: center; gap: 12px">${icon('{{c.icon}}', 26, 2.8)}<span style="flex: 1; min-width: 0"><span style="display: block; font-size: 1.188rem; line-height: 1.2; font-weight: 800">{{c.word}}</span><span style="display: block; font-size: .938rem; line-height: 1.25; font-weight: 600">{{c.note}}</span></span></button>
</sc-for>
</div>
</div></sc-if>
<sc-if value="{{urgent}}" hint-placeholder-val="{{false}}"><div class="{{rise}}" role="group" aria-label="Urgent alert" style="flex: none; background: #17110c; color: #ffffff; padding: 18px 16px 20px 20px">
<div style="display: flex; align-items: flex-start; gap: 14px"><span style="color: #ffd21f">${icon('M12 4L2.5 20h19ZM12 10v4M12 17v.5', 34)}</span><div style="flex: 1; min-width: 0"><h2 data-f="urgent" tabindex="-1" style="margin: 0; font-size: 1.563rem; line-height: 1.1; font-weight: 800">Is {{urgentName}} here?</h2><p style="margin: 6px 0 0; font-size: 1.125rem; line-height: 1.35; font-weight: 600">{{urgentFull}}'s parent says {{urgentName}} should be at training.</p><p style="margin: 6px 0 0; font-size: .938rem; line-height: 1.3; font-weight: 600">Sent 17:46. The academy has this alert too, and the parent can see that you opened it.</p></div></div>
<div style="display: flex; gap: 10px; margin-top: 16px"><button type="button" onClick="{{notHere}}" style="flex: 1; min-width: 0; min-height: 60px; padding: 6px 12px; border: 2px solid #ffffff; border-radius: 12px; background: transparent; color: #ffffff; font: inherit; font-size: 1.125rem; line-height: 1.15; font-weight: 700">Not here</button><button type="button" onClick="{{here}}" style="flex: 1; min-width: 0; min-height: 60px; padding: 6px 12px; border: 0; border-radius: 12px; background: #ffd21f; color: #17110c; font: inherit; font-size: 1.125rem; line-height: 1.15; font-weight: 700">{{urgentName}} is here</button></div>
</div></sc-if>
</main>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"stage":{"editor":"enum","options":["Not started","In progress","Complete"],"default":"${d.stage}"},"time":{"editor":"enum","options":["17:36","17:48"],"default":"${d.time}"},"connection":{"editor":"enum","options":["Offline","Syncing","Synced","Failed"],"default":"${d.connection}"},"squad":{"editor":"enum","options":["8","16","25"],"default":"${d.squad}"},"faces":{"editor":"boolean","default":${d.faces}},"outdoor":{"editor":"boolean","default":${d.outdoor}},"$preview":{"width":390,"height":844}}'>
${logic(d)}
</script>
</body>
</html>
`.replaceAll(' data-f="title-page"', '');

const base = { stage: 'Not started', time: '17:36', connection: 'Offline', squad: '16', faces: false, outdoor: false };
const boards = {
  'Register.dc.html': ['Register, start here', { ...base, remember: true }],
  'RegisterFaces.dc.html': ['Faces view, in progress', { ...base, stage: 'In progress', faces: true }],
  'RegisterComplete.dc.html': ['Complete, waiting for late players', { ...base, stage: 'Complete', time: '17:48', connection: 'Synced' }],
  'RegisterLarge.dc.html': ['Squad of 25, not sent', { ...base, stage: 'Complete', connection: 'Failed', squad: '25' }],
  'RegisterCorrect.dc.html': ['Correcting a player', { ...base, stage: 'Complete', time: '17:48', connection: 'Synced', pick: 3 }],
  'RegisterOutdoor.dc.html': ['Outdoor mode', { ...base, stage: 'In progress', outdoor: true }],
  'CoachAlert.dc.html': ['Urgent: a parent expects Dani', { ...base, stage: 'Complete', time: '17:48', connection: 'Synced', alert: true }],
  'CoachReply.dc.html': ['Parent explained the absence', { ...base, stage: 'Complete', time: '17:48', connection: 'Synced', pick: 3, reply: true }],
  'CoachJustified.dc.html': ['Justified absence', { ...base, stage: 'Complete', time: '17:48', connection: 'Synced', reply: true, justified: true }],
};
// Keep the live layout: only add the two new screens and widen the heading.
const index = JSON.parse(readFileSync(new URL('canvas.json', out), 'utf8'));
Object.entries(boards).forEach(([f, [title, d]], i) => {
  writeFileSync(new URL(f, out), page(title, d));
  index.boards[f] ??= { x: i * 470, y: 0, w: 390, h: 844, title, page: 'register', is_interactive: true };
  if (!index.order.includes(f)) index.order.push(f);
});
index.attachments ??= {};
index.notes.chosen.maxW = 2740;
writeFileSync(new URL('canvas.json', out), JSON.stringify(index, null, 2) + "\n");
