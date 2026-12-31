import { useRef, useState } from 'react';
import { Button, Fade } from '../../components';
import type { DemoStatus, GuardianView, Register } from '../../api/schemas';
import { CoachPhone } from './CoachPhone';
import { ParentPhone } from './ParentPhone';
import { useDemoActions, useDemoQuery, useGuardianQuery } from './queries';
import { currentAlert, type LocalRegister } from './register';
import { useCoachRegister } from './useCoachRegister';

const sessionId = 1;
/** The parent's phone belongs to Dani's parent. */
const childId = 4;

function nextStep(local: LocalRegister, server: Register, guardian: GuardianView, demo: DemoStatus): string {
  const status = local.marks[childId].status;
  const done = Object.values(local.marks).every((mark) => mark.status !== 'unrecorded');
  const alert = currentAlert(local, server.alert);
  if (!done) return status === 'absent' ? 'Now mark everyone else present, with one button.' : "You're the coach, and Dani isn't here. Tap Dani.";
  if (alert?.step === 'sent') return "Dani's parent disagrees. Open the alert on the coach's phone.";
  if (alert?.step === 'opened') return 'The parent can see that the alert was opened, and nothing more. Is Dani here?';
  if (alert?.step === 'missing' && status === 'absent') return "Dani stays at the top of the coach's list, and both people can call the academy.";
  if (alert?.step === 'here' && guardian.notice?.kind !== 'absent') return 'The parent knew straight away. If it was a mistake, Undo reopens the alert.';
  if (!local.online) return "The coach has no signal, so nobody else knows yet. The app says so, and doesn't claim the parent was told.";
  if (demo.waiting) return 'The parent hears in 30 seconds, unless the coach presses Undo first.';
  if (status === 'absent' && demo.clock < server.session.noticeAt) return `Parents are told at ${server.session.noticeAt}. Move the clock forward.`;
  if (status === 'absent' && guardian.explanation) return "The parent has explained. Press Review on the coach's phone.";
  if (guardian.notice?.kind === 'absent' && status === 'absent') return "Open the message on the parent's phone, then press “Dani should be there”.";
  if (guardian.notice) return "The parent's latest message matches the register.";
  return "Dani was never reported absent, so the parent hears nothing. Tap Dani on the coach's phone to change that.";
}

export function DemoPage() {
  const coach = useCoachRegister(sessionId);
  const guardian = useGuardianQuery(childId);
  const demo = useDemoQuery();
  const actions = useDemoActions();
  const [side, setSide] = useState<'coach' | 'parent'>('coach');
  const [round, setRound] = useState(0);

  const phones = useRef<HTMLDivElement>(null);
  const showSide = (next: 'coach' | 'parent') => {
    setSide(next);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    phones.current?.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  };

  const { local, server } = coach;
  const ready = local && server && guardian.data && demo.data;
  const phone = 'h-[max(30rem,calc(100dvh-8.5rem))] mx-auto max-w-[430px] overflow-hidden bg-surface xl:mx-0 xl:h-[clamp(35rem,calc(100dvh-8rem),844px)] xl:w-[390px] xl:outline-3 xl:outline-on-attention';

  const recorded = local ? Object.values(local.marks).every((mark) => mark.status !== 'unrecorded') : false;
  const canMoveClock = ready && demo.data.clock < server.session.noticeAt;
  const moveClock = <Button variant={recorded ? 'strong' : 'outline'} onClick={() => actions.moveClock.mutate()}>Move the clock to 17:48</Button>;

  return (
    <main className="mx-auto flex max-w-7xl flex-col pb-10 xl:flex-row xl:items-start xl:gap-10 xl:px-6 xl:pt-6 xl:pb-4">
      {/* On a small screen these are separate rows, so the next step can stay in view above the phone. */}
      <div className="max-xl:contents xl:sticky xl:top-6 xl:flex xl:w-72 xl:flex-none xl:flex-col xl:gap-5">
        <div className="px-5 pt-6 xl:px-0 xl:pt-0">
          <h1 className="text-4xl leading-none font-extrabold text-balance">“Dani should be there”</h1>
          <p className="mt-3 max-w-[60ch] text-lg">A coach takes the register. A parent disagrees with it. Both phones here work, with invented players and no real messages.</p>
        </div>

        {!ready ? (
          <p role="status" className="px-5 py-10 text-lg xl:px-0">{guardian.isError || demo.isError ? 'The demo could not load. Reload the page to try again.' : 'Loading the demo…'}</p>
        ) : (
          <>
            <section aria-label="Next step" className="demo-step mt-4 flex flex-col gap-2.5 px-5 py-2.5 xl:mt-0 xl:p-0">
              <p role="status" className="type-control max-xl:min-h-[2.6rem] xl:min-h-24 xl:text-xl"><Fade>{nextStep(local, server, guardian.data, demo.data)}</Fade></p>
              {canMoveClock && recorded && moveClock}
              {demo.data.waiting && <Button variant="strong" onClick={() => actions.skipWait.mutate()}>Skip the 30 seconds</Button>}
              <div role="group" aria-label="Phone to show" className="flex gap-2 xl:hidden">
                {(['coach', 'parent'] as const).map((one) => (
                  <button key={one} type="button" aria-pressed={side === one} data-variant="outline" onClick={() => showSide(one)} className="ac-button type-control flex-1 aria-pressed:bg-ink! aria-pressed:text-surface!"><span>{one === 'coach' ? "Coach's phone" : "Parent's phone"}</span></button>
                ))}
              </div>
            </section>
            <section aria-label="Demo controls" className="flex flex-wrap items-center gap-2.5 px-5 pt-1 pb-4 xl:flex-col xl:items-stretch xl:p-0">
              {canMoveClock && !recorded && moveClock}
              <Button onClick={() => coach.setOnline(!local.online)}>{local.online ? "Cut the coach's signal" : "Restore the coach's signal"}</Button>
              <Button onClick={() => actions.reset.mutate(undefined, { onSuccess: () => { coach.clear(); setRound(round + 1); setSide('coach'); } })}>Start again</Button>
              <p className="text-base"><Fade>{`It's ${demo.data.clock} in the demo.`}</Fade></p>
            </section>
          </>
        )}
      </div>

      {ready && (
        <div ref={phones} className="xl:flex xl:gap-10">
          <section aria-label="The coach's phone" className={side === 'coach' ? '' : 'max-xl:hidden'}>
            <h2 className="mb-2 text-xl font-bold max-xl:sr-only">The coach's phone</h2>
            <div className={phone}><CoachPhone key={round} local={local} server={server} sync={coach.sync} clock={demo.data.clock} update={coach.update} onRetry={coach.retry} /></div>
          </section>
          <section aria-label="The parent's phone" className={side === 'parent' ? '' : 'max-xl:hidden'}>
            <h2 className="mb-2 text-xl font-bold max-xl:sr-only">The parent's phone</h2>
            <div className={phone}><ParentPhone key={round} view={guardian.data} clock={demo.data.clock} /></div>
          </section>
        </div>
      )}
    </main>
  );
}
