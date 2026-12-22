import { useCallback, useEffect, useRef, useState } from 'react';
import { SiteHeader } from './components/Header/SiteHeader';
import { PentestHero } from './components/PentestHero/PentestHero';
import { PentestRisks } from './components/PentestRisks/PentestRisks';
import { PentestPlans } from './components/PentestPlans/PentestPlans';
import {
  PentestFaq,
  PentestNews,
  PromoBanner,
  SiteFooter,
} from './components/PentestExtras/PentestExtras';
import { PentestCustomerSegments } from './components/PentestCustomerSegments/PentestCustomerSegments';
import { PentestProcess } from './components/PentestProcess/PentestProcess';
import { PentestDeliverables } from './components/PentestDeliverables/PentestDeliverables';
import { PentestRegistrationForm } from './components/PentestRegistrationForm/PentestRegistrationForm';

function scrollToRegistrationForm() {
  const el = document.getElementById('dang-ky');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function App() {
  const formRef = useRef(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleSelectPlanAndScroll = useCallback((planValue) => {
    if (planValue) {
      formRef.current?.selectPlan(planValue);
    }
    scrollToRegistrationForm();
  }, []);

  const handleQuickCheckDomain = useCallback((domain) => {
    if (domain) {
      formRef.current?.fillWebsite(domain);
    }
    scrollToRegistrationForm();
  }, []);

  useEffect(() => {
    if (!privacyOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen]);

  return (
    <div id="top">
      <SiteHeader onOpenOffer={scrollToRegistrationForm} />

      <main>
        <PentestHero onQuickCheckDomain={handleQuickCheckDomain} />
        <PentestRisks />
        <PentestPlans onRegisterPlan={handleSelectPlanAndScroll} />
        <PromoBanner onGoToForm={scrollToRegistrationForm} />
        <PentestCustomerSegments onGoToForm={handleSelectPlanAndScroll} />
        <PentestProcess />
        <PentestDeliverables />
        <PentestRegistrationForm
          ref={formRef}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
        <PentestFaq />
        <PentestNews />
      </main>

      <SiteFooter
        onGoToForm={scrollToRegistrationForm}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      {/* Privacy Policy Dialog */}
      {privacyOpen ? (
        <div
          className="ps-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div className="ps-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ps-modal__head">
              <h3 id="privacy-modal-title">
                Chính sách bảo vệ dữ liệu cá nhân
              </h3>
              <button
                type="button"
                className="ps-modal__close"
                aria-label="Đóng"
                onClick={() => setPrivacyOpen(false)}
              >
                ×
              </button>
            </div>
            <p className="ps-modal__body">
              MobiFone cam kết bảo mật tuyệt đối thông tin doanh nghiệp, mã số thuế, địa chỉ website và thông tin liên hệ của Quý khách theo quy định Nghị định 13/2023/NĐ-CP. Dữ liệu chỉ phục vụ xác thực điều kiện ưu đãi Vibrant HCMC, ký thỏa thuận bảo mật NDA và tư vấn kỹ thuật kiểm thử Pentest.
            </p>
            <div className="ps-modal__actions">
              <button
                type="button"
                className="ps-modal__submit"
                onClick={() => setPrivacyOpen(false)}
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
