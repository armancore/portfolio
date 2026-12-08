import { Link, useParams } from 'react-router-dom';
import { m } from 'motion/react';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import PageMeta from '../components/seo/PageMeta';
import NotFound from './NotFound';
import { PROJECTS, PROJECT_DETAIL } from '../constants';
import { PROJECT_WRITEUPS } from '../constants/writeups';
import { STAGGER, revealBody, revealHeading, staggerContainer } from '../lib/motion';
import { chip, eyebrow, monoLabel, primaryAction, secondaryAction } from '../lib/styles';

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return <NotFound />;

  const writeup = PROJECT_WRITEUPS[project.slug ?? ''] ?? [];

  return (
    <div style={{ minHeight: '100svh' }}>
      <PageMeta path={`/projects/${project.slug}`} />

      <m.section
        variants={staggerContainer(STAGGER.loose, 0.05)}
        initial="hidden"
        animate="show"
        style={{
          paddingTop: 'calc(var(--spacing) * 16)',
          paddingBottom: 'calc(var(--spacing) * 20)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <m.div variants={revealBody} style={{ marginBottom: 'calc(var(--spacing) * 8)' }}>
            <Link
              to="/projects"
              className="link-quiet"
              style={{
                ...monoLabel,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'calc(var(--spacing) * 2)',
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              {PROJECT_DETAIL.back}
            </Link>
          </m.div>

          <m.p variants={revealBody} style={{ ...eyebrow, marginBottom: 'calc(var(--spacing) * 3)' }}>
            {project.num}
          </m.p>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(2.4rem, 6vw, 4.6rem)',
              color: 'var(--color-chalk)',
              letterSpacing: '-0.035em',
              lineHeight: 1.03,
              margin: 0,
              overflow: 'hidden',
            }}
          >
            <m.span variants={revealHeading} style={{ display: 'block' }}>
              {project.title}
            </m.span>
          </h1>

          <m.div variants={revealBody} className="project-layout">
            <p
              className="project-layout__lead"
              style={{
                fontSize: 'var(--text-lg)',
                color: 'var(--color-chalk)',
                lineHeight: 1.65,
                maxWidth: '62ch',
                margin: 0,
              }}
            >
              {project.longDescription}
            </p>

            <aside className="project-layout__aside" aria-label={PROJECT_DETAIL.factsLabel}>
              <div className="panel project-facts">
                <div style={{ display: 'grid', gap: 'calc(var(--spacing) * 3)', marginBottom: 'calc(var(--spacing) * 6)' }}>
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={primaryAction}>
                      {PROJECT_DETAIL.viewLive} <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span style={monoLabel}>{PROJECT_DETAIL.notDeployed}</span>
                  )}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-quiet"
                      style={secondaryAction}
                    >
                      <Github size={14} aria-hidden="true" /> {PROJECT_DETAIL.viewSource}
                    </a>
                  ) : (
                    <span style={{ ...monoLabel, textAlign: 'center' }}>{PROJECT_DETAIL.privateSource}</span>
                  )}
                </div>

                <dl style={{ margin: 0 }}>
                  <div className="project-facts__row" style={{ display: 'flex', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 3)' }}>
                    <dt style={monoLabel}>{PROJECT_DETAIL.typeLabel}</dt>
                    <dd style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-chalk)' }}>{project.type}</dd>
                  </div>
                  <div className="project-facts__row" style={{ display: 'flex', justifyContent: 'space-between', gap: 'calc(var(--spacing) * 3)' }}>
                    <dt style={monoLabel}>{PROJECT_DETAIL.statusLabel}</dt>
                    <dd
                      style={{
                        margin: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'calc(var(--spacing) * 2)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-chalk)',
                      }}
                    >
                      <span className={project.status === 'live' ? 'status-dot' : 'status-dot status-dot--idle'} aria-hidden="true" />
                      {project.status}
                    </dd>
                  </div>
                  <div className="project-facts__row">
                    <dt style={{ ...monoLabel, marginBottom: 'calc(var(--spacing) * 3)' }}>{PROJECT_DETAIL.stackLabel}</dt>
                    <dd style={{ margin: 0 }}>
                      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'calc(var(--spacing) * 1.5)', listStyle: 'none', margin: 0, padding: 0 }}>
                        {project.tags.map((t) => (
                          <li key={t.label} style={chip}>
                            {t.label}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>

                {project.badge ? (
                  <p style={{ ...chip, color: 'var(--color-signal)', borderColor: 'var(--color-signal)', margin: 'calc(var(--spacing) * 5) 0 0' }}>
                    {project.badge}
                  </p>
                ) : null}
              </div>
            </aside>

            {writeup.length > 0 ? (
              <div className="project-layout__body" style={{ maxWidth: '66ch' }}>
                {writeup.map((section) => (
                  <section key={section.heading} className="project-section">
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: 'var(--text-xl)',
                        color: 'var(--color-chalk)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.25,
                        margin: '0 0 calc(var(--spacing) * 4)',
                      }}
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((text) => (
                      <p
                        key={text.slice(0, 40)}
                        style={{
                          fontSize: 'var(--text-base)',
                          color: 'var(--color-chalk-2)',
                          lineHeight: 1.75,
                          margin: '0 0 calc(var(--spacing) * 4)',
                        }}
                      >
                        {text}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
            ) : null}
          </m.div>

        </div>
      </m.section>
    </div>
  );
};

export default ProjectDetail;
