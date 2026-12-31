import { useEffect, useRef, useState } from 'react';
import { Button, Fade, Icon, ParentMessage, ScreenHeader, Toast } from '../../components';
import { tr } from '../../lang';
import type { ToastMessage } from '../../components/Toast';
import type { IconName } from '../../components/Icon';
import type { Alert, Explanation, GuardianView, Notice, NoticeKind } from '../../api/schemas';
import { ExplainForm } from './ExplainForm';
import { useGuardianActions } from './queries';
import { firstName, reasonWords } from './register';

const kindWords: Record<NoticeKind, string> = { absent: tr('Absent', 'Ausente'), late: tr('Late', 'Tarde'), present: tr('Present', 'Presente') };

function describe(name: string, notice: Notice, view: GuardianView): { title: string; text: string; facts: [string, string][] } {
  const { session } = view;
  const training: [string, string] = [tr('Training', 'Entrenamiento'), tr(`${session.start} to ${session.end}`, `De ${session.start} a ${session.end}`)];
  const earlier = (wrong: boolean): [string, string][] => (notice.previous ? [[tr('Earlier message', 'Mensaje anterior'), `${kindWords[notice.previous.kind]}, ${notice.previous.sentAt}${wrong ? tr('. This was wrong', '. Era un error') : ''}`]] : []);
  if (notice.kind === 'late') return { title: tr(`${name} has arrived`, `${name} ha llegado`), text: tr(`${name} is at training now. You don't need to do anything.`, `${name} ya está en el entrenamiento. No hace falta que hagas nada.`), facts: [training, [tr('Arrived', 'Llegada'), notice.recordedAt], ...earlier(false)] };
  if (notice.kind === 'present') {
    const before = notice.previous?.kind === 'late' ? tr('late', 'su retraso') : tr('absent', 'su ausencia');
    return { title: tr(`Correction: ${name} is at training`, `Corrección: ${name} está en el entrenamiento`), text: tr(`${name} was marked ${before} by mistake. We're sorry for the worry.`, `Se marcó ${before} por error. Sentimos el susto.`), facts: [training, [tr('Corrected', 'Corregido'), notice.sentAt], ...earlier(true)] };
  }
  const text = notice.delayed ? tr("This message is late because the coach's phone had no connection.", 'Este mensaje llega tarde porque el móvil del entrenador no tenía conexión.')
    : notice.previous ? tr(`The coach corrected the register. ${name} is not at training.`, `El entrenador ha corregido la lista. ${name} no está en el entrenamiento.`)
    : tr(`The coach took the register and ${name} was not there.`, `El entrenador ha pasado lista y ${name} no estaba.`);
  return { title: tr(`${name} is marked absent`, `${name} consta como ausente`), text, facts: [training, [tr('Marked absent', 'Ausencia marcada'), notice.recordedAt], [tr('Sent to you', 'Enviado'), notice.sentAt], ...earlier(true)] };
}

const alertText = (name: string, alert: Alert): { title: string; text: string; icon: IconName } =>
  ({
    sent: { title: tr('Coach and academy alerted', 'Entrenador y academia avisados'), text: tr(`Sent at ${alert.sentAt}. The coach has not opened it yet. You can call now.`, `Enviada a las ${alert.sentAt}. El entrenador aún no la ha abierto. Puedes llamar ya.`), icon: 'late' as const },
    opened: { title: tr('The coach has opened your alert', 'El entrenador ha abierto tu alerta'), text: tr(`Opened at ${alert.openedAt}. You will see the answer here as soon as the coach replies.`, `Abierta a las ${alert.openedAt}. Verás aquí la respuesta en cuanto el entrenador conteste.`), icon: 'present' as const },
    missing: { title: tr(`The coach can't find ${name}`, `El entrenador no encuentra a ${name}`), text: tr(`The coach checked at ${alert.answeredAt} and ${name} is not at training. Call the academy now.`, `El entrenador lo ha comprobado a las ${alert.answeredAt} y ${name} no está en el entrenamiento. Llama ya a la academia.`), icon: 'absent' as const },
    here: { title: tr(`The coach has found ${name}`, `El entrenador ha encontrado a ${name}`), text: tr(`Confirmed at ${alert.answeredAt}. ${name} is at training, and the register has been corrected.`, `Confirmado a las ${alert.answeredAt}. ${name} está en el entrenamiento y la lista se ha corregido.`), icon: 'present' as const },
  })[alert.step];

export function ParentPhone({ view, clock }: { view: GuardianView; clock: string }) {
  const [screen, setScreen] = useState<'lock' | 'message' | 'explain' | 'alert'>('lock');
  const [calling, setCalling] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [draft, setDraft] = useState<Explanation | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const actions = useGuardianActions(view.player.id);

  const { notice, alert, explanation, justified, session, player } = view;
  const name = firstName(player.name);
  const shouldBeThere = tr(`${name} should be there`, `${name} tendría que estar ahí`);
  const explained = ({ reason }: Explanation) => `${tr('You explained', 'Has explicado')}: ${reasonWords[reason] ?? reason}`;
  const go = (next: typeof screen) => {
    moved.current = true;
    setScreen(next);
  };
  const call = () => {
    setCalling(true);
    setToast((last) => ({ id: (last?.id ?? 0) + 1, text: tr('Calling the academy. This demo calls nobody.', 'Llamando a la academia. Esta demo no llama a nadie.'), icon: 'phone' }));
    setTimeout(() => setCalling(false), 4000);
  };
  const callButton = (variant: 'strong' | 'outline') => <Button variant={variant} size="action" icon="phone" onClick={call}>{calling ? tr('Calling the academy…', 'Llamando a la academia…') : tr('Call the academy', 'Llamar a la academia')}</Button>;

  const message = notice && describe(name, notice, view);
  const absent = notice?.kind === 'absent';
  const shown = !notice ? 'lock' : screen === 'alert' && !alert ? 'message' : screen === 'explain' && !absent ? 'message' : screen;
  const help = alert && alertText(name, alert);
  const found = alert?.step === 'here';
  // With no connection a request waits instead of failing. Either way, nothing has been sent.
  const unsent = (action: { isError: boolean; isPaused: boolean }) => action.isError || action.isPaused;
  const problem = (text: string) => <p role="alert" className="ac-fade type-control flex items-center gap-2"><Icon name="failed" /><span className="flex-1">{text}</span></p>;
  const sendAlert = () => {
    if (!actions.alert.isPending) actions.alert.mutate(undefined, { onSuccess: () => go('alert') });
  };

  // Follow the parent to the new screen, but never pull focus away from the coach's phone.
  useEffect(() => {
    if (moved.current) container.current?.querySelector<HTMLElement>('[data-focus="title"]')?.focus({ preventScroll: true });
    moved.current = false;
  }, [shown]);

  return (
    <div ref={container} className="flex h-full flex-col overflow-y-auto bg-surface text-ink">
      <Toast message={toast} />
      <div role="status" className="sr-only">{calling ? tr('Calling the academy. This demo calls nobody.', 'Llamando a la academia. Esta demo no llama a nadie.') : shown === 'alert' ? help?.title : message?.title}</div>

      {shown === 'lock' && (
        <div className="ac-fade flex flex-1 flex-col bg-[#1c2220] px-3 pt-20 pb-6 font-[system-ui] text-white">
          <h3 tabIndex={-1} data-focus="title" className="text-center text-base">{tr('Tuesday 14 April', 'Martes, 14 de abril')}</h3>
          <div className="mb-11 text-center text-7xl leading-tight font-semibold"><Fade>{clock}</Fade></div>
          {message && notice ? (
            <button key={`${notice.kind} ${notice.sentAt}`} type="button" onClick={() => go('message')} className="ac-notification ac-drop flex cursor-pointer items-start gap-3 rounded-[22px] bg-[#f1f4f2] p-3.5 text-left text-[#17201b]">
              <span className="flex size-11 flex-none items-center justify-center rounded-[11px] bg-pitch-green text-white"><Icon name="bell" size={26} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm">{session.academy}</span>
                <span className="block text-[1.063rem] leading-snug font-bold">{message.title}</span>
                <span className="block">{session.team}, {notice.sentAt}</span>
              </span>
            </button>
          ) : (
            <p className="text-center">{tr('No new messages', 'No hay mensajes nuevos')}</p>
          )}
        </div>
      )}

      {shown !== 'lock' && (
        <div className="ac-fade flex-none border-b-2 border-surface-selected">
          <ScreenHeader title={name} detail={session.team} backLabel={shown === 'message' ? tr('Back to messages', 'Volver a los mensajes') : tr('Back to the message', 'Volver al mensaje')} onBack={() => go(shown === 'message' ? 'lock' : 'message')} />
        </div>
      )}

      {shown === 'message' && message && notice && (
        <ParentMessage
          status={notice.kind}
          number={player.number}
          title={message.title}
          text={message.text}
          facts={message.facts}
          academy={session.academy}
          focusKey="title"
          question={absent && !explanation && !alert ? tr('Did you expect this?', '¿Lo esperabas?') : undefined}
          note={absent && explanation && (
            <div className="mt-4 rounded-xl border-2 border-ink px-3.5 py-3">
              <div className="type-control"><Fade>{justified ? tr('Accepted as justified', 'Aceptada como justificada') : explained(explanation)}</Fade></div>
              <div className="type-detail">{justified ? explained(explanation) : tr('Sent to academy staff', 'Enviado al personal de la academia')}</div>
            </div>
          )}
        >
          {absent && (
            <>
              {!alert && unsent(actions.alert) && (
                <>
                  {problem(tr("Your alert hasn't been sent. Try again, or call the academy now.", 'Tu alerta no se ha enviado. Inténtalo de nuevo o llama ya a la academia.'))}
                  {callButton('outline')}
                </>
              )}
              {!justified && <Button size="action" onClick={() => go('explain')}>{explanation ? tr('Change explanation', 'Cambiar la explicación') : tr('Explain absence', 'Explicar la ausencia')}</Button>}
              <Button variant={justified ? 'outline' : 'strong'} size="action" onClick={() => {
                if (!alert || found) sendAlert();
                else go('alert');
              }}>{alert && !found ? tr('See your alert', 'Ver tu alerta') : actions.alert.isPending && !actions.alert.isPaused ? tr('Sending…', 'Enviando…') : shouldBeThere}</Button>
            </>
          )}
        </ParentMessage>
      )}

      {shown === 'explain' && <ExplainForm firstName={name} initial={draft ?? explanation} sending={actions.explain.isPending} failed={unsent(actions.explain)} onDraft={setDraft} onSend={(value) => actions.explain.mutate(value, { onSuccess: () => { setDraft(null); go('message'); } })} />}

      {shown === 'alert' && help && (
        <>
          <div className="flex-1 p-5">
            <p className="ac-fade type-detail">{tr('You said', 'Has dicho')}: {shouldBeThere}</p>
            <div key={alert.step === 'opened' ? 'sent' : alert.step} className={`ac-drop mt-4 flex gap-3.5 px-4 py-5 ${found ? 'bg-pitch-ground text-pitch-ink' : 'bg-attention text-on-attention'}`}>
              <Icon name={help.icon} size={34} weight={2.6} />
              <div className="min-w-0 flex-1">
                <h3 tabIndex={-1} data-focus="title" className="type-panel-title mb-1.5"><Fade>{help.title}</Fade></h3>
                <p className="type-message-text"><Fade>{help.text}</Fade></p>
              </div>
            </div>
            {!found && <p className="type-body mt-5">{tr(`If you think ${name} is in danger, call the emergency services first.`, `Si crees que ${name} está en peligro, llama primero a emergencias.`)}</p>}
          </div>
          <div className="ac-message-actions">
            {found ? (
              <>
                <Button variant="strong" size="action" onClick={() => go('message')}>{tr('See the correction', 'Ver la corrección')}</Button>
                {callButton('outline')}
              </>
            ) : (
              <>
                {unsent(actions.cancel) && problem(tr("The alert hasn't been cancelled. Try again.", 'La alerta no se ha cancelado. Inténtalo de nuevo.'))}
                {callButton('strong')}
                <Button size="action" onClick={() => !actions.cancel.isPending && actions.cancel.mutate(undefined, { onSuccess: () => go('message') })}>{tr(`${name} is safe, cancel alert`, `${name} está bien, cancelar la alerta`)}</Button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
