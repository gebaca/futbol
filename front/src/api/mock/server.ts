import { z } from 'zod';
import { registerSchema, type DemoStatus, type Explanation, type GuardianView, type NoticeKind, type Register, type RegisterUpdate } from '../schemas';
import { clockTimes, players, session } from './data';

// Stands in for the backend. It keeps its state in this browser, so a reload changes nothing.
const storageKey = 'academy-demo-server';
/** Arrivals and corrections wait, so Undo can stop a mistaken one. */
const waitMs = 30_000;

const stateSchema = registerSchema.omit({ session: true, players: true }).extend({ clock: z.string(), nextAlertId: z.number() });
type State = z.infer<typeof stateSchema>;

const fresh = (): State => ({
  clock: clockTimes.before,
  rev: 0,
  marks: Object.fromEntries(players.map((player) => [player.id, { status: 'unrecorded', at: clockTimes.before }])),
  notices: {},
  pending: {},
  explanations: {},
  alert: null,
  nextAlertId: Date.now(),
});

function load(): State {
  try {
    const saved = stateSchema.safeParse(JSON.parse(localStorage.getItem(storageKey) ?? 'null'));
    if (saved.success) return saved.data;
  } catch {
    // Unreadable or blocked storage: start again.
  }
  return fresh();
}

let state = load();

function store() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Storage is blocked or full: the demo still works until the page closes.
  }
}

function send(id: string, kind: NoticeKind, sentAt = state.clock) {
  const last = state.notices[id];
  const recordedAt = state.marks[id].at;
  state.notices[id] = {
    kind,
    sentAt,
    recordedAt,
    delayed: !last && sentAt > session.noticeAt && recordedAt < session.noticeAt,
    previous: last ? { kind: last.kind, sentAt: last.sentAt } : null,
  };
  delete state.pending[id];
}

/** Makes each parent's latest message match the register. */
function settle({ answered, sentAt }: { answered?: number; sentAt?: string } = {}) {
  for (const [id, { status }] of Object.entries(state.marks)) {
    const last = state.notices[id];
    const due = state.clock >= session.noticeAt;
    if (!last) {
      if (status === 'absent' && due) send(id, 'absent', sentAt);
    } else if (status === 'unrecorded' || status === 'justified' || status === last.kind) {
      delete state.pending[id];
    } else if (status === 'absent' || Number(id) === answered) {
      send(id, status);
    } else if (state.pending[id]?.kind !== status) {
      state.pending[id] = { kind: status, dueAt: Date.now() + waitMs };
    }
  }
}

function sendDue(all = false) {
  for (const [id, waiting] of Object.entries(state.pending)) {
    if (waiting && (all || waiting.dueAt <= Date.now())) send(id, waiting.kind);
  }
}

const register = (): Register => ({ session, players, rev: state.rev, marks: state.marks, notices: state.notices, pending: state.pending, explanations: state.explanations, alert: state.alert });

function guardian(playerId: number): GuardianView | null {
  const player = players.find((one) => one.id === playerId);
  if (!player) return null;
  return {
    session,
    player: { id: player.id, number: player.number, name: player.name },
    notice: state.notices[playerId] ?? null,
    justified: state.marks[playerId].status === 'justified',
    explanation: state.explanations[playerId] ?? null,
    alert: state.alert?.playerId === playerId ? state.alert : null,
  };
}

const demo = (): DemoStatus => ({ clock: state.clock, waiting: Object.values(state.pending).some(Boolean) });

function save(update: RegisterUpdate): Register {
  if (update.rev < state.rev) return register();
  state.rev = update.rev;
  state.marks = update.marks;
  const alert = state.alert;
  if (alert) {
    const { status } = state.marks[alert.playerId];
    const attended = status === 'present' || status === 'late';
    const step = attended ? 'here' : update.alert?.id === alert.id ? update.alert.step : alert.step;
    if (step !== alert.step) {
      alert.step = step;
      alert.openedAt ??= state.clock;
      alert.answeredAt = step === 'here' || step === 'missing' ? state.clock : null;
    }
  }
  settle({ answered: alert?.playerId });
  return register();
}

export function handle(method: string, path: string, body: unknown): { status: number; data: unknown } {
  sendDue();
  const [area, first, second, third] = path.split('/').filter(Boolean);
  const playerId = Number(second);
  let data: unknown = null;

  if (area === 'sessions' && Number(first) === session.id && second === 'register') data = method === 'put' ? save(body as RegisterUpdate) : register();
  else if (area === 'guardian' && guardian(playerId)) {
    const absent = state.notices[playerId]?.kind === 'absent';
    if (method === 'post' && third === 'alert' && absent && (!state.alert || state.alert.step === 'here')) {
      state.alert = { id: state.nextAlertId++, playerId, step: 'sent', sentAt: state.clock, openedAt: null, answeredAt: null };
    } else if (method === 'delete' && third === 'alert' && state.alert?.playerId === playerId) {
      state.alert = null;
    } else if (method === 'post' && third === 'explanation' && absent) {
      state.explanations[playerId] = body as Explanation;
    }
    data = guardian(playerId);
  } else if (area === 'demo') {
    if (first === 'clock' && state.clock < session.noticeAt) {
      state.clock = clockTimes.after;
      settle({ sentAt: session.noticeAt });
    } else if (first === 'skip-wait') sendDue(true);
    else if (first === 'reset') state = fresh();
    data = demo();
  }

  store();
  return data ? { status: 200, data: structuredClone(data) } : { status: 404, data: { detail: 'Not found' } };
}
