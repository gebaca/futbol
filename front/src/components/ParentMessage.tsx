import type { ReactNode } from 'react';
import { tr } from '../lang';
import { Fade } from './Fade';
import { Icon } from './Icon';
import { Shirt } from './Player';

export interface ParentMessageProps {
  status: 'present' | 'absent' | 'late' | 'justified';
  number: number;
  title: string;
  text: string;
  /** Label and value, in time order. */
  facts?: [string, string][];
  academy: string;
  /** Shown under the signature, such as the explanation already sent. */
  note?: ReactNode;
  question?: string;
  focusKey?: string;
  /** Up to two Buttons. */
  children?: ReactNode;
}

export function ParentMessage({ status, number, title, text, facts = [], academy, note, question, focusKey, children }: ParentMessageProps) {
  return (
    <article className="ac-message flex flex-1 flex-col">
      <div className="ac-message-top">
        <Shirt status={status} number={number} width={104} />
        <h3 tabIndex={-1} data-focus={focusKey} className="type-message-title"><Fade>{title}</Fade></h3>
      </div>
      <div className="ac-message-body flex-1">
        <div className="ac-notice type-detail"><Icon name="bell" size={18} weight={2.2} />{tr('Automated notice', 'Aviso automático')}</div>
        <p className="type-message-text"><Fade>{text}</Fade></p>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label} className="ac-fact">
              <dt className="type-body">{label}</dt>
              <dd className="type-control">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="ac-signature type-detail">{tr('Sent automatically by', 'Enviado automáticamente por')} {academy}</p>
        {note}
      </div>
      {children && (
        <div className="ac-message-actions">
          {question && <h4 className="type-prompt">{question}</h4>}
          {children}
        </div>
      )}
    </article>
  );
}
