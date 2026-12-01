import { useParams, useNavigate, Link } from 'react-router-dom';
import { toursData, getTripCategories, localizeTour } from '../data/toursData';
import TourImage from '../components/TourImage';
import { useLanguage } from '../providers/LanguageProvider';

export default function TourDetailsPage() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const { lang, t, formatPrice } = useLanguage();
  const categories = getTripCategories(lang);

  const rawTour = toursData.find((item) => item.id === tourId);

  if (!rawTour) {
    return (
      <div className="card state-box">
        <h2>{t.tourNotFoundTitle}</h2>
        <p>{t.tourNotFoundDesc}</p>
        <button className="btn-primary" onClick={() => navigate('/tours')}>{t.backToCatalog}</button>
      </div>
    );
  }

  const tour = localizeTour(rawTour, lang);

  return (
    <div className="card details-card">
      <div className="details-hero-media">
        <TourImage src={tour.image} alt={tour.title} category={tour.category} />
        <div className="details-hero-badges">
          <span className="badge category-badge">{categories[tour.category]}</span>
          <span className="media-score high">{t.ratingLabel} ★ {tour.rating}</span>
        </div>
      </div>

      <div className="details-body">
        <h2>{tour.title}</h2>
        <p className="region-text">📍 {t.regionLabel} <strong>{tour.region}</strong></p>

        <div className="details-specs-grid">
          <div className="spec-tile">
            <span className="spec-label">{t.specDuration}</span>
            <strong>{tour.recommendedDays} {t.daysShort}</strong>
          </div>
          <div className="spec-tile">
            <span className="spec-label">{t.specSeason}</span>
            <strong>{tour.season}</strong>
          </div>
          <div className="spec-tile">
            <span className="spec-label">{t.specBasePrice}</span>
            <strong>{formatPrice(tour.basePricePerDay, true)} / {t.daysShort}</strong>
          </div>
          <div className="spec-tile">
            <span className="spec-label">{t.specGuide}</span>
            <strong>{tour.guideIncluded ? t.guideIncludedText : t.guideOptionalText}</strong>
          </div>
        </div>

        <p className="details-desc">{tour.description}</p>

        {tour.highlights && (
          <div className="highlights-row" style={{ marginBottom: '20px' }}>
            {tour.highlights.map((item, i) => (
              <span key={i} className="highlight-chip">✓ {item}</span>
            ))}
          </div>
        )}

        <div className="form-actions">
          <Link to={`/requests/new?tourId=${tour.id}`} className="btn-primary">
            {t.bookThisTourBtn}
          </Link>
          <button className="btn-secondary" onClick={() => navigate('/tours')}>
            {t.backToCatalog}
          </button>
        </div>
      </div>
    </div>
  );
}