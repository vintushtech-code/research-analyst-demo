import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: '#ffffff' }}>
            Built by vintushtech | 100% Ownership
          </strong>
          <div style={{ marginTop: 4, fontSize: '0.78rem', color: '#cbd5e1' }}>
            SEBI Research Analyst (RA) Compliant Website &amp; Subscriber Portal Demo - WCAG 2.2 AA &amp; IS 17802 Ready
          </div>
        </div>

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
    </footer>
  );
}
