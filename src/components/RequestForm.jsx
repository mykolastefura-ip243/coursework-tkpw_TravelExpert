import { useState } from 'react';
import { getTripCategories, toursData, localizeTour } from '../data/toursData';
import { useLanguage } from '../providers/LanguageProvider';

export default function RequestForm({ initialValues, onSubmit, onCancel }) {
  const { lang, t, currency, formatPrice, toDisplayAmount, toBaseUah } = useLanguage();
  const categories = getTripCategories(lang);

  const [formData, setFormData] = useState({
    tourId: initialValues?.tourId || '',
    destination: initialValues?.destination || '',
    tripType: initialValues?.tripType || 'excursion',
    days: initialValues?.days || 3,
    touristsCount: initialValues?.touristsCount || 2,
    budget: initialValues?.budget || 12000,
    needsGuide: initialValues?.needsGuide || false,
    notes: initialValues?.notes || ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTourSelect = (e) => {
    const selectedId = e.target.value;
    const rawTour = toursData.find((item) => item.id === selectedId);
    if (rawTour) {
      const foundTour = localizeTour(rawTour, lang);
      setFormData((prev) => ({
        ...prev,
        tourId: foundTour.id,
        destination: foundTour.title,
        tripType: foundTour.category,
        days: foundTour.recommendedDays,
        budget: foundTour.basePricePerDay * foundTour.recommendedDays * prev.touristsCount,
        needsGuide: foundTour.guideIncluded
      }));
    } else {
      setFormData((prev) => ({ ...prev, tourId: '' }));
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'budget') {
      setFormData((prev) => ({
        ...prev,
        budget: toBaseUah(value)
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.destination || formData.destination.trim().length < 3) {
      newErrors.destination = t.errDestination;
    }

    const daysNum = Number(formData.days);
    if (!daysNum || daysNum < 1 || daysNum > 30) {
      newErrors.days = t.errDays;
    }

    const touristsNum = Number(formData.touristsCount);
    if (!touristsNum || touristsNum < 1 || touristsNum > 20) {
      newErrors.touristsCount = t.errTourists;
    }

    const budgetNum = Number(formData.budget);
    const minRecommendedBudget = daysNum * touristsNum * 800;
    if (!budgetNum || budgetNum < minRecommendedBudget) {
      newErrors.budget = t.errBudget(touristsNum, daysNum, formatPrice(minRecommendedBudget, true));
    }

    if ((formData.tripType === 'active' || touristsNum >= 5) && !formData.needsGuide) {
      newErrors.needsGuide = t.errGuideRequired;
    }

    if (!formData.notes || formData.notes.trim().length < 5) {
      newErrors.notes = t.errNotes;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        days: daysNum,
        touristsCount: touristsNum,
        budget: budgetNum
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <div className="form-group">
        <label htmlFor="tourId">{t.formTemplateLabel}</label>
        <select id="tourId" name="tourId" value={formData.tourId} onChange={handleTourSelect}>
          <option value="">{t.formNoTemplate}</option>
          {toursData.map((raw) => {
            const tour = localizeTour(raw, lang);
            return (
              <option key={tour.id} value={tour.id}>
                {tour.title} ({formatPrice(tour.basePricePerDay)} / {t.daysShort})
              </option>
            );
          })}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="destination">{t.formDestinationLabel}</label>
          <input
            id="destination"
            name="destination"
            type="text"
            value={formData.destination}
            onChange={handleChange}
            placeholder={t.formDestinationPlaceholder}
            className={errors.destination ? 'input-error' : ''}
          />
          {errors.destination && <span className="error-text">{errors.destination}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="tripType">{t.formTripTypeLabel}</label>
          <select id="tripType" name="tripType" value={formData.tripType} onChange={handleChange}>
            {Object.entries(categories).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row three-cols">
        <div className="form-group">
          <label htmlFor="days">{t.formDaysLabel}</label>
          <input
            id="days"
            name="days"
            type="number"
            min="1"
            max="30"
            value={formData.days}
            onChange={handleChange}
            className={errors.days ? 'input-error' : ''}
          />
          {errors.days && <span className="error-text">{errors.days}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="touristsCount">{t.formTouristsLabel}</label>
          <input
            id="touristsCount"
            name="touristsCount"
            type="number"
            min="1"
            max="20"
            value={formData.touristsCount}
            onChange={handleChange}
            className={errors.touristsCount ? 'input-error' : ''}
          />
          {errors.touristsCount && <span className="error-text">{errors.touristsCount}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="budget">
            {currency === 'EUR' ? t.formBudgetLabelEur : t.formBudgetLabel}
          </label>
          <input
            id="budget"
            name="budget"
            type="number"
            step={currency === 'EUR' ? 10 : 500}
            value={toDisplayAmount(formData.budget)}
            onChange={handleChange}
            className={errors.budget ? 'input-error' : ''}
          />
          {errors.budget && <span className="error-text">{errors.budget}</span>}
        </div>
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            name="needsGuide"
            checked={formData.needsGuide}
            onChange={handleChange}
          />
          <span>{t.formGuideCheckbox}</span>
        </label>
        {errors.needsGuide && <span className="error-text">{errors.needsGuide}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="notes">{t.formNotesLabel}</label>
        <textarea
          id="notes"
          name="notes"
          rows="3"
          value={formData.notes}
          onChange={handleChange}
          placeholder={t.formNotesPlaceholder}
          className={errors.notes ? 'input-error' : ''}
        />
        {errors.notes && <span className="error-text">{errors.notes}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? t.formSavingBtn : t.formSaveBtn}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={isSubmitting}>
          {t.formCancelBtn}
        </button>
      </div>
    </form>
  );
}