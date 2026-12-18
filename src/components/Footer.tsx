import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src="https://vintushtech.com/static/website/images/favicon.png"
            alt="vintushtech"
            width={28}
            height={28}
            style={{ borderRadius: 6, objectFit: 'contain', display: 'block', flexShrink: 0 }}
          />
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>
              Built by{' '}
              <a
                href="https://vintushtech.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-emerald)', textDecoration: 'none' }}
              >
                vintushtech.com
              </a>{' '}
              | 100% Ownership
            </strong>
            <div style={{ marginTop: 2, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Service Demo: SEBI Research Analyst (RA) Compliant Website &amp; Subscriber Portal - WCAG 2.2 AA &amp; IS 17802 Ready
            </div>
          </div>
        </div>

        <div className="footer-links">
          <a
            href="https://vintushtech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Home
          </a>
          <a
            href="https://vintushtech.com/services/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Services
          </a>
          <a
            href="https://vintushtech.com/services/pdf-drm-research-analysts/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            PDF DRM
          </a>
          <a
            href="https://vintushtech.com/contact/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Book Free 30-Min Consultation</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
