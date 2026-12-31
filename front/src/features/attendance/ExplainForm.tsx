import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { Button, FilterChips, Icon, TextField } from '../../components';
import type { Explanation } from '../../api/schemas';

const reasons = ['Ill', 'Family', 'School', 'Other'];
const formSchema = z.object({
  reason: z.string().refine((reason) => reasons.includes(reason), 'Choose a reason first'),
  note: z.string().max(300, 'Keep the note under 300 characters'),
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
        <h3 tabIndex={-1} data-focus="title" className="type-panel-title mb-3.5">Why isn't {firstName} at training?</h3>
        <form.Field name="reason">
          {(field) => (
            <>
              {field.state.meta.errors.length > 0 && (
                <p role="alert" className="type-control mb-2.5 flex items-center gap-2"><Icon name="failed" />{field.state.meta.errors[0]?.message}</p>
              )}
              <FilterChips label="Reason" items={reasons} selected={[field.state.value]} onPick={field.handleChange} />
            </>
          )}
        </form.Field>
        <div className="mt-5">
          <form.Field name="note">
            {(field) => <TextField multiline label="Add a note (optional)" hint="You don't need to share medical details." value={field.state.value} onChange={field.handleChange} error={field.state.meta.errors[0]?.message} />}
          </form.Field>
        </div>
      </div>
      <div className="ac-message-actions">
        {failed && <p role="alert" className="ac-fade type-control flex items-center gap-2"><Icon name="failed" /><span className="flex-1">Your explanation hasn't been sent. What you wrote is still here. Try again.</span></p>}
        <p className="type-detail ml-1">Only academy staff can see this.</p>
        <Button type="submit" variant="strong" size="action">{sending && !failed ? 'Sending…' : 'Send explanation'}</Button>
      </div>
    </form>
  );
}
