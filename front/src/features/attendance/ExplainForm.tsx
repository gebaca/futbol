import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { Button, FilterChips, Icon, TextField } from '../../components';
import { tr } from '../../lang';
import { reasonWords } from './register';
import type { Explanation } from '../../api/schemas';

const reasons = Object.keys(reasonWords);
const formSchema = z.object({
  reason: z.string().refine((reason) => reasons.includes(reason), tr('Choose a reason first', 'Elige primero un motivo')),
  note: z.string().max(300, tr('Keep the note under 300 characters', 'La nota no puede pasar de 300 caracteres')),
});

interface Props {
  firstName: string;
  initial: Explanation | null;
  sending: boolean;
  failed: boolean;
  /** Called on every change, so leaving the form never loses what was typed. */
  onDraft: (draft: Explanation) => void;
  onSend: (explanation: Explanation) => void;
}

export function ExplainForm({ firstName, initial, sending, failed, onDraft, onSend }: Props) {
  const form = useForm({
    defaultValues: initial ?? { reason: '', note: '' },
    validators: { onSubmit: formSchema },
    listeners: { onChange: ({ formApi }) => onDraft(formApi.state.values) },
    onSubmit: ({ value }) => !sending && onSend({ reason: value.reason, note: value.note.trim() }),
  });

  return (
    <form noValidate className="flex flex-1 flex-col bg-surface text-ink" onSubmit={(event) => { event.preventDefault(); void form.handleSubmit(); }}>
      <div className="flex-1 p-5">
        <h3 tabIndex={-1} data-focus="title" className="type-panel-title mb-3.5">{tr(`Why isn't ${firstName} at training?`, `¿Por qué ${firstName} no está en el entrenamiento?`)}</h3>
        <form.Field name="reason">
          {(field) => (
            <>
              {field.state.meta.errors.length > 0 && (
                <p role="alert" className="type-control mb-2.5 flex items-center gap-2"><Icon name="failed" />{field.state.meta.errors[0]?.message}</p>
              )}
              <FilterChips label={tr('Reason', 'Motivo')} items={Object.values(reasonWords)} selected={[reasonWords[field.state.value]]} onPick={(word) => field.handleChange(reasons.find((reason) => reasonWords[reason] === word) ?? '')} />
            </>
          )}
        </form.Field>
        <div className="mt-5">
          <form.Field name="note">
            {(field) => <TextField multiline label={tr('Add a note (optional)', 'Añade una nota (opcional)')} hint={tr("You don't need to share medical details.", 'No hace falta que des detalles médicos.')} value={field.state.value} onChange={field.handleChange} error={field.state.meta.errors[0]?.message} />}
          </form.Field>
        </div>
      </div>
      <div className="ac-message-actions">
        {failed && <p role="alert" className="ac-fade type-control flex items-center gap-2"><Icon name="failed" /><span className="flex-1">{tr("Your explanation hasn't been sent. What you wrote is still here. Try again.", 'Tu explicación no se ha enviado. Lo que has escrito sigue aquí. Inténtalo de nuevo.')}</span></p>}
        <p className="type-detail ml-1">{tr('Only academy staff can see this.', 'Solo lo ve el personal de la academia.')}</p>
        <Button type="submit" variant="strong" size="action">{sending && !failed ? tr('Sending…', 'Enviando…') : tr('Send explanation', 'Enviar explicación')}</Button>
      </div>
    </form>
  );
}
