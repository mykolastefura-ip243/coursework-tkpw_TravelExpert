import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toursData, getTripCategories, localizeTour } from '../data/toursData';
import TourImage from '../components/TourImage';
import CompareModal from '../components/CompareModal';
import { useToursMeta } from '../providers/ToursMetaProvider';
import { useLanguage } from '../providers/LanguageProvider';

export default function ToursCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  const { wishlist, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useToursMeta();
  const { lang, t, formatPrice } = useLanguage();
  const categories = getTripCategories(lang);
  const onlyFavorites = searchParams.get('fav') === 'true';

  const handleToggleFavFilter = (checked) => {
    const next = new URLSearchParams(searchParams);
    if (checked) next.set('fav', 'true');
    else next.delete('fav');
    setSearchParams(next, { replace: true });
  };

  const filteredTours = useMemo(() => {
    return toursData
      .map((item) => localizeTour(item, lang))
      .filter((tour) => {
        const matchCat = selectedCategory === 'all' || tour.category === selectedCategory;
        const matchText =
          tour.title.toLowerCase().includes(search.toLowerCase()) ||
          tour.region.toLowerCase().includes(search.toLowerCase());
        const matchFav = onlyFavorites ? wishlist.includes(tour.id) : true;
        return matchCat && matchText && matchFav;
      });
  }, [selectedCategory, search, onlyFavorites, wishlist, lang]);

  return (
    <div>
      <h2>{t.catalogTitle}</h2>

      <div className="filters-bar">
        <input
          type="text"
          placeholder={t.searchCatalogPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="all">{t.allCategories}</option>
          {Object.entries(categories).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>

        <label className="inline-checkbox">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => handleToggleFavFilter(e.target.checked)}
          />
          <span>{t.onlyFavoritesLabel}</span>
        </label>
      </div>

      {filteredTours.length === 0 ? (
        <div className="card state-box">
          <p>{onlyFavorites ? t.emptyFavorites : t.emptyCatalogSearch}</p>
          {onlyFavorites && (
            <button
              type="button"
              className="btn-secondary"
              style={{ marginTop: '12px' }}
              onClick={() => handleToggleFavFilter(false)}
            >
              {t.showAllToursBtn}
            </button>
          )}
        </div>
      ) : (
        <div className="cards-grid">
          {filteredTours.map((tour) => {
            const liked = isWishlisted(tour.id);
            const compared = isCompared(tour.id);

            return (
              <div key={tour.id} className="card tour-card">
                <div className="tour-card-media">
                  <TourImage src={tour.image} alt={tour.title} category={tour.category} />
                  <span className="media-rank">★ {tour.rating}</span>
                  <button
                    type="button"
                    className={`wishlist-heart-btn ${liked ? 'active' : ''}`}
                    onClick={() => toggleWishlist(tour.id)}
                    title={liked ? t.removeFromWishlist : t.addToWishlist}
                  >
                    {liked ? '♥' : '♡'}
                  </button>
                  <span className="media-duration">{tour.recommendedDays} {t.daysShort}</span>
                </div>

                <div className="tour-card-body">
                  <div className="tour-card-top">
                    <span className="badge category-badge">{categories[tour.category]}</span>
                    <span className="difficulty-text">{t.difficultyLabel} {tour.difficulty}</span>
                  </div>

                  <h4>{tour.title}</h4>
                  <p className="region-text">📍 {tour.region}</p>
                  <p className="tour-short-desc">{tour.description}</p>

                  {tour.highlights && (
                    <div className="highlights-row">
                      {tour.highlights.map((item, i) => (
                        <span key={i} className="highlight-chip">{item}</span>
                      ))}
                    </div>
                  )}

                  <p className="price-tag">
                    <strong>{formatPrice(tour.basePricePerDay, true)}</strong> {t.perDayPerson}
                  </p>

                  <div className="card-footer-actions">
                    <Link to={`/requests/new?tourId=${tour.id}`} className="btn-primary">{t.btnOrder}</Link>
                    <Link to={`/tours/${tour.id}`} className="btn-secondary">{t.btnDetails}</Link>
                    <button
                      type="button"
                      className={`btn-compare ${compared ? 'active' : ''}`}
                      onClick={() => toggleCompare(tour.id)}
                    >
                      {compared ? t.btnComparing : t.btnCompare}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CompareModal />
    </div>
  );
}