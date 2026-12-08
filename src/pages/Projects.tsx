import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Github } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import { PROJECTS, PROJECTS_PAGE } from '../constants';
import type { Project, ProjectStatus, ProjectType } from '../constants';
import {
  DURATION,
  EASE,
  STAGGER,
  revealBody,
  revealHeading,
  revealRule,
  staggerContainer,
  viewport,
} from '../lib/motion';
import { chip, eyebrow, monoLabel } from '../lib/styles';

const MotionLink = m.create(Link);

const VISIBLE_TAGS = 3;

// "React 19" and "React Router" both count as React; "Django REST" counts as Django.
const usesStack = (p: Project, stack: string) =>
  p.tags.some((t) => t.label.toLowerCase().startsWith(stack.toLowerCase()));

const typeAxis = [...new Set(PROJECTS.map((p) => p.type))] as ProjectType[];

const statusAxis = [...new Set(PROJECTS.map((p) => p.status))] as ProjectStatus[];

const stackAxis = PROJECTS_PAGE.stackFilters.filter((s) => PROJECTS.some((p) => usesStack(p, s)));

const typeName = (t: ProjectType) => (PROJECTS_PAGE.typeNames as Record<string, string>)[t] ?? t;

const fill = (template: string, values: Record<string, number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

const toggle = <T,>(set: Set<T>, value: T) => {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
};

const ProjectCard = ({ project, index, wide }: { project: Project; index: number; wide: boolean }) => {
  const extra = project.tags.length - VISIBLE_TAGS;
  const detailHref = project.slug ? `/projects/${project.slug}` : null;
  const externalHref = project.liveUrl ?? project.githubUrl;
  const isLive = project.status === 'live';

  const body = (
    <>
      <div className="pj-card__main">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 3)' }}>
          <span
            style={{
              ...monoLabel,
              color: isLive ? 'var(--color-verified)' : 'var(--color-chalk-3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'calc(var(--spacing) * 2)',
            }}
          >
            <span className={isLive ? 'status-dot' : 'status-dot status-dot--idle'} aria-hidden="true" />
            {project.status.replace('-', ' ')}
          </span>
          {project.badge ? (
            <span style={{ ...chip, color: 'var(--color-signal)', borderColor: 'var(--color-signal)' }}>
              {project.badge}
            </span>
          ) : null}
        </div>

        <h2
          className="pj-clamp-2"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'var(--text-lg)',
            color: 'var(--color-chalk)',
            lineHeight: 1.3,
            minHeight: '2.6em',
            margin: 'calc(var(--spacing) * 4) 0 calc(var(--spacing) * 2)',
          }}
        >
          {project.title}
        </h2>

        <p
          className="pj-clamp-4"
          style={{ fontSize: 'var(--text-sm)', color: 'var(--color-chalk-2)', lineHeight: 1.7, margin: 0 }}
        >
          {project.description}
        </p>
      </div>

      <div className="pj-card__side">
        <div className="pj-card__spacer" />

        <div className="pj-tags">
          {project.tags.slice(0, wide ? undefined : VISIBLE_TAGS).map((t) => (
            <span key={t.label} style={chip}>
              {t.label}
            </span>
          ))}
          {!wide && extra > 0 ? <span style={{ ...chip, color: 'var(--color-chalk-3)' }}>+{extra}</span> : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'calc(var(--spacing) * 3)',
            borderTop: '1px solid var(--color-rule)',
            paddingTop: 'calc(var(--spacing) * 4)',
            marginTop: 'calc(var(--spacing) * 4)',
          }}
        >
          {project.liveUrl ? (
            <span
              style={{
                ...monoLabel,
                color: 'var(--color-verified)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'calc(var(--spacing) * 1.5)',
              }}
            >
              {PROJECTS_PAGE.viewLive} <ExternalLink size={11} />
            </span>
          ) : (
            <span style={monoLabel}>{PROJECTS_PAGE.viewPending}</span>
          )}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 2)' }}>
            {project.githubUrl ? (
              <span style={{ ...monoLabel, display: 'inline-flex', alignItems: 'center' }}>
                <Github size={12} />
              </span>
            ) : null}

            {detailHref ? (
              <ArrowRight className="pj-card__go" size={13} aria-hidden="true" />
            ) : (
              <ArrowUpRight className="pj-card__go" size={13} aria-hidden="true" />
            )}
          </span>
        </div>
      </div>
    </>
  );

  const motionProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION.enter, ease: EASE, delay: Math.min(index, 5) * STAGGER.tight },
    },
    viewport,
    className: wide ? 'panel pj-card pj-card--wide' : 'panel pj-card',
  };

  if (detailHref) {
    return (
      <MotionLink {...motionProps} to={detailHref}>
        {body}
      </MotionLink>
    );
  }

  return externalHref ? (
    <m.a {...motionProps} href={externalHref} target="_blank" rel="noopener noreferrer">
      {body}
    </m.a>
  ) : (
    <m.article {...motionProps}>{body}</m.article>
  );
};

const Projects = () => {
  const [types, setTypes] = useState<Set<ProjectType>>(new Set());
  const [stacks, setStacks] = useState<Set<string>>(new Set());
  const [statuses, setStatuses] = useState<Set<ProjectStatus>>(new Set());

  const active = types.size + stacks.size + statuses.size > 0;

  const filtered = useMemo(
    () =>
      PROJECTS.filter((p) => {
        if (types.size && !types.has(p.type)) return false;
        if (statuses.size && !statuses.has(p.status)) return false;
        if (stacks.size && ![...stacks].some((s) => usesStack(p, s))) return false;
        return true;
      }),
    [types, stacks, statuses]
  );

  const countFor = useMemo(() => {
    const matches = (
      p: Project,
      t: Set<ProjectType>,
      st: Set<string>,
      s: Set<ProjectStatus>
    ) => {
      if (t.size && !t.has(p.type)) return false;
      if (s.size && !s.has(p.status)) return false;
      if (st.size && ![...st].some((stack) => usesStack(p, stack))) return false;
      return true;
    };

    return {
      type: (t: ProjectType) =>
        PROJECTS.filter((p) => matches(p, new Set([t]), stacks, statuses)).length,
      stack: (s: string) =>
        PROJECTS.filter((p) => matches(p, types, new Set([s]), statuses)).length,
      status: (s: ProjectStatus) =>
        PROJECTS.filter((p) => matches(p, types, stacks, new Set([s]))).length,
    };
  }, [types, stacks, statuses]);

  const reset = () => {
    setTypes(new Set());
    setStacks(new Set());
    setStatuses(new Set());
  };

  return (
    <div style={{ minHeight: '100svh' }}>
      <PageMeta path="/projects" />

      <m.section
        variants={staggerContainer(STAGGER.loose, 0.05)}
        initial="hidden"
        animate="show"
        style={{ paddingTop: 'calc(var(--spacing) * 16)', paddingBottom: 'calc(var(--spacing) * 10)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <m.p variants={revealBody} style={{ ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }}>
            {PROJECTS_PAGE.eyebrow}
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
              {PROJECTS_PAGE.heading}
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
            {PROJECTS_PAGE.intro}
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
              margin: '0 0 calc(var(--spacing) * 7)',
            }}
          />

          <div className="pj-filters">
            <div className="pj-axis" role="group" aria-label={PROJECTS_PAGE.typeAxisLabel}>
              <span className="pj-axis__label" aria-hidden="true">{PROJECTS_PAGE.typeAxisLabel}</span>
              <button
                type="button"
                className="pj-toggle"
                aria-pressed={types.size === 0}
                onClick={() => setTypes(new Set())}
              >
                {PROJECTS_PAGE.allLabel}
              </button>
              {typeAxis.map((t) => {
                const n = countFor.type(t);
                const on = types.has(t);
                return (
                  <button
                    key={t}
                    type="button"
                    className="pj-toggle"
                    aria-pressed={on}
                    disabled={!on && n === 0}
                    title={!on && n === 0 ? PROJECTS_PAGE.noMatchHint : undefined}
                    onClick={() => setTypes((prev) => toggle(prev, t))}
                  >
                    {on ? <Check size={13} aria-hidden="true" /> : null}
                    {typeName(t)}
                  </button>
                );
              })}
            </div>

            <div className="pj-axis" role="group" aria-label={PROJECTS_PAGE.stackAxisLabel}>
              <span className="pj-axis__label" aria-hidden="true">{PROJECTS_PAGE.stackAxisLabel}</span>
              <button
                type="button"
                className="pj-toggle"
                aria-pressed={stacks.size === 0}
                onClick={() => setStacks(new Set())}
              >
                {PROJECTS_PAGE.allLabel}
              </button>
              {stackAxis.map((s) => {
                const n = countFor.stack(s);
                const on = stacks.has(s);
                return (
                  <button
                    key={s}
                    type="button"
                    className="pj-toggle"
                    aria-pressed={on}
                    disabled={!on && n === 0}
                    title={!on && n === 0 ? PROJECTS_PAGE.noMatchHint : undefined}
                    onClick={() => setStacks((prev) => toggle(prev, s))}
                  >
                    {on ? <Check size={13} aria-hidden="true" /> : null}
                    {s}
                  </button>
                );
              })}
            </div>

            {statusAxis.length > 1 ? (
              <div className="pj-axis" role="group" aria-label={PROJECTS_PAGE.statusAxisLabel}>
                <span className="pj-axis__label" aria-hidden="true">{PROJECTS_PAGE.statusAxisLabel}</span>
                <button
                  type="button"
                  className="pj-toggle"
                  aria-pressed={statuses.size === 0}
                  onClick={() => setStatuses(new Set())}
                >
                  {PROJECTS_PAGE.allLabel}
                </button>
                {statusAxis.map((s) => {
                  const n = countFor.status(s);
                  const on = statuses.has(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      className="pj-toggle"
                      aria-pressed={on}
                      disabled={!on && n === 0}
                      title={!on && n === 0 ? PROJECTS_PAGE.noMatchHint : undefined}
                      onClick={() => setStatuses((prev) => toggle(prev, s))}
                    >
                      {on ? <Check size={13} aria-hidden="true" /> : null}
                      {s}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="pj-results">
            <p style={{ margin: 0 }} aria-live="polite">
              {active
                ? fill(PROJECTS_PAGE.countSome, { shown: filtered.length, total: PROJECTS.length })
                : fill(PROJECTS_PAGE.countAll, { total: PROJECTS.length })}
            </p>
            {active ? (
              <button type="button" className="pj-clear" onClick={reset}>
                {PROJECTS_PAGE.resetLabel}
              </button>
            ) : null}
          </div>

          {filtered.length > 0 ? (
            <div className="pj-grid">
              {filtered.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  wide={filtered.length % 2 === 1 && i === filtered.length - 1}
                />
              ))}
            </div>
          ) : (
            <div className="pj-empty">
              <p style={{ ...monoLabel, color: 'var(--color-chalk)', marginBottom: 'calc(var(--spacing) * 3)' }}>
                {PROJECTS_PAGE.emptyHeading}
              </p>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-chalk-2)',
                  maxWidth: '46ch',
                  margin: '0 auto calc(var(--spacing) * 6)',
                  lineHeight: 1.7,
                }}
              >
                {PROJECTS_PAGE.emptyBody}
              </p>
              <button type="button" className="pj-clear" onClick={reset}>
                {PROJECTS_PAGE.resetLabel}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
