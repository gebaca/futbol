import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { Button, FilterChips, Icon, TextField } from '../../components';
import type { Explanation } from '../../api/schemas';

const reasons = ['Ill', 'Family', 'School', 'Other'];
const formSchema = z.object({
  reason: z.string().refine((reason) => reasons.includes(reason), 'Choose a reason first'),
  note: z.string().max(300, 'Keep the note under 300 characters'),
});

export function ExplainForm({ firstName, initial, onSend }: { firstName: string; initial: Explanation | null; onSend: (explanation: Explanation) => void }) {
  const form = useForm({
    defaultValues: initial ?? { reason: '', note: '' },
    validators: { onSubmit: formSchema },
    onSubmit: ({ value }) => onSend({ reason: value.reason, note: value.note.trim() }),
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
        <p className="type-detail ml-1">Only academy staff can see this.</p>
        <Button type="submit" variant="strong" size="action">Send explanation</Button>
      </div>
    </form>
  );
}
