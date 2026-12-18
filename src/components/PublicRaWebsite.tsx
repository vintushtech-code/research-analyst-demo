import { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  ExternalLink,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  LockOpen,
} from 'lucide-react';
import {
  FIRM_IDENTITY,
  COMPLAINT_DATA,
  SUBSCRIPTION_PLANS,
} from '../data/demoData';
import { AdminHintPill } from './AdminHintPill';
import { InvestorCharterModal } from './InvestorCharterModal';

interface PublicRaWebsiteProps {
  onSelectPlanAndGoToPortal: (planId: string) => void;
}

export function PublicRaWebsite({ onSelectPlanAndGoToPortal }: PublicRaWebsiteProps) {
  const [complaintPeriod, setComplaintPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [charterOpen, setCharterOpen] = useState(false);

  const rows = COMPLAINT_DATA[complaintPeriod];

  return (
    <div className="section-stack">
      {/* 1. Classic Light Split Hero Banner - RA Firm Identity */}
      <section className="hero-banner" aria-labelledby="firm-identity-heading">
        <div className="hero-banner-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-success">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>SEBI Reg. No: {FIRM_IDENTITY.sebiRegNo}</span>
            </span>
            <span className="badge badge-white">{FIRM_IDENTITY.entityType}</span>
          </div>

          <h1
            id="firm-identity-heading"
            style={{
              margin: 0,
              fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            {FIRM_IDENTITY.firmName}
          </h1>

          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
            Compliance Standard: <strong style={{ color: 'var(--ink-primary)' }}>{FIRM_IDENTITY.complianceFramework}</strong> |{' '}
            Engineered by <strong style={{ color: 'var(--ink-primary)' }}>{FIRM_IDENTITY.engineeredBy}</strong>
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            {FIRM_IDENTITY.statusPills.map((pill) => (
              <span key={pill} className="badge badge-white" style={{ color: 'var(--accent-emerald)' }}>
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>{pill}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="hero-banner-media">
          <img
            src="/images/hero-financial-district.webp"
            alt="Mumbai Financial District modern glass towers at sunrise"
            decoding="async"
            fetchPriority="high"
          />
          <span className="hero-media-tag">Mumbai / Financial District</span>
        </div>
      </section>

      {/* 2. Mandatory Complaint Status Table */}
      <section className="card" aria-labelledby="complaint-table-heading">
        <div className="section-header">
          <div>
            <h2 id="complaint-table-heading" className="section-title">
              Mandatory Complaint Status Table (SEBI Circular Format)
            </h2>
            <p className="section-subtitle">
              Transparent investor grievance tracking published monthly and annually.
            </p>
            <div style={{ marginTop: 10 }}>
              <AdminHintPill text="Static Demo Data - Update anytime from your vintushtech Admin Portal" />
            </div>
          </div>

          <div className="filter-row" role="group" aria-label="Complaint summary period">
            <button
              type="button"
              className="filter-pill"
              aria-pressed={complaintPeriod === 'monthly'}
              onClick={() => setComplaintPeriod('monthly')}
            >
              Monthly Summary
            </button>
            <button
              type="button"
              className="filter-pill"
              aria-pressed={complaintPeriod === 'annual'}
              onClick={() => setComplaintPeriod('annual')}
            >
              Annual Summary
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Complaint Source</th>
                <th scope="col">Received</th>
                <th scope="col">Resolved</th>
                <th scope="col">Pending &gt; 3 Months</th>
                <th scope="col">Avg Resolution (Days)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.source} className={row.isTotal ? 'total-row' : undefined}>
                  <td>{row.source}</td>
                  <td>{row.received}</td>
                  <td>{row.resolved}</td>
                  <td>
                    <span className="badge badge-success">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{row.pendingOver3Months} Pending ✓</span>
                    </span>
                  </td>
                  <td>{row.avgResolutionDays}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Investor Resources & Escalation Row */}
      <section aria-labelledby="disclosures-heading">
        <div className="section-header" style={{ marginBottom: 14 }}>
          <div>
            <h2 id="disclosures-heading" className="section-title">
              Investor resources
            </h2>
            <p className="section-subtitle">
              Direct access to SEBI Investor Charter, SCORES 2.0, SMART ODR, and Nodal Officer details.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {/* Investor Charter Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <img
                src="/images/resource-charter.webp"
                alt="Investor Charter accessible document illustration"
                className="card-media-img"
                loading="lazy"
                decoding="async"
              />
              <span className="badge badge-info" style={{ marginBottom: 10 }}>
                Dec 8, 2025 Circular Ready
              </span>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                Investor Charter
              </h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                Includes Investors&apos; Right to have digital accessibility, service standards, and grievance timelines.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setCharterOpen(true)}
              style={{ alignSelf: 'flex-start' }}
            >
              <FileText size={15} aria-hidden="true" />
              <span>Investor Charter (PDF/UA · 240 KB)</span>
            </button>
          </div>

          {/* SCORES 2.0 & SMART ODR Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <img
                src="/images/resource-scores.webp"
                alt="SCORES 2.0 and SMART ODR linked escalation portals illustration"
                className="card-media-img"
                loading="lazy"
                decoding="async"
              />
              <span className="badge badge-success" style={{ marginBottom: 10 }}>
                SEBI Escalation Portals
              </span>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                SCORES 2.0 &amp; SMART ODR
              </h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                Unsatisfied with our resolution? Lodge a grievance on SEBI SCORES 2.0 or initiate online conciliation via SMART ODR.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <a
                href="https://scores.sebi.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>SCORES 2.0</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a
                href="https://smartodr.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>SMART ODR</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Nodal Officer Contact Block */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <img
                src="/images/resource-nodal.webp"
                alt="Nodal Officer compliance support illustration"
                className="card-media-img"
                loading="lazy"
                decoding="async"
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <span className="badge badge-warn">
                  <UserCheck size={13} aria-hidden="true" />
                  <span>Nodal Officer</span>
                </span>
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                {FIRM_IDENTITY.nodalOfficer.name}
              </h3>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                {FIRM_IDENTITY.nodalOfficer.designation}
              </div>
              <div style={{ fontSize: '0.84rem', marginTop: 8 }}>
                <div>
                  Email:{' '}
                  <a
                    href={`mailto:${FIRM_IDENTITY.nodalOfficer.email}`}
                    style={{ color: 'var(--ink-primary)', fontWeight: 600 }}
                  >
                    {FIRM_IDENTITY.nodalOfficer.email}
                  </a>
                </div>
                <div>Phone: {FIRM_IDENTITY.nodalOfficer.phone}</div>
                <div style={{ color: 'var(--ink-muted)', fontSize: '0.78rem', marginTop: 2 }}>
                  {FIRM_IDENTITY.nodalOfficer.hours}
                </div>
              </div>
            </div>
            <a
              href={`mailto:${FIRM_IDENTITY.nodalOfficer.email}`}
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
            >
              <span>Contact Nodal Officer</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Subscription Plans Preview */}
      <section className="card" aria-labelledby="plans-preview-heading">
        <div className="section-header">
          <div>
            <h2 id="plans-preview-heading" className="section-title">
              Research Subscription Plans
            </h2>
            <p className="section-subtitle">
              Select a plan to test MITC consent and Razorpay Test Mode checkout in the Subscriber Portal.
            </p>
            <div style={{ marginTop: 10 }}>
              <AdminHintPill />
            </div>
          </div>
        </div>

        <div className="grid-3">
          {SUBSCRIPTION_PLANS.map((plan, idx) => {
            const isFeatured = idx === 1;
            const cardClass = isFeatured ? 'plan-card-featured' : 'plan-card-soft';
            const btnClass = 'btn btn-primary';

            return (
              <div
                key={plan.id}
                className={cardClass}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                    <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className={`badge ${isFeatured ? 'badge-success' : 'badge-info'}`}>
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {plan.priceLabel}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: 14 }}>
                    {plan.billingCycle}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', display: 'grid', gap: 6 }}>
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className={btnClass}
                  onClick={() => onSelectPlanAndGoToPortal(plan.id)}
                  style={{ width: '100%' }}
                >
                  <LockOpen size={15} aria-hidden="true" />
                  <span>Subscribe &amp; Unlock Portal (Test Mode)</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        <p
          style={{
            margin: '16px 0 0',
            padding: '12px 14px',
            borderRadius: 'var(--radius-inner)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.8rem',
            color: 'var(--ink-muted)',
          }}
        >
          <strong>SEBI Fee &amp; Refund Disclosure:</strong> Fees are charged strictly in compliance with SEBI (Research Analysts) Regulations, 2014. Pro-rata refund applies on unexpired subscription periods upon written cancellation request as per MITC terms. Payment gateway fees, if any, are non-refundable.
        </p>
      </section>

      <InvestorCharterModal isOpen={charterOpen} onClose={() => setCharterOpen(false)} />
    </div>
  );
}
