import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  FileLock2,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Eye,
} from 'lucide-react';
import {
  SUBSCRIPTION_PLANS,
  PROTECTED_REPORTS,
  type ProtectedReport,
} from '../data/demoData';
import { AdminHintPill } from './AdminHintPill';
import { SecureReaderModal } from './SecureReaderModal';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpaySuccessResponse) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

interface SubscriberPortalProps {
  isUnlocked: boolean;
  subscriberName: string;
  subscriberEmail: string;
  selectedPlanId: string;
  paymentId: string;
  onChangeName: (val: string) => void;
  onChangeEmail: (val: string) => void;
  onChangePlan: (planId: string) => void;
  onUnlockSuccess: (paymentId: string) => void;
  onResetLock: () => void;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function SubscriberPortal({
  isUnlocked,
  subscriberName,
  subscriberEmail,
  selectedPlanId,
  paymentId,
  onChangeName,
  onChangeEmail,
  onChangePlan,
  onUnlockSuccess,
  onResetLock,
}: SubscriberPortalProps) {
  const [mitcAccepted, setMitcAccepted] = useState(true);
  const [confirmationModal, setConfirmationModal] = useState<{
    paymentId: string;
    planName: string;
    amountLabel: string;
  } | null>(null);
  const [activeReport, setActiveReport] = useState<ProtectedReport | null>(null);
  const [isLoadingCheckout, setIsLoadingCheckout] = useState(false);

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? SUBSCRIPTION_PLANS[0];

  const razorpayTestKey = import.meta.env.VITE_RAZORPAY_TEST_KEY as string | undefined;

  useEffect(() => {
    if (!confirmationModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmationModal(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [confirmationModal]);

  const triggerSimulatedPayment = (customId = 'pay_test_Vintush999') => {
    onUnlockSuccess(customId);
    setConfirmationModal({
      paymentId: customId,
      planName: selectedPlan.name,
      amountLabel: selectedPlan.priceLabel,
    });
  };

  const handleRazorpayCheckout = async () => {
    if (!mitcAccepted) return;

    if (!razorpayTestKey) {
      triggerSimulatedPayment('pay_test_Vintush999');
      return;
    }

    setIsLoadingCheckout(true);
    const loaded = await loadRazorpayScript();
    setIsLoadingCheckout(false);

    if (!loaded || !window.Razorpay) {
      triggerSimulatedPayment('pay_test_Vintush999');
      return;
    }

    const rzp = new window.Razorpay({
      key: razorpayTestKey,
      amount: selectedPlan.amountInr * 100,
      currency: 'INR',
      name: 'ArthaPulse Research Desk',
      description: `${selectedPlan.name} (Razorpay Test Mode)`,
      prefill: {
        name: subscriberName,
        email: subscriberEmail,
      },
      theme: {
        color: '#065f46',
      },
      handler: (response) => {
        const pid = response.razorpay_payment_id || 'pay_test_Vintush999';
        triggerSimulatedPayment(pid);
      },
    });

    rzp.open();
  };

  return (
    <div className="section-stack">
      {!isUnlocked ? (
        /* LOCKED STATE */
        <>
          <section className="hero-banner" aria-labelledby="portal-locked-heading">
            <div className="hero-banner-content">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge badge-warn">
                  <Lock size={13} aria-hidden="true" />
                  <span>Subscriber Vault Locked</span>
                </span>
                <span className="badge badge-success">
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>KYC &amp; MITC Consent: Verified ✓</span>
                </span>
              </div>

              <h1
                id="portal-locked-heading"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                  fontWeight: 700,
                  color: 'var(--ink-primary)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                }}
              >
                Subscriber Onboarding &amp; Razorpay Test Mode Checkout
              </h1>

              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                Flow: <strong style={{ color: 'var(--ink-primary)' }}>KYC/MITC Consent Verified</strong> -&gt;{' '}
                <strong style={{ color: 'var(--ink-primary)' }}>Razorpay Test Mode Payment</strong> -&gt;{' '}
                <strong style={{ color: 'var(--ink-primary)' }}>Instant Subscriber Vault Access</strong>
              </p>
            </div>

            <div className="hero-banner-media">
              <img
                src="/images/hero-checkout-lock.webp"
                alt="Secure padlock and verified checkmark glassmorphism illustration"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </section>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Pre-filled Demo Subscriber Form */}
            <div className="card" style={{ display: 'grid', gap: 14 }}>
              <div className="field-group">
                <label htmlFor="sub-name" className="field-label">
                  Subscriber Full Name (Pre-filled Demo)
                </label>
                <input
                  id="sub-name"
                  type="text"
                  className="field-input"
                  value={subscriberName}
                  onChange={(e) => onChangeName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="sub-email" className="field-label">
                  Subscriber Email (Used for Dynamic Watermark)
                </label>
                <input
                  id="sub-email"
                  type="email"
                  className="field-input"
                  value={subscriberEmail}
                  onChange={(e) => onChangeEmail(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="sub-plan" className="field-label">
                  Selected Subscription Plan
                </label>
                <select
                  id="sub-plan"
                  className="field-select"
                  value={selectedPlanId}
                  onChange={(e) => onChangePlan(e.target.value)}
                >
                  {SUBSCRIPTION_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} - {plan.priceLabel}
                    </option>
                  ))}
                </select>
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--status-success-bg)',
                  border: '1px solid var(--status-success-border)',
                  color: 'var(--status-success-ink)',
                }}
              >
                <input
                  type="checkbox"
                  checked={mitcAccepted}
                  onChange={(e) => setMitcAccepted(e.target.checked)}
                  style={{ marginTop: 3 }}
                />
                <span>
                  I confirm <strong>KYC &amp; SEBI MITC</strong> (Most Important Terms and Conditions)
                  consent and understand investments are subject to market risks.
                </span>
              </label>
            </div>

            {/* Checkout Summary & Dual-Mode Buttons */}
            <div className="plan-card-featured" style={{ display: 'grid', gap: 16 }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Order Summary</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink-primary)', marginTop: 2 }}>
                  {selectedPlan.name}
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--ink-primary)', marginTop: 4 }}>
                  {selectedPlan.priceLabel}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  {selectedPlan.billingCycle}
                </div>
              </div>

              <div
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: '#ffffff',
                  border: '1px solid var(--accent-emerald-border)',
                  fontSize: '0.8rem',
                  color: 'var(--accent-emerald)',
                }}
              >
                {razorpayTestKey
                  ? 'VITE_RAZORPAY_TEST_KEY detected: Clicking Pay will open the live Razorpay Test Mode modal.'
                  : 'No VITE_RAZORPAY_TEST_KEY configured: Both buttons below run the instant Razorpay Test Mode simulation.'}
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!mitcAccepted || isLoadingCheckout}
                  onClick={handleRazorpayCheckout}
                >
                  <CreditCard size={16} aria-hidden="true" />
                  <span>
                    {isLoadingCheckout
                      ? 'Opening Razorpay Test Mode...'
                      : `Pay ${selectedPlan.priceLabel} via Razorpay (Test Mode)`}
                  </span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={!mitcAccepted}
                  onClick={() => triggerSimulatedPayment('pay_test_Vintush999')}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>1-Click Simulate Test Payment</span>
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* UNLOCKED STATE */
        <>
          <section className="hero-banner" aria-labelledby="portal-unlocked-heading">
            <div className="hero-banner-content">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge badge-success">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>Subscription Active (Razorpay Test Mode)</span>
                </span>
                <span className="badge badge-info">
                  <FileLock2 size={13} aria-hidden="true" />
                  <span>Device Lock: 1/1</span>
                </span>
                <span className="badge badge-success">
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>MITC &amp; KYC: Verified ✓</span>
                </span>
              </div>

              <h1
                id="portal-unlocked-heading"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                  fontWeight: 700,
                  color: 'var(--ink-primary)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                }}
              >
                Subscriber Research Vault
              </h1>

              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Welcome, <strong style={{ color: 'var(--ink-primary)' }}>{subscriberName}</strong> ({subscriberEmail}) · Payment ID:{' '}
                <strong style={{ color: 'var(--ink-primary)' }}>{paymentId}</strong>
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 4 }}>
                <AdminHintPill text="Static Demo Data - Upload & manage reports from your vintushtech Admin Portal" />
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={onResetLock}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Reset Demo Lock</span>
                </button>
              </div>
            </div>

            <div className="hero-banner-media">
              <img
                src="/images/hero-vault.webp"
                alt="Protected digital research reports vault illustration"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </section>

          <section aria-label="Protected research reports">
            <div className="grid-3">
              {PROTECTED_REPORTS.map((report) => (
                <article
                  key={report.id}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}
                >
                  <div>
                    <img
                      src={report.imageUrl}
                      alt={report.title}
                      className="card-media-img"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="badge badge-info" style={{ marginBottom: 10 }}>
                      PDF/UA · Watermarked · Device-Locked
                    </span>
                    <h2 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                      {report.title}
                    </h2>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: 8 }}>
                      {report.category} · {report.pages} Pages · {report.fileSize}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-body)' }}>
                      {report.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setActiveReport(report)}
                    style={{ width: '100%' }}
                  >
                    <Eye size={15} aria-hidden="true" />
                    <span>Read Securely (DRM Preview)</span>
                  </button>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Razorpay Test Mode Confirmation Modal */}
      {confirmationModal && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmationModal(null);
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rzp-confirm-title"
            style={{ maxWidth: 480 }}
          >
            <div className="modal-header">
              <div>
                <span className="badge badge-success" style={{ marginBottom: 8 }}>
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>Razorpay Test Mode</span>
                </span>
                <h2 id="rzp-confirm-title" className="section-title">
                  Payment Captured (Test Mode)
                </h2>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gap: 10,
                padding: 14,
                borderRadius: 'var(--radius-inner)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.875rem',
              }}
            >
              <div>
                <strong>Payment ID:</strong> {confirmationModal.paymentId}
              </div>
              <div>
                <strong>Status:</strong> Captured (Test Mode)
              </div>
              <div>
                <strong>Plan:</strong> {confirmationModal.planName} ({confirmationModal.amountLabel})
              </div>
              <div>
                <strong>Subscriber:</strong> {subscriberName} ({subscriberEmail})
              </div>
            </div>

            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setConfirmationModal(null)}
              >
                Enter Subscriber Vault
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Secure DRM Canvas Reader Modal */}
      <SecureReaderModal
        report={activeReport}
        subscriberName={subscriberName}
        subscriberEmail={subscriberEmail}
        paymentId={paymentId}
        onClose={() => setActiveReport(null)}
      />
    </div>
  );
}
