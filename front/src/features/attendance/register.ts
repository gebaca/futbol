import type { Status } from '../../components/types';
import type { Alert, Mark, Marks, Player, Register, RegisterUpdate } from '../../api/schemas';

interface Step {
  marks: Marks;
  alert: RegisterUpdate['alert'];
  label: string;
}

/** What the coach's phone holds. It is saved here first, then sent. */
export interface LocalRegister extends RegisterUpdate {
  history: Step[];
  online: boolean;
}

const verbs: Record<Status, string> = { unrecorded: 'cleared', present: 'present', absent: 'absent', late: 'late', justified: 'justified' };

export const firstName = (name: string) => name.split(' ')[0];

function change(local: LocalRegister, label: string, marks: Marks, alert = local.alert): LocalRegister {
  return { ...local, rev: local.rev + 1, marks, alert, history: [...local.history, { marks: local.marks, alert: local.alert, label }] };
}

export function setStatus(local: LocalRegister, player: Player, status: Status, at: string, alert: Alert | null): LocalRegister {
  const marks = { ...local.marks, [player.id]: { status, at } };
  const answers = alert?.playerId === player.id && alert.step !== 'here' && (status === 'present' || status === 'late');
  return change(local, `${firstName(player.name)} ${verbs[status]}`, marks, answers ? { id: alert.id, step: 'here' } : local.alert);
}

export function fillPresent(local: LocalRegister, at: string): LocalRegister {
  const left = Object.values(local.marks).filter((mark) => mark.status === 'unrecorded').length;
  const marks = Object.fromEntries(Object.entries(local.marks).map(([id, mark]): [string, Mark] => [id, mark.status === 'unrecorded' ? { status: 'present', at } : mark]));
  return change(local, `${left} present`, marks);
}

export function answerNotHere(local: LocalRegister, player: Player, alert: Alert): LocalRegister {
  return change(local, `${firstName(player.name)} not here`, local.marks, { id: alert.id, step: 'missing' });
}

/** Opening an alert can't be undone: the parent has already been told. */
export function openAlert(local: LocalRegister, alert: Alert): LocalRegister {
  return { ...local, rev: local.rev + 1, alert: { id: alert.id, step: 'opened' } };
}

export function undo(local: LocalRegister): LocalRegister {
  const last = local.history.at(-1);
  if (!last) return local;
  return { ...local, rev: local.rev + 1, marks: last.marks, alert: last.alert, history: local.history.slice(0, -1) };
}

/** The alert as this phone knows it, including an answer not sent yet. */
export function currentAlert(local: LocalRegister, server: Alert | null): Alert | null {
  if (!server) return null;
  return local.alert?.id === server.id ? { ...server, step: local.alert.step } : server;
}

/** First name, plus an initial or the surname when two players share it. */
export function shortName(player: Player, squad: Player[]): string {
  const [first, last] = player.name.split(' ');
  const same = squad.filter((other) => firstName(other.name) === first);
  if (same.length === 1) return first;
  return same.filter((other) => other.name.split(' ')[1][0] === last[0]).length > 1 ? player.name : `${first} ${last[0]}.`;
}

/** What has happened with the parent, in one line. It never says "told" before the message has gone. */
export function parentStatus(player: Player, mark: Mark, server: Register, clock: string, online: boolean): string {
  const notice = server.notices[player.id];
  const told = notice?.kind === mark.status;
  const waiting = server.pending[player.id]?.kind === mark.status;
  switch (mark.status) {
    case 'absent':
      if (server.explanations[player.id]) return 'Parent has explained';
      if (told) return `Parent told${notice.previous ? ' again' : ''} at ${notice.sentAt}`;
      if (clock < server.session.noticeAt) return `Parent message at ${server.session.noticeAt}`;
      return online ? 'Sending message…' : 'Message waiting for connection';
    case 'late': {
      const arrived = `Arrived ${mark.at}`;
      if (!notice) return `${arrived}, no message needed`;
      if (told) return `${arrived}, parent told`;
      return `${arrived}, ${!online ? 'message waiting' : waiting ? 'parent told in 30 seconds' : 'sending message…'}`;
    }
    case 'present':
      if (told) return 'Marked present, correction sent';
      return `Marked present, ${!online ? 'correction waiting' : waiting ? 'correction in 30 seconds' : 'sending correction…'}`;
    case 'justified':
      return 'Explained by parent';
    default:
      return 'Not recorded';
  }
}

/** What each choice will tell the parent, shown before the coach picks it. */
export function choiceDetail(status: Status, current: Status, told: boolean, answering: boolean, clock: string, noticeAt: string, online: boolean): string {
  if (status === 'justified' || (status === 'absent' && current === 'justified')) return 'No new message to the parent';
  if (status === 'absent') {
    if (clock < noticeAt) return `Parent message at ${noticeAt}`;
    return online ? 'Tells the parent now' : 'Tells the parent once online';
  }
  if (!told) return 'No message to the parent';
  const when = !online ? ' once online' : answering ? ' now' : '';
  return status === 'late' ? `Tells the parent${when} they arrived at ${clock}` : `Sends the parent a correction${when}`;
}
