import { useMemo } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useRequests } from '../providers/RequestsProvider';
import { getTripCategories } from '../data/toursData';
import { useLanguage } from '../providers/LanguageProvider';

export default function RequestsPage() {
  const { requests, deleteRequest, isLoading, error, refresh } = useRequests();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { lang, t, formatPrice } = useLanguage();
  const categories = getTripCategories(lang);

  const searchQuery = searchParams.get('q') || '';
  const filterGuide = searchParams.get('guide') === 'true';
  const filterType = searchParams.get('type') || 'all';
  const sortOrder = searchParams.get('sort') || 'budget_asc';

  const updateParams = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'false' || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const handleDelete = async (id) => {
    if (window.confirm(t.deleteConfirm)) {
      try {
        await deleteRequest(id);
      } catch (err) {
        alert(`${t.deleteError} ${err.message}`);
      }
    }
  };

  const analytics = useMemo(() => {
    if (requests.length === 0) {
      return { totalCount: 0, totalBudget: 0, avgDays: 0, topCategory: '—' };
    }
    const totalBudget = requests.reduce((sum, r) => sum + Number(r.budget || 0), 0);
    const totalDays = requests.reduce((sum, r) => sum + Number(r.days || 0), 0);
    const avgDays = (totalDays / requests.length).toFixed(1);

    const freq = {};
    requests.forEach((r) => {
      freq[r.tripType] = (freq[r.tripType] || 0) + 1;
    });
    const topKey = Object.keys(freq).reduce((a, b) => (freq[a] >= freq[b] ? a : b));

    return {
      totalCount: requests.length,
      totalBudget,
      avgDays,
      topCategory: categories[topKey] || topKey
    };
  }, [requests, categories]);

  const processedRequests = useMemo(() => {
    const filtered = requests.filter((req) => {
      const matchQuery =
        req.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.notes.toLowerCase().includes(searchQuery.toLowerCase());
      const matchGuide = filterGuide ? req.needsGuide === true : true;
      const matchType = filterType === 'all' ? true : req.tripType === filterType;
      return matchQuery && matchGuide && matchType;
    });

    return filtered.sort((a, b) => {
      if (sortOrder === 'budget_asc') return a.budget - b.budget;
      if (sortOrder === 'budget_desc') return b.budget - a.budget;
      if (sortOrder === 'days_asc') return a.days - b.days;
      return b.days - a.days;
    });
  }, [requests, searchQuery, filterGuide, filterType, sortOrder]);

  if (isLoading) {
    return (
      <div className="card state-box">
        <h3>{t.loadingRequestsTitle}</h3>
        <p>{t.loadingRequestsDesc}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card state-box error-box">
        <h3>{t.errorLoadTitle}</h3>
        <p>{error}</p>
        <button className="btn-primary" onClick={refresh}>{t.retryBtn}</button>
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="card state-box">
        <h3>{t.emptyRequestsTitle}</h3>
        <p>{t.emptyRequestsDesc}</p>
        <button className="btn-primary" onClick={() => navigate('/requests/new')}>
          {t.createFirstRequestBtn}
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>{t.requestsTitle}</h2>

      <div className="analytics-grid">
        <div className="analytics-card">
          <span className="analytics-label">{t.statTotalRequests}</span>
          <strong className="analytics-value">{analytics.totalCount}</strong>
        </div>
        <div className="analytics-card">
          <span className="analytics-label">{t.statTotalBudget}</span>
          <strong className="analytics-value">
            {formatPrice(analytics.totalBudget, true)}
          </strong>
        </div>
        <div className="analytics-card">
          <span className="analytics-label">{t.statAvgDuration}</span>
          <strong className="analytics-value">{analytics.avgDays} {t.daysShort}</strong>
        </div>
        <div className="analytics-card">
          <span className="analytics-label">{t.statTopCategory}</span>
          <strong className="analytics-value analytics-text-sm">{analytics.topCategory}</strong>
        </div>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          placeholder={t.searchRequestsPlaceholder}
          value={searchQuery}
          onChange={(e) => updateParams('q', e.target.value)}
        />

        <select value={filterType} onChange={(e) => updateParams('type', e.target.value)}>
          <option value="all">{t.allTripTypes}</option>
          {Object.entries(categories).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>

        <label className="inline-checkbox">
          <input
            type="checkbox"
            checked={filterGuide}
            onChange={(e) => updateParams('guide', e.target.checked ? 'true' : '')}
          />
          <span>{t.onlyWithGuide}</span>
        </label>

        <select value={sortOrder} onChange={(e) => updateParams('sort', e.target.value)}>
          <option value="budget_asc">{t.sortBudgetAsc}</option>
          <option value="budget_desc">{t.sortBudgetDesc}</option>
          <option value="days_asc">{t.sortDaysAsc}</option>
          <option value="days_desc">{t.sortDaysDesc}</option>
        </select>

        <button className="btn-secondary" onClick={() => setSearchParams({})}>
          {t.resetFiltersBtn}
        </button>
      </div>

      {processedRequests.length === 0 ? (
        <div className="card state-box">
          <p>{t.noFilteredRequests}</p>
        </div>
      ) : (
        <div className="requests-list">
          {processedRequests.map((req) => (
            <div key={req.id} className="card request-item">
              <div className="request-item-header">
                <div>
                  <span className="badge category-badge">{categories[req.tripType] || req.tripType}</span>
                  <h4>{req.destination}</h4>
                </div>
                <div className="request-budget">
                  {formatPrice(req.budget, true)}
                </div>
              </div>

              <div className="request-meta">
                <span>🗓 {t.reqDuration} <strong>{req.days} {t.daysShort}</strong></span>
                <span>👥 {t.reqTourists} <strong>{req.touristsCount} {t.peopleShort}</strong></span>
                <span>🧭 {t.reqGuide} <strong>{req.needsGuide ? t.reqGuideYes : t.reqGuideNo}</strong></span>
              </div>

              <p className="request-notes"><strong>{t.reqNotes}</strong> {req.notes}</p>

              <div className="card-footer-actions">
                <Link to={`/requests/${req.id}/edit`} className="btn-secondary">{t.editBtn}</Link>
                <button onClick={() => handleDelete(req.id)} className="btn-danger">{t.deleteBtn}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}