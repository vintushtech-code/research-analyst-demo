import { useEffect } from 'react';
import { X, FileCheck2, Accessibility } from 'lucide-react';

interface InvestorCharterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InvestorCharterModal({ isOpen, onClose }: InvestorCharterModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="charter-modal-title"
      >
        <div className="modal-header">
          <div>
            <span className="badge badge-info" style={{ marginBottom: 8 }}>
              <FileCheck2 size={13} aria-hidden="true" />
              <span>PDF/UA · 240 KB · Tagged Accessible Document</span>
            </span>
            <h2 id="charter-modal-title" className="section-title">
              Investor Charter - Research Analysts (SEBI)
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-subtle btn-sm"
            onClick={onClose}
            aria-label="Close Investor Charter modal"
          >
            <X size={16} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              padding: 16,
              borderRadius: 'var(--radius-inner)',
              background: 'var(--status-info-bg)',
              border: '1px solid var(--status-info-border)',
              color: 'var(--status-info-ink)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
              <Accessibility size={18} aria-hidden="true" />
              <span>Investors&apos; Right to Have Digital Accessibility (SEBI Circular - Dec 8, 2025)</span>
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '0.875rem', color: 'var(--ink-body)' }}>
              In accordance with SEBI&apos;s December 8, 2025 accessibility mandate, all Investor Charters,
              mandatory disclosures, and research portals engineered by <strong>vintushtech</strong> conform
              to <strong>WCAG 2.2 AA</strong>, <strong>IS 17802</strong>, and tagged <strong>PDF/UA</strong>{' '}
              standards for screen-reader and keyboard-only investors.
            </p>
          </div>

          <div>
            <h3 style={{ margin: '0 0 6px', fontSize: '1rem', color: 'var(--ink-primary)' }}>
              1. Vision &amp; Mission Statement
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem' }}>
              To provide unbiased, conflict-free, and research-backed equity insights to investors while
              maintaining complete transparency on fees, disclosures, and grievance redressal timelines.
            </p>
          </div>

          <div>
            <h3 style={{ margin: '0 0 6px', fontSize: '1rem', color: 'var(--ink-primary)' }}>
              2. Details of Business Transacted by the Research Analyst
            </h3>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: '0.875rem', display: 'grid', gap: 6 }}>
              <li>Publication of research reports and model portfolio notes on listed Indian equities.</li>
              <li>Disclosure of material conflicts of interest, ownership, and NISM certification status.</li>
              <li>Standardized MITC (Most Important Terms and Conditions) consent prior to onboarding.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 6px', fontSize: '1rem', color: 'var(--ink-primary)' }}>
              3. Grievance Redressal Mechanism
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem' }}>
              Investors may lodge complaints directly with the Nodal Officer, or escalate unresolved matters
              within 21 calendar days via SEBI <strong>SCORES 2.0</strong> or the{' '}
              <strong>SMART ODR</strong> portal.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Done Reading
          </button>
        </div>
      </div>
    </div>
  );
}
