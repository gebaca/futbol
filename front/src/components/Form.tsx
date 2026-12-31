import { useId, type ReactNode } from 'react';
import { tr } from '../lang';
import { Button, IconButton } from './Button';
import { Icon } from './Icon';

/** What is missing, with an icon and words. Never in red. */
function Need({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return <p id={id} className="ac-need type-control"><Icon name="failed" /><span>{children}</span></p>;
}

export interface FilterChipsProps {
  /** Spoken name of the group. */
  label: string;
  items: string[];
  selected?: string[];
  /** One sideways-scrolling row, inside 20px side padding. */
  scroll?: boolean;
  onPick?: (item: string) => void;
}

export function FilterChips({ label, items, selected = [], scroll, onPick }: FilterChipsProps) {
  return (
    <div className="ac-chips" role="group" aria-label={label} data-scroll={scroll ? '' : undefined}>
      {items.map((item) => (
        <button key={item} type="button" className="ac-button type-control" data-variant="outline" aria-pressed={selected.includes(item)} onClick={() => onPick?.(item)}>
          <span>{item}</span>
        </button>
      ))}
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  /** What to do, in words. */
  error?: string;
}

function Field({ id, label, hint, error, children }: Pick<FieldProps, 'label' | 'hint' | 'error'> & { id: string; children: ReactNode }) {
  return (
    <div className="ac-field">
      <label htmlFor={id} className="type-prompt">{label}</label>
      {children}
      {hint && <p id={`${id}-hint`} className="type-detail">{hint}</p>}
      <Need id={`${id}-error`}>{error}</Need>
    </div>
  );
}

const describedBy = (id: string, { hint, error }: Pick<FieldProps, 'hint' | 'error'>) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;

export interface TextFieldProps extends FieldProps {
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
}

export function TextField({ multiline, rows = 4, placeholder, value, onChange, ...field }: TextFieldProps) {
  const id = useId();
  const shared = { id, value, placeholder, 'aria-invalid': Boolean(field.error), 'aria-describedby': describedBy(id, field) };
  return (
    <Field id={id} {...field}>
      {multiline ? (
        <textarea {...shared} rows={rows} className="ac-input type-body" onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...shared} type="text" autoComplete="off" className="ac-input type-choice" onChange={(event) => onChange(event.target.value)} />
      )}
    </Field>
  );
}

export interface SelectFieldProps extends FieldProps {
  options: { value: string; text: string }[];
}

export function SelectField({ options, value, onChange, ...field }: SelectFieldProps) {
  const id = useId();
  return (
    <Field id={id} {...field}>
      <select id={id} value={value} className="ac-input type-choice" aria-invalid={Boolean(field.error)} aria-describedby={describedBy(id, field)} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.text}</option>)}
      </select>
    </Field>
  );
}

export interface StepperProps {
  label: string;
  /** With its unit, or "Not set". */
  value: string;
  error?: string;
  onLess: () => void;
  onMore: () => void;
}

export function Stepper({ label, value, error, onLess, onMore }: StepperProps) {
  const id = useId();
  return (
    <div className="ac-stepper" role="group" aria-label={label} aria-describedby={error ? id : undefined}>
      <div className="ac-grow">
        <div className="type-prompt">{label}</div>
        <Need id={id}>{error}</Need>
      </div>
      <IconButton icon="minus" label={`${label}: ${tr('less', 'menos')}`} onClick={onLess} />
      <output className="type-control">{value}</output>
      <IconButton icon="plus" label={`${label}: ${tr('more', 'más')}`} onClick={onMore} />
    </div>
  );
}

export function FoldedSection({ name, summary, onOpen }: { name: string; summary: string; onOpen: () => void }) {
  return (
    <div className="ac-fold">
      <Icon name="present" />
      <div className="ac-grow">
        <div className="type-control">{name}</div>
        <div className="type-detail">{summary}</div>
      </div>
      <Button label={`${tr('Change', 'Cambiar')} ${name.toLowerCase()}`} onClick={onOpen}>{tr('Change', 'Cambiar')}</Button>
    </div>
  );
}
