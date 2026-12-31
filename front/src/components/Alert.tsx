import { Button } from './Button';
import { Fade } from './Fade';
import { Icon } from './Icon';

export interface UrgentAlertProps {
  name: string;
  firstName: string;
  /** When it was sent, and who else can see it. */
  detail: string;
  focusKey?: string;
  /** Set until the coach opens the alert. The parent is told when they do. */
  onOpen?: () => void;
  onHere: () => void;
  onNotHere: () => void;
}

export function UrgentAlert({ name, firstName, detail, focusKey, onOpen, onHere, onNotHere }: UrgentAlertProps) {
  return (
    <section className="ac-alert" aria-label="Urgent alert">
      <div className="ac-alert-head">
        <Icon name="failed" size={34} />
        <div className="ac-grow">
          <h3 tabIndex={-1} data-focus={focusKey} className="type-panel-title"><Fade>{onOpen ? 'Urgent alert' : `Is ${firstName} here?`}</Fade></h3>
          <p className="type-message-text">{name}'s parent says {firstName} should be at training.</p>
          <p className="type-detail"><Fade>{detail}</Fade></p>
        </div>
      </div>
      <div className="ac-alert-actions">
        {onOpen ? (
          <Button variant="urgent" size="action" onClick={onOpen}>Open the alert</Button>
        ) : (
          <>
            <Button variant="plain" size="action" onClick={onNotHere}>Not here</Button>
            <Button variant="urgent" size="action" onClick={onHere}>{firstName} is here</Button>
          </>
        )}
      </div>
    </section>
  );
}

export interface FindPlayerProps {
  name: string;
  firstName: string;
  calling?: boolean;
  onCall: () => void;
  onHere: () => void;
}

export function FindPlayer({ name, firstName, calling, onCall, onHere }: FindPlayerProps) {
  return (
    <div className="ac-find">
      <div className="ac-alert-head">
        <Icon name="failed" size={28} />
        <div className="ac-grow">
          <div className="type-row-title">Find {name}</div>
          <div className="type-detail">Parent expects {firstName} at training</div>
        </div>
      </div>
      <div className="ac-alert-actions">
        <Button variant="urgent" onClick={onCall}>{calling ? 'Calling…' : 'Call the academy'}</Button>
        <Button variant="plain" onClick={onHere}>{firstName} is here</Button>
      </div>
    </div>
  );
}
