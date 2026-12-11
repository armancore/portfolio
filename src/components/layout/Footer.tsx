import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Facebook, Instagram } from 'lucide-react';
import { m } from 'motion/react';
import { NAV_COPY, NAV_LINKS, SOCIAL_LINKS, PERSONAL_INFO, FOOTER_COPY, RESUME } from '../../constants';
import ArmanLogo from './ArmanLogo';
import { STAGGER, revealBody, staggerContainer, viewport } from '../../lib/motion';

const iconMap = {
  Github,
  Linkedin,
  Facebook,
  Instagram,
};

const scrollToTop = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = window.scrollY;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  // Some embedded viewers ignore smooth scrollTo; jump if nothing moved.
  window.setTimeout(() => {
    if (window.scrollY === start && start !== 0) window.scrollTo({ top: 0, behavior: 'instant' });
  }, 400);
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <m.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer(STAGGER.tight)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <m.div variants={revealBody} className="footer-top">
          <div className="footer-identity">
            <Link to="/" className="footer-wordmark">
              {/* Never folds into the orbit: the footer is always reached by scrolling. */}
              <ArmanLogo name={NAV_COPY.wordmark} collapseAfter={Infinity} />
            </Link>
            <p className="footer-blurb">{FOOTER_COPY.blurb}</p>
          </div>

          <nav aria-label={FOOTER_COPY.navLabel}>
            <p className="footer-heading">{FOOTER_COPY.pagesHeading}</p>
            <div className="footer-stack">
              {NAV_LINKS.map((link) => (
                <Link key={link.path} to={link.path} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label={FOOTER_COPY.socialLabel}>
            <p className="footer-heading">{FOOTER_COPY.socialHeading}</p>
            <div className="footer-stack">
              {SOCIAL_LINKS.map((social) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    {Icon ? <Icon size={14} strokeWidth={1.5} aria-hidden="true" /> : null}
                    {social.label}
                    <ArrowUpRight className="footer-link__out" size={12} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="footer-col--contact">
            <p className="footer-heading">{FOOTER_COPY.contactHeading}</p>
            <div className="footer-stack">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="footer-email">
                {PERSONAL_INFO.email}
              </a>
              <p className="footer-place">{PERSONAL_INFO.location}</p>
              <a href={RESUME.file} download={RESUME.downloadName} className="footer-link">
                <Download size={14} strokeWidth={1.5} aria-hidden="true" />
                {RESUME.download}
              </a>
            </div>
          </div>
        </m.div>

        <m.div variants={revealBody} className="footer-baseline">
          <p>
            © {year} {PERSONAL_INFO.name}
          </p>
          <button type="button" className="footer-top-link" onClick={scrollToTop}>
            {FOOTER_COPY.backToTop}
            <ArrowUp size={12} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </m.div>
      </m.div>
    </footer>
  );
};

export default Footer;
