import { useState } from 'react';
import { useForm } from '@formspree/react';
import { AlertCircle, CheckCircle, Send } from 'lucide-react';
import { m } from 'motion/react';
import { CONTACT_FORM_COPY, PERSONAL_INFO } from '../../constants';
import { revealBody, viewport } from '../../lib/motion';

const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? '';

const inputClass =
  'w-full px-4 py-3 bg-panel-2 border border-rule rounded-md text-chalk text-sm placeholder-chalk-3 outline-none transition-colors duration-tap ease-signal focus:border-signal';

const inputErrorClass =
  'w-full px-4 py-3 bg-panel-2 border border-reject rounded-md text-chalk text-sm placeholder-chalk-3 outline-none transition-colors duration-tap ease-signal focus:border-signal';

const labelClass = 'block text-xs text-chalk-3 font-mono uppercase tracking-wider mb-1.5';

const FieldError = ({ id, messages }: { id: string; messages: string[] }) => {
  if (messages.length === 0) return null;
  return (
    <p
      id={id}
      role="alert"
      className="text-reject text-xs mt-1.5 flex items-start gap-1.5"
    >
      <AlertCircle size={13} className="shrink-0 mt-px" aria-hidden="true" />
      <span>{messages.join('. ')}</span>
    </p>
  );
};

const FormNotice = ({ heading, body }: { heading: string; body: string }) => (
  <div className="panel p-6 lg:p-8">
    <p className="text-reject text-sm font-semibold flex items-center gap-2 mb-2">
      <AlertCircle size={16} aria-hidden="true" />
      {heading}
    </p>
    <p className="text-chalk-2 text-sm leading-7">
      {body}{' '}
      <a className="text-chalk underline underline-offset-4" href={`mailto:${PERSONAL_INFO.email}`}>
        {PERSONAL_INFO.email}
      </a>
      .
    </p>
  </div>
);

// Sending removes the focused button, so focus moves to the confirmation instead of the top of the page.
const focusOnMount = (element: HTMLElement | null) => element?.focus();

const ContactFormFields = ({ formId, onSendAnother }: { formId: string; onSendAnother: () => void }) => {
  const [state, handleSubmit] = useForm(formId);

  // useForm reports failures only through state.errors; its submit handler returns nothing.
  const hardFailure = !state.submitting && (state.errors?.getFormErrors().length ?? 0) > 0;
  const fieldErrors = (field: string) => (state.errors?.getFieldErrors(field) ?? []).map((e) => e.message);

  // Shown in place of the form, so the same message cannot be sent twice.
  if (state.succeeded) {
    return (
      <div ref={focusOnMount} tabIndex={-1} className="panel p-6" role="status">
        <p className="text-verified text-sm font-semibold flex items-center gap-2 mb-2">
          <CheckCircle size={16} aria-hidden="true" />
          {CONTACT_FORM_COPY.successHeading}
        </p>
        <p className="text-chalk-2 text-sm leading-7 mb-4">{CONTACT_FORM_COPY.successBody}</p>
        <button type="button" className="pj-toggle" onClick={onSendAnother}>
          {CONTACT_FORM_COPY.sendAnother}
        </button>
      </div>
    );
  }

  const field = (name: string, label: string, placeholder: string, type = 'text') => {
    const errors = fieldErrors(name);
    const errorId = `contact-${name}-error`;
    return (
      <div>
        <label htmlFor={`contact-${name}`} className={labelClass}>
          {label}
        </label>
        <input
          id={`contact-${name}`}
          type={type}
          name={name}
          required
          placeholder={placeholder}
          className={errors.length ? inputErrorClass : inputClass}
          aria-invalid={errors.length > 0 || undefined}
          aria-describedby={errors.length ? errorId : undefined}
        />
        <FieldError id={errorId} messages={errors} />
      </div>
    );
  };

  const messageErrors = fieldErrors('message');

  return (
    <m.div variants={revealBody} initial="hidden" whileInView="show" viewport={viewport}>
      {hardFailure ? (
        <div className="mb-4" role="alert">
          <FormNotice heading={CONTACT_FORM_COPY.errorHeading} body={CONTACT_FORM_COPY.errorBody} />
        </div>
      ) : null}

      <div className="panel p-6 lg:p-8">
        <h2 className="font-display text-xl font-bold text-chalk mb-6">{CONTACT_FORM_COPY.heading}</h2>

        <form onSubmit={handleSubmit} aria-busy={state.submitting || undefined}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {field('name', CONTACT_FORM_COPY.nameLabel, CONTACT_FORM_COPY.namePlaceholder)}
            {field('email', CONTACT_FORM_COPY.emailLabel, CONTACT_FORM_COPY.emailPlaceholder, 'email')}
          </div>

          <div className="mb-4">
            {field('subject', CONTACT_FORM_COPY.subjectLabel, CONTACT_FORM_COPY.subjectPlaceholder)}
          </div>

          <div className="mb-6">
            <label htmlFor="contact-message" className={labelClass}>
              {CONTACT_FORM_COPY.messageLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder={CONTACT_FORM_COPY.messagePlaceholder}
              className={`${messageErrors.length ? inputErrorClass : inputClass} resize-none`}
              aria-invalid={messageErrors.length > 0 || undefined}
              aria-describedby={messageErrors.length ? 'contact-message-error' : undefined}
            />
            <FieldError id="contact-message-error" messages={messageErrors} />
          </div>

          <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

          <button
            type="submit"
            disabled={state.submitting}
            className="btn-primary w-full"
          >
            {state.submitting ? (
              <>
                <span className="w-4 h-4 border-2 border-on-action/30 border-t-on-action rounded-full animate-spin" />
                {CONTACT_FORM_COPY.submitting}
              </>
            ) : (
              <>
                <Send size={15} aria-hidden="true" />
                {hardFailure ? CONTACT_FORM_COPY.retry : CONTACT_FORM_COPY.submit}
              </>
            )}
          </button>

        </form>
      </div>
    </m.div>
  );
};

const ContactForm = () => {
  // A new key gives each message its own form state, so an earlier success cannot hide a later failure.
  const [round, setRound] = useState(0);
  if (!FORMSPREE_FORM_ID) {
    return (
      <m.div variants={revealBody} initial="hidden" whileInView="show" viewport={viewport}>
        <FormNotice
          heading={CONTACT_FORM_COPY.unconfiguredHeading}
          body={CONTACT_FORM_COPY.unconfiguredBody}
        />
      </m.div>
    );
  }

  return <ContactFormFields key={round} formId={FORMSPREE_FORM_ID} onSendAnother={() => setRound((n) => n + 1)} />;
};

export default ContactForm;
