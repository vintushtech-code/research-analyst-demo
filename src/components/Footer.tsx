import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img
            src="https://vintushtech.com/static/website/images/favicon.png"
            alt="vintushtech"
            width={30}
            height={30}
            style={{ borderRadius: 6, objectFit: 'contain', display: 'block', flexShrink: 0 }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <strong style={{ color: 'var(--ink-primary)', fontSize: '0.92rem' }}>
                Built by{' '}
                <a
                  href="https://vintushtech.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-emerald)', textDecoration: 'none' }}
                >
                  vintushtech.com
                </a>
              </strong>
              <span className="badge badge-info" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                100% Ownership
              </span>
            </div>
            <div style={{ marginTop: 3, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Service Demo: SEBI Research Analyst (RA) Website &amp; Subscriber Portal · WCAG 2.2 AA &amp; IS 17802 Ready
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
            vintushtech.com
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
