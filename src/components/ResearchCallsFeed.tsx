import { useState } from 'react';
import {
  TrendingUp,
  PauseCircle,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  Clock,
} from 'lucide-react';
import { RESEARCH_CALLS, type CallAction } from '../data/demoData';
import { AdminHintPill } from './AdminHintPill';

type CallFilter = 'All Calls' | 'Active' | 'Closed' | 'Large Cap';

const FILTERS: CallFilter[] = ['All Calls', 'Active', 'Closed', 'Large Cap'];

function ActionBadge({ action }: { action: CallAction }) {
  if (action === 'BUY') {
    return (
      <span className="badge badge-success">
        <TrendingUp size={13} aria-hidden="true" />
        <span>BUY</span>
      </span>
    );
  }
  if (action === 'HOLD') {
    return (
      <span className="badge badge-warn">
        <PauseCircle size={13} aria-hidden="true" />
        <span>HOLD</span>
      </span>
    );
  }
  return (
    <span className="badge badge-exit">
      <TrendingDown size={13} aria-hidden="true" />
      <span>EXIT</span>
    </span>
  );
}

export function ResearchCallsFeed() {
  const [activeFilter, setActiveFilter] = useState<CallFilter>('All Calls');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filteredCalls = RESEARCH_CALLS.filter((call) => {
    if (activeFilter === 'All Calls') return true;
    if (activeFilter === 'Active') return call.status === 'Active';
    if (activeFilter === 'Closed') return call.status === 'Closed';
    if (activeFilter === 'Large Cap') return call.segment === 'Large Cap';
    return true;
  });

  const toggleRationale = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="section-stack">
      {/* Classic Light Split Hero Banner */}
      <section className="hero-banner" aria-labelledby="calls-feed-heading">
        <div className="hero-banner-content">
          <h1
            id="calls-feed-heading"
            style={{
              margin: 0,
              fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            Research Calls &amp; Model Portfolio Feed
          </h1>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
            SEBI-compliant equity recommendations with timestamped IST logs and conflict disclosures.
          </p>
          <div style={{ marginTop: 4 }}>
            <AdminHintPill text="Static Demo Data - Publish & update calls in real time from your vintushtech Admin Portal" />
          </div>
        </div>

        <div className="hero-banner-media">
          <img
            src="/images/hero-calls-desk.webp"
            alt="Dual monitor equity research desk overlooking financial district"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="card" aria-label="Research calls list">
        <div className="section-header">
          <div className="filter-row" role="group" aria-label="Filter research calls">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className="filter-pill"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {filteredCalls.map((call) => {
            const isOpen = Boolean(expandedIds[call.id]);
            const panelId = `rationale-panel-${call.id}`;

            return (
              <article
                key={call.id}
                className="card-surface"
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                        {call.ticker}
                      </h2>
                      <span className="badge">{call.segment}</span>
                      <span className="badge">{call.status}</span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                      {call.companyName}
                    </div>
                  </div>
                  <ActionBadge action={call.action} />
                </div>

                {/* Price & Horizon Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 10,
                    padding: 12,
                    borderRadius: 'var(--radius-inner)',
                    background: 'var(--bg-sage)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.84rem',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.74rem' }}>Entry Zone</div>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{call.entryZone}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.74rem' }}>Target</div>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{call.target}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.74rem' }}>Stop Loss</div>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{call.stopLoss}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.74rem' }}>Horizon</div>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{call.horizon}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  <Clock size={13} aria-hidden="true" />
                  <span>Published: {call.publishedAtIst}</span>
                </div>

                {/* SEBI Rationale Accordion */}
                <div>
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleRationale(call.id)}
                  >
                    <span>SEBI Rationale &amp; Conflict Disclosure</span>
                    {isOpen ? (
                      <ChevronUp size={16} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={16} aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div id={panelId} className="accordion-panel" style={{ display: 'grid', gap: 8 }}>
                      <div>
                        <strong>Research Thesis:</strong> {call.rationale.thesis}
                      </div>
                      <div>
                        <strong>Financial Interest in Subject Company:</strong>{' '}
                        <span className="badge">{call.rationale.financialInterest}</span>
                      </div>
                      <div>
                        <strong>Conflict Note:</strong> {call.rationale.conflictNote}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: 8 }}>
                        {call.rationale.disclaimer}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
