import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toursData, getTripCategories, localizeTour } from '../data/toursData';
import { useToursMeta } from '../providers/ToursMetaProvider';
import { useLanguage } from '../providers/LanguageProvider';

export default function CompareModal() {
  const { compareIds, toggleCompare, clearCompare } = useToursMeta();
  const { lang, t, formatPrice } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  if (compareIds.length === 0) return null;

  const categories = getTripCategories(lang);
  const selectedTours = toursData
    .filter((item) => compareIds.includes(item.id))
    .map((item) => localizeTour(item, lang));

  return (
    <>
      <div className="compare-dock">
        <div className="container compare-dock-inner">
          <div className="compare-dock-info">
            <strong>{t.compareSelectedLabel} ({selectedTours.length}/3):</strong>
            <div className="compare-chips">
              {selectedTours.map((tour) => (
                <span key={tour.id} className="compare-chip">
                  {tour.title}
                  <button type="button" onClick={() => toggleCompare(tour.id)} aria-label="Remove">×</button>
                </span>
              ))}
            </div>
          </div>

          <div className="compare-dock-actions">
            <button
              type="button"
              className="btn-primary"
              disabled={selectedTours.length < 2}
              onClick={() => setIsOpen(true)}
            >
              {t.compareBtn} ({selectedTours.length})
            </button>
            <button type="button" className="btn-secondary" onClick={clearCompare}>
              {t.clearBtn}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t.compareModalTitle}</h3>
              <button type="button" className="btn-close-modal" onClick={() => setIsOpen(false)}>✕</button>
            </div>

            <div className="compare-table-wrapper">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>{t.compCriterion}</th>
                    {selectedTours.map((tour) => (
                      <th key={tour.id}>{tour.title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>{t.compCategory}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>{categories[tour.category]}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compRegion}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>{tour.region}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compPricePerDay}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>
                        <strong>{formatPrice(tour.basePricePerDay, true)}</strong>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compDuration}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>{tour.recommendedDays} {t.daysShort}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compBasePackage}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>
                        {formatPrice(tour.basePricePerDay * tour.recommendedDays, true)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compDifficulty}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>{tour.difficulty}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compGuide}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>{tour.guideIncluded ? t.compGuideYes : t.compGuideOpt}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compSeason}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>{tour.season}</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compRating}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>★ {tour.rating} / 5.0</td>
                    ))}
                  </tr>
                  <tr>
                    <td><strong>{t.compAction}</strong></td>
                    {selectedTours.map((tour) => (
                      <td key={tour.id}>
                        <Link
                          to={`/requests/new?tourId=${tour.id}`}
                          className="btn-primary"
                          onClick={() => setIsOpen(false)}
                        >
                          {t.btnOrder}
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}