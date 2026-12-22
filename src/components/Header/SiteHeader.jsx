import { useCallback, useEffect, useState } from 'react';
import './SiteHeader.css';

const NAV_ITEMS = [
  { id: 'thuc-trang', label: 'Rủi ro AI', href: '#thuc-trang' },
  { id: 'so-sanh', label: '2 Phương án', href: '#so-sanh' },
  { id: 'nganh-nghe', label: 'Khách hàng', href: '#nganh-nghe' },
  { id: 'quy-trinh', label: 'Quy trình', href: '#quy-trinh' },
  { id: 'dau-ra', label: '07 Đầu ra', href: '#dau-ra' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

/* Self-hosted crisp MobiFone wordmark SVG (no external Wikimedia hotlink) */
const MOBIFONE_LOGO = (
  <svg
    className="sh-brand__svg"
    viewBox="0 0 132 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="MobiFone"
  >
    <text
      x="66"
      y="20"
      textAnchor="middle"
      fontFamily="'Be Vietnam Pro', system-ui, -apple-system, sans-serif"
      fontSize="21"
      fontWeight="800"
      letterSpacing="-0.6"
    >
      <tspan fill="#0060AF">mobi</tspan>
      <tspan fill="#E52521">fone</tspan>
    </text>
  </svg>
);

export function SiteHeader({ onOpenOffer }) {
  const [activeNav, setActiveNav] = useState('thuc-trang');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveNav(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 12;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = useCallback((event, item) => {
    setActiveNav(item.id);
    setMobileOpen(false);
    const target = document.getElementById(item.id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOfferClick = useCallback(() => {
    setMobileOpen(false);
    if (onOpenOffer) {
      onOpenOffer();
      return;
    }
    const formTarget = document.getElementById('dang-ky');
    if (formTarget) {
      formTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [onOpenOffer]);

  return (
    <header className={`sh-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="sh-container">
        {/* Left: MobiFone Logo + Cyber Security */}
        <a href="#top" className="sh-brand" aria-label="MobiFone Cyber Security — Trang chủ">
          <span className="sh-brand__badge">{MOBIFONE_LOGO}</span>
          <span className="sh-brand__divider" aria-hidden="true" />
          <span className="sh-brand__unit">Cyber Security</span>
        </a>

        {/* Center: 6 Uniform Navigation Links */}
        <nav className="sh-nav" aria-label="Điều hướng chính">
          <ul className="sh-nav__list">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <li key={item.id} className="sh-nav__item">
                  <a
                    href={item.href}
                    className={`sh-nav__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, item)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="sh-actions">
          <button
            type="button"
            className="sh-cta"
            onClick={handleOfferClick}
          >
            Nhận ưu đãi 80%
          </button>

          <button
            type="button"
            className={`sh-menu-btn ${mobileOpen ? 'is-open' : ''}`}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            aria-controls="sh-mobile-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="sh-menu-btn__bar" />
            <span className="sh-menu-btn__bar" />
            <span className="sh-menu-btn__bar" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="sh-mobile-drawer"
        className={`sh-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="sh-drawer__inner">
          <ul className="sh-drawer__list">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    className={`sh-drawer__link ${isActive ? 'is-active' : ''}`}
                    onClick={(event) => handleNavClick(event, item)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            className="sh-drawer__cta"
            onClick={handleOfferClick}
          >
            Nhận ưu đãi 80%
          </button>
        </div>
      </div>
    </header>
  );
}
