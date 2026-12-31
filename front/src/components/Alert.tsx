import { tr } from '../lang';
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
    <section className="ac-alert" aria-label={tr('Urgent alert', 'Alerta urgente')}>
      <div className="ac-alert-head">
        <Icon name="failed" size={34} />
        <div className="ac-grow">
          <h3 tabIndex={-1} data-focus={focusKey} className="type-panel-title"><Fade>{onOpen ? tr('Urgent alert', 'Alerta urgente') : tr(`Is ${firstName} here?`, `¿Está ${firstName} aquí?`)}</Fade></h3>
          <p className="type-message-text">{tr(`${name}'s parent says ${firstName} should be at training.`, `La familia de ${name} dice que ${firstName} tendría que estar en el entrenamiento.`)}</p>
          <p className="type-detail"><Fade>{detail}</Fade></p>
        </div>
      </div>
      <div className="ac-alert-actions">
        {onOpen ? (
          <Button variant="urgent" size="action" onClick={onOpen}>{tr('Open the alert', 'Abrir la alerta')}</Button>
        ) : (
          <>
            <Button variant="plain" size="action" onClick={onNotHere}>{tr('Not here', 'No está')}</Button>
            <Button variant="urgent" size="action" onClick={onHere}>{tr(`${firstName} is here`, `${firstName} está aquí`)}</Button>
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
          <div className="type-row-title">{tr(`Find ${name}`, `Buscar a ${name}`)}</div>
          <div className="type-detail">{tr(`Parent expects ${firstName} at training`, `La familia cuenta con que ${firstName} está en el entrenamiento`)}</div>
        </div>
      </div>
      <div className="ac-alert-actions">
        <Button variant="urgent" onClick={onCall}>{calling ? tr('Calling…', 'Llamando…') : tr('Call the academy', 'Llamar a la academia')}</Button>
        <Button variant="plain" onClick={onHere}>{tr(`${firstName} is here`, `${firstName} está aquí`)}</Button>
      </div>
    </div>
  );
}
