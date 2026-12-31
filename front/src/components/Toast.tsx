import { Icon, type IconName } from './Icon';

export interface ToastMessage {
  /** A new number shows the toast again, even with the same words. */
  id: number;
  text: string;
  icon: IconName;
  tone?: 'plain' | 'urgent';
}

/** A short message over the top of a phone. Screen readers get the same words from the screen's own status. */
export function Toast({ message }: { message: ToastMessage | null }) {
  return (
    <div className="ac-toast-spot" aria-hidden="true">
      {message && (
        <div key={message.id} className="ac-toast type-control" data-tone={message.tone}>
          <Icon name={message.icon} size={26} />
          <span className="ac-grow">{message.text}</span>
        </div>
      )}
    </div>
  );
}
