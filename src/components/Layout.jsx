import { NavLink, Outlet, Link } from 'react-router-dom';
import { useToursMeta } from '../providers/ToursMetaProvider';
import { useLanguage } from '../providers/LanguageProvider';

export default function Layout() {
  const { wishlist } = useToursMeta();
  const { lang, switchLanguage, currency, switchCurrency, t } = useLanguage();

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="container header-content">
          <Link to="/" className="brand brand-link" title={t.navExpert}>
            <span className="brand-icon">🧭</span>
            <div>
              <h1>TravelExpert</h1>
              <p>{t.brandSubtitle}</p>
            </div>
          </Link>

          <nav className="main-nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {t.navExpert}
            </NavLink>
            <NavLink to="/tours" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {t.navCatalog}
            </NavLink>
            <Link to="/tours?fav=true" className="nav-link wishlist-nav-link" title={t.navWishlist}>
              ♥ {t.navWishlist} <span className="nav-counter">{wishlist.length}</span>
            </Link>
            <NavLink to="/requests" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {t.navRequests}
            </NavLink>
            <NavLink to="/requests/new" className={({ isActive }) => (isActive ? 'nav-link btn-nav active' : 'nav-link btn-nav')}>
              {t.navNewRequest}
            </NavLink>

            <div className="header-switchers">
              <div className="lang-switcher" role="group" aria-label="Currency switcher">
                <button
                  type="button"
                  className={`lang-btn ${currency === 'UAH' ? 'active' : ''}`}
                  onClick={() => switchCurrency('UAH')}
                >
                  UAH
                </button>
                <button
                  type="button"
                  className={`lang-btn ${currency === 'EUR' ? 'active' : ''}`}
                  onClick={() => switchCurrency('EUR')}
                >
                  EUR
                </button>
              </div>

              <div className="lang-switcher" role="group" aria-label="Language switcher">
                <button
                  type="button"
                  className={`lang-btn ${lang === 'uk' ? 'active' : ''}`}
                  onClick={() => switchLanguage('uk')}
                >
                  UA
                </button>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                  onClick={() => switchLanguage('en')}
                >
                  EN
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main className="container main-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>{t.footerText}</p>
        </div>
      </footer>
    </div>
  );
}