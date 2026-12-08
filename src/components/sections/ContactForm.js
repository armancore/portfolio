import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { useForm } from '@formspree/react';
import { AlertCircle, CheckCircle, Send } from 'lucide-react';
import { m } from 'motion/react';
import { CONTACT_FORM_COPY, PERSONAL_INFO } from '../../constants';
import { revealBody, viewport } from '../../lib/motion';
const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? '';
const inputClass = 'w-full px-4 py-3 bg-panel-2 border border-rule rounded-md text-chalk text-sm placeholder-chalk-3 outline-none transition-colors duration-tap ease-signal focus:border-signal';
const inputErrorClass = 'w-full px-4 py-3 bg-panel-2 border border-reject rounded-md text-chalk text-sm placeholder-chalk-3 outline-none transition-colors duration-tap ease-signal focus:border-signal';
const labelClass = 'block text-xs text-chalk-3 font-mono uppercase tracking-wider mb-1.5';
const FieldError = ({ id, messages }) => {
    if (messages.length === 0)
        return null;
    return (_jsxs("p", { id: id, role: "alert", className: "text-reject text-xs mt-1.5 flex items-start gap-1.5", children: [_jsx(AlertCircle, { size: 13, className: "shrink-0 mt-px", "aria-hidden": "true" }), _jsx("span", { children: messages.join('. ') })] }));
};
const FormNotice = ({ heading, body }) => (_jsxs("div", { className: "panel p-6 lg:p-8", children: [_jsxs("p", { className: "text-reject text-sm font-semibold flex items-center gap-2 mb-2", children: [_jsx(AlertCircle, { size: 16, "aria-hidden": "true" }), heading] }), _jsxs("p", { className: "text-chalk-2 text-sm leading-7", children: [body, ' ', _jsx("a", { className: "text-chalk underline underline-offset-4", href: `mailto:${PERSONAL_INFO.email}`, children: PERSONAL_INFO.email }), "."] })] }));
const ContactFormFields = ({ formId }) => {
    const [state, handleSubmit] = useForm(formId);
    const formRef = useRef(null);
    const [hardFailure, setHardFailure] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const fieldErrors = (field) => {
        const errors = state.errors;
        if (!errors)
            return [];
        if (typeof errors.getFieldErrors === 'function') {
            const found = errors.getFieldErrors(field);
            return (found ?? []).map((e) => e.message);
        }
        if (Array.isArray(errors)) {
            return errors
                .filter((e) => e.field === field)
                .map((e) => e.message);
        }
        return [];
    };
    const onSubmit = async (event) => {
        setHardFailure(false);
        setDismissed(false);
        try {
            const result = (await handleSubmit(event));
            if (result?.kind === 'error') {
                const formErrors = result.getFormErrors?.() ?? [];
                if (formErrors.length > 0)
                    setHardFailure(true);
            }
        }
        catch {
            setHardFailure(true);
        }
    };
    const showSuccess = state.succeeded && !dismissed;
    const field = (name, label, placeholder, type = 'text') => {
        const errors = fieldErrors(name);
        const errorId = `contact-${name}-error`;
        return (_jsxs("div", { children: [_jsx("label", { htmlFor: `contact-${name}`, className: labelClass, children: label }), _jsx("input", { id: `contact-${name}`, type: type, name: name, required: true, placeholder: placeholder, className: errors.length ? inputErrorClass : inputClass, "aria-invalid": errors.length > 0 || undefined, "aria-describedby": errors.length ? errorId : undefined }), _jsx(FieldError, { id: errorId, messages: errors })] }));
    };
    const messageErrors = fieldErrors('message');
    return (_jsxs(m.div, { variants: revealBody, initial: "hidden", whileInView: "show", viewport: viewport, children: [showSuccess ? (_jsxs("div", { className: "panel p-6 mb-4", role: "status", children: [_jsxs("p", { className: "text-verified text-sm font-semibold flex items-center gap-2 mb-2", children: [_jsx(CheckCircle, { size: 16, "aria-hidden": "true" }), CONTACT_FORM_COPY.successHeading] }), _jsx("p", { className: "text-chalk-2 text-sm leading-7 mb-4", children: CONTACT_FORM_COPY.successBody }), _jsx("button", { type: "button", className: "pj-toggle", onClick: () => {
                            setDismissed(true);
                            formRef.current?.reset();
                        }, children: CONTACT_FORM_COPY.sendAnother })] })) : null, hardFailure ? (_jsx("div", { className: "mb-4", children: _jsx(FormNotice, { heading: CONTACT_FORM_COPY.errorHeading, body: CONTACT_FORM_COPY.errorBody }) })) : null, _jsxs("div", { className: "panel p-6 lg:p-8", children: [_jsx("h2", { className: "font-display text-xl font-bold text-chalk mb-6", children: CONTACT_FORM_COPY.heading }), _jsxs("form", { ref: formRef, onSubmit: onSubmit, "aria-busy": state.submitting || undefined, children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4", children: [field('name', CONTACT_FORM_COPY.nameLabel, CONTACT_FORM_COPY.namePlaceholder), field('email', CONTACT_FORM_COPY.emailLabel, CONTACT_FORM_COPY.emailPlaceholder, 'email')] }), _jsx("div", { className: "mb-4", children: field('subject', CONTACT_FORM_COPY.subjectLabel, CONTACT_FORM_COPY.subjectPlaceholder) }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { htmlFor: "contact-message", className: labelClass, children: CONTACT_FORM_COPY.messageLabel }), _jsx("textarea", { id: "contact-message", name: "message", required: true, rows: 5, placeholder: CONTACT_FORM_COPY.messagePlaceholder, className: `${messageErrors.length ? inputErrorClass : inputClass} resize-none`, "aria-invalid": messageErrors.length > 0 || undefined, "aria-describedby": messageErrors.length ? 'contact-message-error' : undefined }), _jsx(FieldError, { id: "contact-message-error", messages: messageErrors })] }), _jsx("input", { type: "text", name: "_gotcha", className: "hidden", tabIndex: -1, autoComplete: "off" }), _jsx("button", { type: "submit", disabled: state.submitting, className: "w-full flex items-center justify-center gap-2 py-3.5 bg-action text-on-action rounded-md font-semibold text-sm transition-colors duration-tap ease-signal hover:bg-action/90 disabled:opacity-60 disabled:cursor-not-allowed", children: state.submitting ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "w-4 h-4 border-2 border-on-action/30 border-t-on-action rounded-full animate-spin" }), CONTACT_FORM_COPY.submitting] })) : (_jsxs(_Fragment, { children: [_jsx(Send, { size: 15, "aria-hidden": "true" }), hardFailure ? CONTACT_FORM_COPY.retry : CONTACT_FORM_COPY.submit] })) }), _jsx("p", { className: "text-chalk-3 text-xs text-center mt-4", children: CONTACT_FORM_COPY.responseNote })] })] })] }));
};
const ContactForm = () => {
    if (!FORMSPREE_FORM_ID) {
        return (_jsx(m.div, { variants: revealBody, initial: "hidden", whileInView: "show", viewport: viewport, children: _jsx(FormNotice, { heading: CONTACT_FORM_COPY.unconfiguredHeading, body: CONTACT_FORM_COPY.unconfiguredBody }) }));
    }
    return _jsx(ContactFormFields, { formId: FORMSPREE_FORM_ID });
};
export default ContactForm;
