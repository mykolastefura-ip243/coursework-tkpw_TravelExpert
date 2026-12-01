import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toursData, getTripCategories, getMonths } from '../data/toursData';
import { evaluateTours, getExpertRulesInfo } from '../utils/expertEngine';
import TourImage from '../components/TourImage';
import { useToursMeta } from '../providers/ToursMetaProvider';
import { useLanguage } from '../providers/LanguageProvider';

export default function HomePage() {
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted } = useToursMeta();
  const { lang, t, currency, eurRate, formatPrice, toDisplayAmount, toBaseUah } = useLanguage();

  const categories = getTripCategories(lang);
  const months = getMonths(lang);
  const rulesInfo = getExpertRulesInfo(lang);

  const [preferences, setPreferences] = useState({
    category: 'any',
    month: new Date().getMonth() + 1,
    days: 4,
    touristsCount: 2,
    budget: 18000,
    needsGuide: true
  });

  const [showRulesModal, setShowRulesModal] = useState(false);
  const [expandedCardId, setExpandedCardId] = useState(null);

  const handlePrefChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'budget') {
      setPreferences((prev) => ({
        ...prev,
        budget: toBaseUah(value)
      }));
      return;
    }
    setPreferences((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' || name === 'month' ? Number(value) : value
    }));
  };

  const recommendations = useMemo(() => {
    return evaluateTours(toursData, preferences, lang, currency, eurRate).slice(0, 3);
  }, [preferences, lang, currency, eurRate]);

  const handleApplyRecommendation = (tour) => {
    const params = new URLSearchParams({
      tourId: tour.id,
      destination: tour.title,
      tripType: tour.category,
      days: String(preferences.days),
      touristsCount: String(preferences.touristsCount),
      budget: String(tour.estimatedCost),
      needsGuide: String(preferences.needsGuide || tour.guideIncluded)
    });
    navigate(`/requests/new?${params.toString()}`);
  };

  return (
    <div className="home-page">
      <section className="hero-banner visual-hero">
        <div className="hero-overlay">
          <span className="hero-pill">{t.heroPill}</span>
          <h2>{t.heroTitle}</h2>
          <p>{t.heroDesc}</p>
        </div>
      </section>

      <section className="card expert-panel">
        <div className="expert-panel-top">
          <h3>{t.expertPanelTitle}</h3>
          <button
            type="button"
            className="btn-outline-info"
            onClick={() => setShowRulesModal((prev) => !prev)}
          >
            {showRulesModal ? t.hideRulesBtn : t.showRulesBtn}
          </button>
        </div>

        {showRulesModal && (
          <div className="rules-knowledge-box">
            <h4>{t.rulesBoxTitle}</h4>
            <table className="rules-table">
              <thead>
                <tr>
                  <th>{t.ruleColCode}</th>
                  <th>{t.ruleColName}</th>
                  <th>{t.ruleColMax}</th>
                  <th>{t.ruleColLogic}</th>
                </tr>
              </thead>
              <tbody>
                {rulesInfo.map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.id}</strong></td>
                    <td>{r.name}</td>
                    <td><span className="badge category-badge">{r.maxPoints} {t.ptsUnit}</span></td>
                    <td>{r.condition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="form-row five-cols">
          <div className="form-group">
            <label htmlFor="exp-category">{t.labelCategory}</label>
            <select id="exp-category" name="category" value={preferences.category} onChange={handlePrefChange}>
              <option value="any">{t.anyCategory}</option>
              {Object.entries(categories).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="exp-month">{t.labelMonth}</label>
            <select id="exp-month" name="month" value={preferences.month} onChange={handlePrefChange}>
              {months.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="exp-days">{t.labelDays}</label>
            <input id="exp-days" type="number" name="days" min="1" max="30" value={preferences.days} onChange={handlePrefChange} />
          </div>

          <div className="form-group">
            <label htmlFor="exp-tourists">{t.labelTourists}</label>
            <input id="exp-tourists" type="number" name="touristsCount" min="1" max="20" value={preferences.touristsCount} onChange={handlePrefChange} />
          </div>

          <div className="form-group">
            <label htmlFor="exp-budget">
              {currency === 'EUR' ? t.labelBudgetEur : t.labelBudget}
            </label>
            <input
              id="exp-budget"
              type="number"
              name="budget"
              step={currency === 'EUR' ? 20 : 1000}
              min={currency === 'EUR' ? 20 : 1000}
              value={toDisplayAmount(preferences.budget)}
              onChange={handlePrefChange}
            />
          </div>
        </div>

        <div className="checkbox-group" style={{ marginTop: '6px' }}>
          <label>
            <input type="checkbox" name="needsGuide" checked={preferences.needsGuide} onChange={handlePrefChange} />
            <span>{t.labelNeedsGuideHome}</span>
          </label>
        </div>
      </section>

      <section className="recommendations-section">
        <div className="section-header">
          <h3>{t.top3Title}</h3>
          <Link to="/tours" className="link-accent">{t.viewAllCatalog}</Link>
        </div>

        <div className="cards-grid">
          {recommendations.map((tour, index) => {
            const isExpanded = expandedCardId === tour.id;
            const liked = isWishlisted(tour.id);

            return (
              <div key={tour.id} className="card tour-card">
                <div className="tour-card-media">
                  <TourImage src={tour.image} alt={tour.title} category={tour.category} />
                  <span className="media-rank">#{index + 1} {t.rankBadge}</span>
                  <button
                    type="button"
                    className={`wishlist-heart-btn ${liked ? 'active' : ''}`}
                    onClick={() => toggleWishlist(tour.id)}
                    title={liked ? t.removeFromWishlist : t.addToWishlist}
                  >
                    {liked ? '♥' : '♡'}
                  </button>
                  <span className={`media-score ${tour.score >= 80 ? 'high' : 'mid'}`}>
                    {t.matchLabel} {tour.score}%
                  </span>
                </div>

                <div className="tour-card-body">
                  <div className="tour-card-top">
                    <span className="badge category-badge">{categories[tour.category]}</span>
                    <span className="rating-pill">★ {tour.rating}</span>
                  </div>

                  <h4>{tour.title}</h4>
                  <p className="region-text">📍 {tour.region} • {tour.season}</p>

                  <div className="score-bar-track">
                    <div
                      className={`score-bar-fill ${tour.score >= 80 ? 'high' : 'mid'}`}
                      style={{ width: `${tour.score}%` }}
                    />
                  </div>

                  <p className="price-tag">
                    {t.estimatedCostLabel} <strong>{formatPrice(tour.estimatedCost, true)}</strong>
                  </p>

                  <div className="expert-reasons">
                    <strong>{t.expertConclusion}</strong>
                    <ul>
                      {tour.reasons.map((reason, idx) => (
                        <li key={idx}>✓ {reason}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className="btn-breakdown-toggle"
                      onClick={() => setExpandedCardId(isExpanded ? null : tour.id)}
                    >
                      {isExpanded ? t.hideBreakdown : t.showBreakdown}
                    </button>

                    {isExpanded && (
                      <div className="breakdown-details">
                        <div className="breakdown-section">
                          <span className="breakdown-title">{t.pointsBreakdownTitle}</span>
                          {tour.scoreBreakdown.map((b, i) => (
                            <div key={i} className="breakdown-row">
                              <span>{b.rule}</span>
                              <strong className={`pts-${b.status}`}>{b.earned}/{b.max} {t.ptsUnit}</strong>
                            </div>
                          ))}
                        </div>

                        <div className="breakdown-section">
                          <span className="breakdown-title">{t.costBreakdownTitle}</span>
                          <div className="breakdown-row">
                            <span>
                              {t.baseCostLabel} ({preferences.days} {t.daysShort} × {preferences.touristsCount} {t.peopleShort}):
                            </span>
                            <span>{formatPrice(tour.costBreakdown.baseTotal)}</span>
                          </div>
                          {tour.costBreakdown.guideFee > 0 && (
                            <div className="breakdown-row">
                              <span>{t.guideFeeLabel}</span>
                              <span>+{formatPrice(tour.costBreakdown.guideFee)}</span>
                            </div>
                          )}
                          {tour.costBreakdown.discountAmount > 0 && (
                            <div className="breakdown-row discount-row">
                              <span>{t.groupDiscountLabel}</span>
                              <span>-{formatPrice(tour.costBreakdown.discountAmount)}</span>
                            </div>
                          )}
                          <div className="breakdown-row total-row">
                            <span>{t.totalPayableLabel}</span>
                            <strong>{formatPrice(tour.costBreakdown.estimatedCost, true)}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="card-footer-actions">
                    <button className="btn-primary" onClick={() => handleApplyRecommendation(tour)}>
                      {t.btnApplyRequest}
                    </button>
                    <Link to={`/tours/${tour.id}`} className="btn-secondary">{t.btnDetails}</Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}