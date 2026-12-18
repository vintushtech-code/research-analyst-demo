import { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Header, type TabKey } from './components/Header';
import { Footer } from './components/Footer';
import { PublicRaWebsite } from './components/PublicRaWebsite';
import { ResearchCallsFeed } from './components/ResearchCallsFeed';
import { SubscriberPortal } from './components/SubscriberPortal';
import { DEFAULT_SUBSCRIBER } from './data/demoData';

const STORAGE_KEYS = {
  unlocked: 'vintushtech_ra_demo_unlocked',
  paymentId: 'vintushtech_ra_demo_payment_id',
  planId: 'vintushtech_ra_demo_plan_id',
  name: 'vintushtech_ra_demo_name',
  email: 'vintushtech_ra_demo_email',
};

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('public');

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    return sessionStorage.getItem(STORAGE_KEYS.unlocked) === 'true';
  });

  const [paymentId, setPaymentId] = useState<string>(() => {
    return sessionStorage.getItem(STORAGE_KEYS.paymentId) || 'pay_test_Vintush999';
  });

  const [selectedPlanId, setSelectedPlanId] = useState<string>(() => {
    return sessionStorage.getItem(STORAGE_KEYS.planId) || DEFAULT_SUBSCRIBER.planId;
  });

  const [subscriberName, setSubscriberName] = useState<string>(() => {
    return sessionStorage.getItem(STORAGE_KEYS.name) || DEFAULT_SUBSCRIBER.name;
  });

  const [subscriberEmail, setSubscriberEmail] = useState<string>(() => {
    return sessionStorage.getItem(STORAGE_KEYS.email) || DEFAULT_SUBSCRIBER.email;
  });

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.unlocked, String(isUnlocked));
  }, [isUnlocked]);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.paymentId, paymentId);
  }, [paymentId]);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.planId, selectedPlanId);
  }, [selectedPlanId]);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.name, subscriberName);
  }, [subscriberName]);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.email, subscriberEmail);
  }, [subscriberEmail]);

  const handleSelectPlanAndGoToPortal = (planId: string) => {
    setSelectedPlanId(planId);
    setActiveTab('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockSuccess = (pid: string) => {
    setPaymentId(pid);
    setIsUnlocked(true);
  };

  const handleResetLock = () => {
    setIsUnlocked(false);
    sessionStorage.removeItem(STORAGE_KEYS.unlocked);
  };

  return (
    <div id="top" className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to Main Content
      </a>

      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isUnlocked={isUnlocked}
      />

      <main id="main-content" className="main-content" tabIndex={-1}>
        <div className="container">
          <div className="demo-warning-banner" role="note" aria-label="Demo Data Disclaimer">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div>
              <strong>Demo Disclaimer:</strong> All firm details, SEBI registration numbers, stock calls,
              and reports shown here are fictional static demo data for preview purposes only.{' '}
              <strong>Do not use this information for real stock trading or investment decisions.</strong>
            </div>
          </div>

          {activeTab === 'public' && (
            <PublicRaWebsite onSelectPlanAndGoToPortal={handleSelectPlanAndGoToPortal} />
          )}

          {activeTab === 'calls' && <ResearchCallsFeed />}

          {activeTab === 'portal' && (
            <SubscriberPortal
              isUnlocked={isUnlocked}
              subscriberName={subscriberName}
              subscriberEmail={subscriberEmail}
              selectedPlanId={selectedPlanId}
              paymentId={paymentId}
              onChangeName={setSubscriberName}
              onChangeEmail={setSubscriberEmail}
              onChangePlan={setSelectedPlanId}
              onUnlockSuccess={handleUnlockSuccess}
              onResetLock={handleResetLock}
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
