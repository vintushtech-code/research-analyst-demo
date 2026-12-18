import { useEffect, useState } from 'react';
import { X, ShieldAlert, Lock, ArrowUpRight } from 'lucide-react';
import type { ProtectedReport } from '../data/demoData';

interface SecureReaderModalProps {
  report: ProtectedReport | null;
  subscriberName: string;
  subscriberEmail: string;
  paymentId: string;
  onClose: () => void;
}

export function SecureReaderModal({
  report,
  subscriberName,
  subscriberEmail,
  paymentId,
  onClose,
}: SecureReaderModalProps) {
  const [copyBlockedNotice, setCopyBlockedNotice] = useState(false);

  useEffect(() => {
    if (!report) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCopyBlockedNotice(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [report, onClose]);

  if (!report) return null;

  const handleClose = () => {
    setCopyBlockedNotice(false);
    onClose();
  };

  const watermarkText = `${subscriberName} · ${subscriberEmail} · ${paymentId}`;

  const handleBlockedAction = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setCopyBlockedNotice(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drm-reader-title"
        style={{ maxWidth: 820 }}
      >
        <div className="modal-header">
          <div>
            <span className="badge badge-info" style={{ marginBottom: 8 }}>
              <Lock size={12} aria-hidden="true" />
              <span>DRM Canvas Reader · PDF/UA · Device-Locked</span>
            </span>
            <h2 id="drm-reader-title" className="section-title">
              {report.title}
            </h2>
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: 2 }}>
              {report.category} · {report.pages} Pages · Published {report.publishedAtIst}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-subtle btn-sm"
            onClick={handleClose}
            aria-label="Close Secure Reader modal"
          >
            <X size={16} aria-hidden="true" />
            <span>Close (Esc)</span>
          </button>
        </div>

        {/* DRM Protection Notice Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            padding: '10px 14px',
            borderRadius: 'var(--radius-inner)',
            background: copyBlockedNotice ? 'var(--status-exit-bg)' : 'var(--bg-surface)',
            border: `1px solid ${copyBlockedNotice ? 'var(--status-exit-border)' : 'var(--border-subtle)'}`,
            color: copyBlockedNotice ? 'var(--status-exit-ink)' : 'var(--ink-muted)',
            fontSize: '0.8rem',
            marginBottom: 14,
          }}
          role="status"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldAlert size={15} aria-hidden="true" />
            <span>
              {copyBlockedNotice
                ? 'Action blocked: Right-click, text selection, and clipboard copy are disabled in DRM preview mode.'
                : 'Right-click & text copy disabled · Dynamic subscriber watermark active on every viewport.'}
            </span>
          </div>
          <span className="badge">Session: 1/1 Locked</span>
        </div>

        {/* Secure Watermarked Canvas */}
        <div
          className="drm-canvas-wrap"
          onContextMenu={handleBlockedAction}
          onCopy={handleBlockedAction}
          onCut={handleBlockedAction}
        >
          <div className="drm-watermark-layer" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, idx) => (
              <span key={idx}>{watermarkText}</span>
            ))}
          </div>

          <div style={{ position: 'relative', zIndex: 1, display: 'grid', gap: 16 }}>
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 12 }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                ArthaPulse Research Desk · SEBI Reg. INH000099999 (Demo)
              </div>
              <h3 style={{ margin: '4px 0 0', fontSize: '1.15rem', color: 'var(--ink-primary)' }}>
                Executive Research Summary
              </h3>
            </div>

            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-body)' }}>
              {report.summary}
            </p>

            <div className="grid-3">
              {report.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{metric.label}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 style={{ margin: '0 0 8px', fontSize: '0.95rem', color: 'var(--ink-primary)' }}>
                Key Institutional Takeaways
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: '0.86rem', display: 'grid', gap: 6 }}>
                {report.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div
              style={{
                fontSize: '0.76rem',
                color: 'var(--ink-muted)',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 10,
              }}
            >
              Licensed exclusively to <strong>{subscriberName}</strong> ({subscriberEmail}) · Payment Ref:{' '}
              <strong>{paymentId}</strong>. Unauthorized redistribution is tracked via forensic PDF watermarking.
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <a
            href="https://vintushtech.com/services/pdf-drm-research-analysts/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Explore vintushtech Anti-Piracy PDF Protection</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button type="button" className="btn btn-secondary btn-sm" onClick={handleClose}>
            Close Reader
          </button>
        </div>
      </div>
    </div>
  );
}
