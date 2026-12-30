// Builds the parent message screens. Styles come from the design system files.
import { readFileSync, writeFileSync } from 'node:fs';
const out = new URL('./project/', import.meta.url), ds = new URL('../design-system/project/', import.meta.url);
const T = JSON.parse(readFileSync(new URL('tokens.json', ds), 'utf8'));
const val = (x) => x.replace(/^\{(.+)\}$/, 'var(--$1)');
const css = `:root{${T.color.tokens.map((c) => `--${c.name}:${val(c.value.pitch)}`).join(';')};--font-sans:${T.type.families.sans};${['spacing', 'radius', 'size', 'stroke'].flatMap((k) => T[k].tokens).map((x) => `--${x.name}:${x.value}`).join(';')}}
${T.type.groups.flatMap((g) => g.styles).map((s) => `.${s.name}{font-family:var(--font-sans);font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight}}`).join('\n')}
${readFileSync(new URL('components/bundle.css', ds), 'utf8')}`;

const logic = (d) => `class Component extends DCLogic {
  state = { screen: null, event: null, coach: null, reason: ${d.reason ? `'${d.reason}'` : 'null'}, note: '', file: false, expl: null, asked: ${!!d.asked}, calling: false, error: false, say: '' };
  get(k, f) { return this.state[k] ?? this.props[k] ?? f; }
  componentDidUpdate(prev) {
    const p = this.props;
    if (prev.screen !== p.screen || prev.event !== p.event || prev.coach !== p.coach || prev.explanation !== p.explanation) { this.stop(); this.setState({ screen: null, event: null, coach: null, calling: false, error: false, expl: null, asked: p.screen === 'Should be there' }); return; }
    if (this.file) { this.file = false; const el = document.querySelector('[data-f=file]'); if (el) el.focus(); }
    if (this.wrong) { this.wrong = false; const el = document.querySelector('[data-f=error]'); if (el) el.focus(); }
    if (this.move) { this.move = false; const el = document.querySelector('[data-f=title]'); if (el) el.focus(); }
  }
  componentWillUnmount() { this.stop(); clearTimeout(this.c); }
  stop() { clearTimeout(this.t); clearTimeout(this.x); }
  go(screen, more) { this.move = true; this.setState({ screen, calling: false, error: false, ...more }); }
  renderVals() {
    const s = this.state, screen = this.get('screen', '${d.screen}'), event = this.get('event', '${d.event}'), coach = this.get('coach', '${d.coach}'), expl = s.expl ?? this.props.explanation ?? '${d.explanation}', reason = s.reason ?? 'Ill';
    const e = {
      'Absent': { status: 'absent', time: '17:45', lock: 'Dani is marked absent', where: 'Under-12 Blue, 17:45', title: 'Dani is marked absent', text: 'The coach took the register and Dani was not there.', facts: [['Training', '17:30 to 19:00'], ['Marked absent', '17:36'], ['Sent to you', '17:45']] },
      'Arrived': { status: 'late', time: '17:48', lock: 'Dani has arrived', where: 'Under-12 Blue, 17:48', title: 'Dani has arrived', text: 'Dani is at training now. You don\\'t need to do anything.', facts: [['Training', '17:30 to 19:00'], ['Arrived', '17:48'], ['Earlier message', 'Absent, 17:45']] },
      'Correction': { status: 'present', time: '17:48', lock: 'Correction: Dani is at training', where: 'Under-12 Blue, 17:48', title: 'Correction: Dani is at training', text: 'Dani was marked absent by mistake. We\\'re sorry for the worry.', facts: [['Training', '17:30 to 19:00'], ['Corrected', '17:48'], ['Earlier message', 'Absent, 17:45. This was wrong']] },
      'Sent late': { status: 'absent', time: '19:10', lock: 'Dani was marked absent today', where: 'Under-12 Blue, 17:30 session', title: 'Dani was marked absent today', text: 'This message is late because the coach\\'s phone had no connection.', facts: [['Training', '17:30 to 19:00'], ['Marked absent', '17:36'], ['Sent to you', '19:10']] } }[event];
    const icons = { absent: 'M6 6l12 12M18 6L6 18', late: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2', present: 'M5 12.5l4.5 4.5L19 7.5' };
    const help = {
      'Not seen yet': { title: 'Coach and academy alerted', text: 'Sent at 17:46. The coach has not opened it yet. You can call now.', icon: icons.late },
      'Seen': { title: 'The coach has opened your alert', text: 'Opened at 17:47. You will see the answer here as soon as the coach replies.', icon: icons.present },
      'Not here': { title: 'The coach can\\'t find Dani', text: 'The coach checked at 17:48 and Dani is not at training. Call the academy now.', icon: icons.absent },
      'Found': { title: 'The coach has found Dani', text: 'Confirmed at 17:48. Dani is at training, and the register has been corrected.', icon: icons.present },
      'Offline': { title: 'Call the academy now', text: 'The coach\\'s phone has no connection, so the coach may not see your alert. The academy has it.', icon: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5' } }[coach];
    const found = coach === 'Found', sent = expl !== 'None', accepted = expl === 'Accepted';
    const absent = e.status === 'absent', late = event === 'Sent late';
    return { ...e, facts: e.facts.map(([k, v]) => ({ k, v })), icon: icons[e.status], help, say: s.say,
      isLock: screen === 'Lock screen', isApp: screen !== 'Lock screen', isMessage: screen === 'Message', isExplain: screen === 'Explain', isHelp: screen === 'Should be there',
      actions: screen === 'Message' && absent, canAlert: !late, canCall: late, asking: !sent, canExplain: !accepted, alertStyle: accepted ? 'outline' : 'strong', found, waiting: !found, cardBg: found ? 'var(--pitch-ground)' : 'var(--attention)', cardInk: found ? 'var(--pitch-ink)' : 'var(--on-attention)',
      seeCorrection: () => this.go('Message', { event: 'Correction', asked: false }),
      question: late ? "Did you know Dani wasn't at training?" : 'Did you expect this?',
      explained: sent && absent, explainText: sent ? 'Change explanation' : 'Explain absence', reasonText: accepted ? 'Accepted as justified' : 'You explained: ' + reason, reasonNote: accepted ? 'You explained: ' + reason : 'Sent to academy staff',
      asked: s.asked && screen === 'Message' && absent && !late, alertText: s.asked ? 'See your alert' : 'Dani should be there',
      open: () => this.go('Message'), explain: () => this.go('Explain'),
      back: () => this.go(screen === 'Message' ? 'Lock screen' : 'Message'), backText: screen === 'Message' ? 'Back to messages' : 'Back to the message',
      alert: () => {
        const first = !s.asked; this.go('Should be there', { asked: true, coach: first ? 'Not seen yet' : coach, say: '' });
        if (first) { this.stop(); this.t = setTimeout(() => { this.setState({ coach: 'Seen', say: 'The coach has opened your alert' }); this.t = setTimeout(() => this.setState({ coach: 'Found', say: 'The coach has found Dani. Dani is at training.' }), 5000); }, 5000); } },
      cancel: () => { this.stop(); this.go('Message', { asked: false, coach: null, say: 'Alert cancelled. The coach and academy have been told.' }); },
      call: () => { this.setState({ calling: true, say: 'Calling the academy' }); clearTimeout(this.c); this.c = setTimeout(() => this.setState({ calling: false }), 4000); }, callText: s.calling ? 'Calling the academy…' : 'Call the academy',
      reasons: ['Ill', 'Family', 'School', 'Other'].map((r) => ({ r, on: s.reason === r, bg: s.reason === r ? 'var(--ink)' : 'var(--surface)', fg: s.reason === r ? 'var(--surface)' : 'var(--ink)', pick: () => this.setState({ reason: r, error: false }) })),
      note: s.note, setNote: (ev) => this.setState({ note: ev.target.value }), file: s.file, noFile: !s.file, toggleFile: () => { this.file = true; this.setState({ file: !s.file, say: s.file ? 'File removed' : 'File added' }); },
      error: s.error, send: () => { if (!s.reason) { this.wrong = true; this.setState({ error: true }); } else { this.go('Message', { expl: 'Sent', say: 'Explanation sent' }); clearTimeout(this.x); this.x = setTimeout(() => this.setState({ expl: 'Accepted', say: 'The coach accepted your explanation' }), 6000); } } };
  }
}`;

const icon = (d, size, w = 2.4) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex: none"><path d="${d}"></path></svg>`;
const shirt = (w) => `<svg aria-hidden="true" class="ac-badge" data-status="{{status}}" viewBox="0 0 78 74" width="${w}" style="flex: none; font-family: var(--font-sans)"><path class="ac-shirt" d="M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z"></path><text class="ac-s-ink" x="39" y="44" text-anchor="middle" font-size="25" font-weight="800">4</text><g transform="translate(30.500 48) scale(.7)"><path class="ac-s-mark" d="{{icon}}" stroke-width="3.400"></path></g></svg>`;
const when = (k, on, html) => `<sc-if value="{{${k}}}" hint-placeholder-val="{{${on}}}">${html}</sc-if>`;
const phone = 'M6 3h4l2 5-2.500 1.500a11 11 0 0 0 5 5L16 12l5 2v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z';
const btn = (variant, on, text, extra = '') => `<button type="button" class="ac-button type-action" data-variant="${variant}" data-size="action" onClick="{{${on}}}" style="width: 100%">${extra}<span>${text}</span></button>`;
const foot = (html) => `<div style="flex: none; border-top: var(--border-sheet) solid var(--ink); background: var(--surface); padding: var(--space-14) var(--space-16) var(--space-20); display: flex; flex-direction: column; gap: var(--space-10)">${html}</div>`;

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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@400;600;700;800&amp;display=swap">
<style>
${css}
body{margin:0}h1:focus,h2:focus,p:focus{outline:none}
.note:focus-visible,.card:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
</style>
</helmet>
<main style="width: 390px; height: 844px; box-sizing: border-box; overflow-x: hidden; overflow-y: auto; position: relative; display: flex; flex-direction: column; font-family: var(--font-sans); font-variant-numeric: tabular-nums; background: var(--surface); color: var(--ink)">
<div role="status" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap">{{say}}</div>
${when('isLock', d.screen === 'Lock screen', `<div style="flex: 1; box-sizing: border-box; padding: 84px 12px 24px; background: #1c2220; color: #ffffff; display: flex; flex-direction: column">
<h1 data-f="title" tabindex="-1" class="type-body" style="margin: 0; text-align: center; font-family: system-ui, sans-serif">Tuesday 14 April</h1><div style="text-align: center; font-family: system-ui, sans-serif; font-size: min(5rem, 110px); line-height: 1.1; font-weight: 600; margin-bottom: 44px">{{time}}</div>
<button type="button" class="card" onClick="{{open}}" style="border: 0; border-radius: 22px; padding: 14px; background: #f1f4f2; color: #17201b; display: flex; align-items: flex-start; gap: 12px; text-align: left; font-family: system-ui, sans-serif; cursor: pointer">
<span style="flex: none; width: 44px; height: 44px; border-radius: 11px; background: var(--pitch-green); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" viewBox="0 0 78 74" width="30"><path d="M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z" fill="#ffffff"></path></svg></span>
<span style="flex: 1; min-width: 0"><span style="display: flex; gap: 8px; font-size: .875rem; line-height: 1.4"><span style="flex: 1">Vallverd Academy</span><span>now</span></span><span style="display: block; font-size: 1.063rem; line-height: 1.3; font-weight: 700">{{lock}}</span><span style="display: block; font-size: 1rem; line-height: 1.35">{{where}}</span></span></button></div>`)}
${when('isApp', d.screen !== 'Lock screen', `<div class="ac-header" style="flex: none; border-bottom: var(--border-control) solid var(--surface-selected)"><button type="button" class="ac-icon-button" data-plain="" aria-label="{{backText}}" onClick="{{back}}">${icon('M15 5l-7 7 7 7', 26)}</button><div class="ac-grow"><div class="type-screen-title">Dani</div><div class="type-body">Under-12 Blue</div></div></div>`)}
${when('isMessage', d.screen === 'Message', `<div style="flex: 1 0 auto">
<div style="background: var(--pitch-ground); color: var(--pitch-ink); padding: var(--space-20); display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12) var(--space-16)">${shirt(104)}<h1 data-f="title" tabindex="-1" class="type-panel-title" style="flex: 1 1 9rem; min-width: 0; margin: 0; font-size: 1.75rem; text-wrap: balance">{{title}}</h1></div>
<div style="padding: var(--space-16) var(--space-20) var(--space-20)">
<div class="type-detail" style="display: inline-flex; align-items: center; gap: var(--space-6); padding: var(--space-4) var(--space-10); border-radius: var(--radius-control); background: var(--surface-selected)">${icon('M6 10a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20.500h4', 18, 2.2)}Automated notice</div>
<p class="type-choice" style="margin: var(--space-14) 0; font-weight: 600; line-height: 1.35">{{text}}</p>
<dl style="margin: 0"><sc-for list="{{facts}}" as="f" hint-placeholder-count="3"><div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 var(--space-12); padding: var(--space-8) 0; border-top: 1px solid var(--surface-selected)"><dt class="type-body">{{f.k}}</dt><dd class="type-control" style="margin: 0">{{f.v}}</dd></div></sc-for></dl>
<p class="type-detail" style="margin: var(--space-14) 0 0">Sent automatically by Vallverd Academy</p>
${when('explained', false, `<div style="margin-top: var(--space-16); padding: var(--space-12) var(--space-14); border: var(--border-control) solid var(--ink); border-radius: var(--radius-control)"><div class="type-control">{{reasonText}}</div><div class="type-detail">{{reasonNote}}</div></div>`)}
</div></div>`)}
${when('actions', d.screen === 'Message', foot(`${when('asking', true, '<h2 class="type-prompt" style="margin: 0 0 0 var(--space-4)">{{question}}</h2>')}${when('canExplain', true, btn('outline', 'explain', '{{explainText}}'))}${when('canAlert', true, btn('{{alertStyle}}', 'alert', '{{alertText}}'))}${when('canCall', false, btn('strong', 'call', '{{callText}}', icon(phone, 22)))}`))}
${when('isExplain', d.screen === 'Explain', `<div style="flex: 1 0 auto; padding: var(--space-20)">
<h1 data-f="title" tabindex="-1" class="type-panel-title" style="margin: 0 0 var(--space-14)">Why isn't Dani at training?</h1>
${when('error', false, `<p id="reason-error" data-f="error" tabindex="-1" class="type-control" style="margin: 0 0 var(--space-10); display: flex; gap: var(--space-8)">${icon('M12 4L2.5 20h19ZM12 10v4M12 17v.5', 22)}Choose a reason first</p>`)}
<div role="group" aria-label="Reason" aria-describedby="reason-error" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr)); gap: var(--space-10)"><sc-for list="{{reasons}}" as="r" hint-placeholder-count="4"><button type="button" class="ac-button type-action" data-variant="outline" data-size="action" aria-pressed="{{r.on}}" onClick="{{r.pick}}" style="background: {{r.bg}}; color: {{r.fg}}"><span>{{r.r}}</span></button></sc-for></div>
<label for="note" class="type-prompt" style="display: block; margin: var(--space-20) 0 var(--space-4)">Add a note (optional)</label>
<p id="hint" class="type-detail" style="margin: 0 0 var(--space-8)">You don't need to share medical details.</p>
<textarea id="note" class="note type-body" aria-describedby="hint" value="{{note}}" onChange="{{setNote}}" rows="4" style="display: block; width: 100%; box-sizing: border-box; padding: var(--space-12) var(--space-14); border: var(--border-control) solid var(--ink); border-radius: var(--radius-control); background: var(--surface); color: var(--ink); resize: vertical"></textarea>
<div style="margin-top: var(--space-16)">${when('noFile', true, `<button type="button" data-f="file" class="ac-button type-control" data-variant="outline" onClick="{{toggleFile}}">${icon('M12 5v14M5 12h14', 22)}<span>Add a photo or PDF</span></button><p class="type-detail" style="margin: var(--space-6) 0 0">Optional, up to 5 MB</p>`)}${when('file', false, `<div style="display: flex; align-items: center; gap: var(--space-12)"><span class="ac-grow type-control">note.jpg, 1.2 MB</span><button type="button" data-f="file" class="ac-button type-control" data-variant="outline" aria-label="Remove note.jpg" onClick="{{toggleFile}}"><span>Remove</span></button></div>`)}</div>
</div>${foot(`<p class="type-detail" style="margin: 0 0 0 var(--space-4)">Only academy staff can see this.</p>${btn('strong', 'send', 'Send explanation')}`)}`)}
${when('isHelp', d.screen === 'Should be there', `<div style="flex: 1 0 auto; padding: var(--space-20)">
<div class="type-detail">You said: Dani should be there</div>
<div style="margin-top: var(--space-16); padding: var(--space-20) var(--space-16); background: {{cardBg}}; color: {{cardInk}}; display: flex; gap: var(--space-14)">${icon('{{help.icon}}', 34, 2.6)}<div class="ac-grow"><h1 data-f="title" tabindex="-1" class="type-panel-title" style="margin: 0 0 var(--space-6)">{{help.title}}</h1><p class="type-choice" style="margin: 0; font-weight: 600; line-height: 1.35">{{help.text}}</p></div></div>
${when('waiting', true, '<p class="type-body" style="margin: var(--space-20) 0 0">If you think Dani is in danger, call the emergency services first.</p>')}
</div>${foot(`${when('found', false, btn('strong', 'seeCorrection', 'See the correction') + btn('outline', 'call', '{{callText}}', icon(phone, 22)))}${when('waiting', true, btn('strong', 'call', '{{callText}}', icon(phone, 22)) + btn('outline', 'cancel', 'Dani is safe, cancel alert'))}`)}`)}
</main>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"screen":{"editor":"enum","options":["Lock screen","Message","Explain","Should be there"],"default":"${d.screen}"},"event":{"editor":"enum","options":["Absent","Arrived","Correction","Sent late"],"default":"${d.event}"},"coach":{"editor":"enum","options":["Not seen yet","Seen","Not here","Found","Offline"],"default":"${d.coach}"},"explanation":{"editor":"enum","options":["None","Sent","Accepted"],"default":"${d.explanation}"},"$preview":{"width":390,"height":844}}'>
${logic(d)}
</script>
</body>
</html>
`;
const base = { screen: 'Message', event: 'Absent', coach: 'Not seen yet', explanation: 'None' };
const boards = {
  ParentLock: ['Lock screen, start here', { ...base, screen: 'Lock screen' }],
  ParentAbsent: ['Absent', base],
  ParentExplain: ['Explain absence', { ...base, screen: 'Explain', reason: 'Ill' }],
  ParentHelp: ['Dani should be there', { ...base, screen: 'Should be there', asked: true }],
  ParentArrived: ['Arrived late', { ...base, event: 'Arrived' }],
  ParentCorrection: ['Correction', { ...base, event: 'Correction' }],
  ParentLate: ['Absent, sent late', { ...base, event: 'Sent late' }],
  ParentFound: ['The coach has found Dani', { ...base, screen: 'Should be there', coach: 'Found', asked: true }],
};
const index = JSON.parse(readFileSync(new URL('canvas.json', out), 'utf8'));
const add = (f, title, x, y) => { index.boards[f] ??= { x, y, w: 390, h: 844, title, page: 'messages', is_interactive: true }; if (!index.order.includes(f)) index.order.push(f); };
Object.entries(boards).forEach(([n, [title, d]], i) => { writeFileSync(new URL(n + '.dc.html', out), page(title, d)); add(n + '.dc.html', title, i * 470, 0); });
[['CoachAlert', 'Urgent: a parent expects Dani'], ['CoachReply', 'Parent explained the absence'], ['CoachJustified', 'Justified absence']].forEach(([n, title], i) => add(n + '.dc.html', title, i * 470, 1264));
if (!index.pages.some((p) => p.id === 'messages')) index.pages.push({ id: 'messages', name: 'Parent messages' });
index.notes.parent ??= { kind: 'title1', maxW: 3210, page: 'messages', text: 'What the parent sees', w: 240, x: 0, y: -260 };
index.notes.parent.maxW = 3680;
index.notes.coach ??= { kind: 'title1', maxW: 1330, page: 'messages', text: 'What the coach sees', w: 240, x: 0, y: 1004 };
index.launch = { page: 'messages', view: 'canvas' };
writeFileSync(new URL('canvas.json', out), JSON.stringify(index, null, 2) + '\n');
