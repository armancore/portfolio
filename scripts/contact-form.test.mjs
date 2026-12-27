import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { SubmissionError } from '@formspree/core';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

process.env.VITE_FORMSPREE_FORM_ID = 'test';

// Formspree reports failures only through the hook's state, so the test drives that state directly.
const stubFormspree = {
  name: 'stub-formspree',
  enforce: 'pre',
  resolveId: (id) => (id === '@formspree/react' ? '\0formspree' : null),
  load: (id) =>
    id === '\0formspree' ? 'export const useForm = () => [globalThis.formState, async () => {}];' : null,
};

const server = await createServer({
  plugins: [stubFormspree],
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
  ssr: { noExternal: ['@formspree/react'] },
  logLevel: 'error',
});
after(() => server.close());

const { default: ContactForm } = await server.ssrLoadModule('/src/components/sections/ContactForm.tsx');

const render = (state) => {
  globalThis.formState = { errors: null, result: null, submitting: false, succeeded: false, ...state };
  return renderToStaticMarkup(createElement(ContactForm));
};

test('a failed send tells the visitor', () => {
  const html = render({ errors: new SubmissionError({ message: 'Failed to fetch' }) });
  assert.match(html, /Message not sent/);
  assert.match(html, /Try again/);
});

test('a field error shows beside its field, without the failure notice', () => {
  const html = render({
    errors: new SubmissionError({ field: 'email', code: 'TYPE_EMAIL', message: 'should be an email' }),
  });
  assert.match(html, /id="contact-email-error"[^>]*>.*should be an email/);
  assert.doesNotMatch(html, /Message not sent/);
});

test('a successful send replaces the form, so it cannot be sent twice', () => {
  assert.doesNotMatch(render({}), /Message not sent/);
  const html = render({ succeeded: true });
  assert.match(html, /Message sent/);
  assert.doesNotMatch(html, /<form/);
});
