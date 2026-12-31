import type { ReactNode } from 'react';
import { Fade } from './Fade';
import { Icon, type IconName } from './Icon';

export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'quiet' | 'outline' | 'strong' | 'urgent' | 'plain';
  size?: 'control' | 'action';
  icon?: IconName;
  /** Second line, such as what Undo will undo. */
  detail?: string;
  /** Spoken name. It must include the visible words. */
  label?: string;
  /** Fill the row. */
  grow?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
}

export function Button({ children, variant = 'outline', size = 'control', icon, detail, label, grow, type = 'button', onClick }: ButtonProps) {
  const words = typeof children === 'string' ? <Fade>{children}</Fade> : children;
  return (
    <button type={type} className={`ac-button type-${size}${grow ? ' flex-1' : ''}`} data-variant={variant} data-size={size} aria-label={label} onClick={onClick}>
      {icon && <Icon name={icon} />}
      {detail ? (
        <span>
          <span className="type-control">{words}</span>
          <span className="type-note"><Fade>{detail}</Fade></span>
        </span>
      ) : (
        <span>{words}</span>
      )}
    </button>
  );
}

export interface IconButtonProps {
  icon: IconName;
  label: string;
  /** Set for on/off buttons only. */
  pressed?: boolean;
  plain?: boolean;
  onClick?: () => void;
}

export function IconButton({ icon, label, pressed, plain, onClick }: IconButtonProps) {
  return (
    <button type="button" className="ac-icon-button" aria-label={label} aria-pressed={pressed} data-plain={plain ? '' : undefined} onClick={onClick}>
      <Icon name={icon} size={25} weight={2.2} />
    </button>
  );
}
