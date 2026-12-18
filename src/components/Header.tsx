import { Check, Lock, ArrowUpRight } from 'lucide-react';

export type TabKey = 'public' | 'calls' | 'portal';

interface HeaderProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  isUnlocked: boolean;
}

export function Header({ activeTab, onTabChange, isUnlocked }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Left: vintushtech.com Brand + RA Demo Badge */}
        <div className="brand-group">
          <a
            href="https://vintushtech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="brand-logo-wrap"
            aria-label="Visit vintushtech.com main website"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect width="24" height="24" rx="6" fill="#065f46" />
              <path
                d="M7 8.5L12 16L17 8.5"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="brand-wordmark">vintushtech</span>
          </a>

          <span className="brand-divider" aria-hidden="true">
            |
          </span>

          <span className="partner-badge" aria-label="Research Analyst Service Demo">
            <span>RA</span>
          </span>

          <span className="live-demo-pill">
            <span className="live-dot" aria-hidden="true" />
            <span>LIVE DEMO</span>
          </span>
        </div>

        {/* Center: 3 View Tabs */}
        <nav className="nav-tabs" aria-label="Demo sections">
          <button
            type="button"
            className="nav-tab-btn"
            aria-selected={activeTab === 'public'}
            onClick={() => onTabChange('public')}
          >
            Public RA Website
          </button>

          <button
            type="button"
            className="nav-tab-btn"
            aria-selected={activeTab === 'calls'}
            onClick={() => onTabChange('calls')}
          >
            Research &amp; Calls
          </button>

          <button
            type="button"
            className="nav-tab-btn"
            aria-selected={activeTab === 'portal'}
            onClick={() => onTabChange('portal')}
          >
            <span>Subscriber Portal</span>
            {isUnlocked ? (
              <span className="tab-status-pill unlocked">
                <Check size={11} aria-hidden="true" />
                <span>Unlocked ✓</span>
              </span>
            ) : (
              <span className="tab-status-pill locked">
                <Lock size={11} aria-hidden="true" />
                <span>Locked</span>
              </span>
            )}
          </button>
        </nav>

        {/* Right: Main Website Links + Book Consultation CTA */}
        <div className="header-actions">
          <a
            href="https://vintushtech.com/services/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-site-link"
          >
            Services
          </a>
          <a
            href="https://vintushtech.com/contact/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Book Consultation</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
