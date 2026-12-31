import type { ReactNode, Ref } from 'react';
import { tr } from '../lang';
import { Button, IconButton } from './Button';
import { Fade } from './Fade';
import { Icon } from './Icon';
import { statusWords } from './types';

export type SyncState = 'offline' | 'syncing' | 'synced' | 'failed';

const syncWords: Record<SyncState, string> = {
  offline: tr('Offline. Changes are saved on this phone', 'Sin conexión. Los cambios se guardan en este móvil'),
  syncing: tr('Sending changes…', 'Enviando cambios…'),
  synced: tr('All changes saved', 'Todos los cambios guardados'),
  failed: tr('Not sent yet, but safe on this phone', 'Sin enviar, pero guardado en este móvil'),
};

export function SyncBar({ state = 'synced', onRetry }: { state?: SyncState; onRetry?: () => void }) {
  return (
    <div className="ac-sync type-detail" role="status">
      <span key={state} className="ac-fade"><Icon name={state} size={20} weight={2} /></span>
      <span className="ac-grow"><Fade>{syncWords[state]}</Fade></span>
      {state === 'failed' && onRetry && <Button variant="primary" onClick={onRetry}>{tr('Retry', 'Reintentar')}</Button>}
    </div>
  );
}

export interface ScreenHeaderProps {
  title: string;
  detail?: string;
  onBack?: () => void;
  backLabel?: string;
  /** Up to two controls. */
  children?: ReactNode;
}

export function ScreenHeader({ title, detail, onBack, backLabel = tr('Back', 'Volver'), children }: ScreenHeaderProps) {
  return (
    <header className="ac-header">
      {onBack && <IconButton icon="back" label={backLabel} plain onClick={onBack} />}
      <div className="ac-grow">
        <h3 className="type-screen-title">{title}</h3>
        <div className="type-body">{detail}</div>
      </div>
      {children}
    </header>
  );
}

export interface ChoiceProps {
  status: 'justified' | 'present' | 'late' | 'absent';
  selected?: boolean;
  /** What the parent will be told. */
  detail?: string;
  onClick?: () => void;
}

export function Choice({ status, selected = false, detail, onClick }: ChoiceProps) {
  return (
    <button type="button" className="ac-choice" aria-pressed={selected} onClick={onClick}>
      <Icon name={status} size={26} weight={2.8} />
      <span className="ac-grow">
        <span className="type-choice">{statusWords[status]}</span>
        <span className="type-detail">{selected ? tr('Recorded now', 'Registrado ahora') : detail}</span>
      </span>
    </button>
  );
}

export interface PanelProps {
  title: string;
  tone?: 'attention' | 'surface';
  summary?: string;
  action?: ReactNode;
  titleRef?: Ref<HTMLHeadingElement>;
  focusKey?: string;
  children?: ReactNode;
}

export function Panel({ title, tone = 'attention', summary, action, titleRef, focusKey, children }: PanelProps) {
  return (
    <section className="ac-panel" data-tone={tone} aria-label={title}>
      <div className="ac-panel-head">
        <div className="ac-grow">
          <h3 ref={titleRef} tabIndex={-1} data-focus={focusKey} className={tone === 'surface' ? 'type-sheet-title' : 'type-panel-title'}><Fade>{title}</Fade></h3>
          {summary && <div className="type-summary"><Fade>{summary}</Fade></div>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
