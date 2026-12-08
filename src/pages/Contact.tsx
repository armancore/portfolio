import React from 'react';
import { m } from 'motion/react';
import { ArrowUpRight, Download } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import ContactForm from '../components/sections/ContactForm';
import { CONTACT_LINKS, CONTACT_PAGE, CONTACT_SECONDARY, PERSONAL_INFO, RESUME } from '../constants';
import {
  STAGGER,
  revealBody,
  revealCard,
  revealHeading,
  revealRule,
  staggerContainer,
  viewport,
} from '../lib/motion';
import { eyebrow, monoLabel } from '../lib/styles';

const Contact = () => (
  <div style={{ minHeight: '100svh' }}>
    <PageMeta path="/contact" />

    <m.section
      variants={staggerContainer(STAGGER.loose, 0.05)}
      initial="hidden"
      animate="show"
      style={{
        paddingTop: 'calc(var(--spacing) * 16)',
        paddingBottom: 'calc(var(--spacing) * 10)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.p variants={revealBody} style={{ ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }}>
          {CONTACT_PAGE.eyebrow}
        </m.p>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            color: 'var(--color-chalk)',
            letterSpacing: '-0.035em',
            lineHeight: 1.03,
            margin: '0 0 calc(var(--spacing) * 4)',
            overflow: 'hidden',
          }}
        >
          <m.span variants={revealHeading} style={{ display: 'block' }}>
            {CONTACT_PAGE.heading}
          </m.span>
        </h1>
        <m.p
          variants={revealBody}
          style={{
            fontSize: 'clamp(var(--text-sm), 3.6vw, var(--text-base))',
            color: 'var(--color-chalk-2)',
            maxWidth: '62ch',
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {CONTACT_PAGE.intro} {CONTACT_PAGE.introEmail}{' '}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="link-quiet"
            style={{ color: 'var(--color-chalk)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            {PERSONAL_INFO.email}
          </a>
          .
        </m.p>
      </div>
    </m.section>

    <section style={{ paddingBottom: 'calc(var(--spacing) * 25)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          aria-hidden="true"
          variants={revealRule}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          style={{
            height: '1px',
            background: 'var(--color-rule)',
            transformOrigin: 'left',
            margin: '0 0 calc(var(--spacing) * 10)',
          }}
        />

        <div className="contact-split">
          <div className="contact-split__form">
            <ContactForm />
          </div>

          <aside className="contact-split__direct">
            <m.p
              variants={revealBody}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              style={{ ...eyebrow, marginBottom: 'calc(var(--spacing) * 5)' }}
            >
              {CONTACT_PAGE.directHeading}
            </m.p>

            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {CONTACT_LINKS.map((link, i) => (
                <m.li
                  key={link.label}
                  variants={revealCard(i)}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  className="contact-row"
                >
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="link-quiet"
                    style={{ textDecoration: 'none', display: 'block' }}
                  >
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-chalk)',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {link.label}
                    </span>
                    <span style={{ ...monoLabel, display: 'block', marginTop: 'calc(var(--spacing))' }}>
                      {link.sublabel}
                    </span>
                  </a>
                </m.li>
              ))}
              <m.li
                variants={revealCard(CONTACT_LINKS.length)}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className="contact-row"
              >
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-chalk)',
                  }}
                >
                  {RESUME.contactLabel}
                </span>
                <span style={{ ...monoLabel, display: 'block', marginTop: 'calc(var(--spacing))' }}>
                  {RESUME.contactSublabel}
                </span>
                <span
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 'calc(var(--spacing) * 5)',
                    marginTop: 'calc(var(--spacing) * 3)',
                  }}
                >
                  <a
                    href={RESUME.file}
                    download={RESUME.downloadName}
                    className="link-quiet"
                    style={{ fontSize: 'var(--text-sm)', display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 1.5)' }}
                  >
                    <Download size={13} aria-hidden="true" /> {RESUME.contactDownload}
                  </a>
                  <a
                    href={RESUME.file}
                    target="_blank"
                    rel="noopener"
                    className="link-quiet"
                    style={{ fontSize: 'var(--text-sm)', display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 1.5)' }}
                  >
                    {RESUME.view} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </span>
              </m.li>
            </ul>

            <m.p
              variants={revealBody}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              style={{ ...monoLabel, marginTop: 'calc(var(--spacing) * 5)' }}
            >
              {CONTACT_PAGE.alsoOn}{' '}
              {CONTACT_SECONDARY.map((s, i) => (
                <React.Fragment key={s.label}>
                  {i > 0 ? ' · ' : ''}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-quiet">
                    {s.label}
                  </a>
                </React.Fragment>
              ))}
            </m.p>
          </aside>
        </div>
      </div>
    </section>
  </div>
);

export default Contact;
