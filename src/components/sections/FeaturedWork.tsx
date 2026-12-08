import React from "react";
import { Link } from "react-router-dom";
import { m } from "motion/react";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { HOME_PAGE, PROJECTS } from "../../constants";
import {
  STAGGER,
  revealBody,
  revealCard,
  revealHeading,
  staggerContainer,
  viewport,
} from "../../lib/motion";
import { chip, eyebrow, monoLabel, sectionHeading } from "../../lib/styles";

const FeaturedWork = () => {
  const [lead, second] = [...PROJECTS]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 2);

  const renderLinks = (p: typeof lead) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid var(--color-rule)",
        paddingTop: "calc(var(--spacing) * 4)",
        marginTop: "auto",
        gap: "calc(var(--spacing) * 3)",
      }}
    >
      {p.liveUrl ? (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "calc(var(--spacing) * 1.5)",
            fontSize: "var(--text-sm)",
            color: "var(--color-verified)",
            textDecoration: "none",
          }}
        >
          <span className="status-dot" />
          Live Demo <ExternalLink size={11} />
        </a>
      ) : (
        <span style={chip}>{p.status || "In Progress"}</span>
      )}
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "calc(var(--spacing) * 4)",
        }}
      >
        {p.slug ? (
          <Link
            to={`/projects/${p.slug}`}
            className="link-quiet"
            style={{
              ...monoLabel,
              display: "inline-flex",
              alignItems: "center",
              gap: "calc(var(--spacing))",
              textDecoration: "none",
            }}
          >
            {HOME_PAGE.workDetails} <ArrowRight size={12} />
          </Link>
        ) : null}
        {p.githubUrl ? (
          <a
            href={p.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet"
            style={{
              ...monoLabel,
              display: "inline-flex",
              alignItems: "center",
              gap: "calc(var(--spacing))",
              textDecoration: "none",
            }}
          >
            <Github size={12} /> GitHub
          </a>
        ) : (
          <span style={monoLabel}>Private client code</span>
        )}
      </span>
    </div>
  );

  return (
    <m.section
      variants={staggerContainer(STAGGER.tight)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      style={{
        padding: "calc(var(--spacing) * 22) 0",
        borderTop: "1px solid var(--color-rule)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "calc(var(--spacing) * 13)",
            flexWrap: "wrap",
            gap: "calc(var(--spacing) * 3)",
          }}
        >
          <div>
            <m.p variants={revealBody} style={eyebrow}>
              {HOME_PAGE.workEyebrow}
            </m.p>
            <h2 style={{ ...sectionHeading, overflow: "hidden", margin: 0 }}>
              <m.span variants={revealHeading} style={{ display: "block" }}>
                {HOME_PAGE.workHeading}
              </m.span>
            </h2>
          </div>
          <m.div variants={revealBody}>
            <Link
              to="/projects"
              className="link-quiet"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "calc(var(--spacing) * 1.5)",
                fontSize: "var(--text-sm)",
                textDecoration: "none",
              }}
            >
              {HOME_PAGE.workCta} <ArrowRight size={13} />
            </Link>
          </m.div>
        </div>

        <div className="home-pair">
          {[lead, second].map((p, i) => (
            <m.article
              key={p.id}
              variants={revealCard(i)}
              className={`${i === 0 ? "home-pair__lead" : "home-pair__second"} panel`}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "calc(var(--spacing) * 1.5)",
                }}
              >
                <span style={chip}>{p.type}</span>
                {p.status ? <span style={chip}>{p.status}</span> : null}
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "var(--text-lg)",
                  color: "var(--color-chalk)",
                  lineHeight: 1.3,
                  margin: "calc(var(--spacing) * 4) 0 calc(var(--spacing) * 2)",
                }}
              >
                {p.slug ? (
                  <Link
                    to={`/projects/${p.slug}`}
                    className="link-quiet"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    {p.title}
                  </Link>
                ) : (
                  p.title
                )}
              </h3>
              <p
                style={{
                  fontSize: "var(--text-sm)",
                  color: "var(--color-chalk-2)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {p.description}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "calc(var(--spacing) * 1.5)",
                  margin: "calc(var(--spacing) * 5) 0",
                }}
              >
                {p.tags.map((t) => (
                  <span key={t.label} style={chip}>
                    {t.label}
                  </span>
                ))}
              </div>

              {renderLinks(p)}
            </m.article>
          ))}
        </div>
      </div>
    </m.section>
  );
};

export default FeaturedWork;
