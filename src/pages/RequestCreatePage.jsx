import { useNavigate, useSearchParams } from 'react-router-dom';
import { useRequests } from '../providers/RequestsProvider';
import { useLanguage } from '../providers/LanguageProvider';
import RequestForm from '../components/RequestForm';
import { toursData, localizeTour } from '../data/toursData';

export default function RequestCreatePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addRequest } = useRequests();
  const { lang, t } = useLanguage();

  const tourIdFromUrl = searchParams.get('tourId') || '';
  const rawTour = toursData.find((item) => item.id === tourIdFromUrl);
  const selectedTour = rawTour ? localizeTour(rawTour, lang) : null;

  const initialValues = {
    tourId: tourIdFromUrl,
    destination: searchParams.get('destination') || selectedTour?.title || '',
    tripType: searchParams.get('tripType') || selectedTour?.category || 'excursion',
    days: Number(searchParams.get('days')) || selectedTour?.recommendedDays || 3,
    touristsCount: Number(searchParams.get('touristsCount')) || 2,
    budget:
      Number(searchParams.get('budget')) ||
      (selectedTour ? selectedTour.basePricePerDay * selectedTour.recommendedDays * 2 : 12000),
    needsGuide:
      searchParams.get('needsGuide') === 'true' ||
      (selectedTour ? selectedTour.guideIncluded : false),
    notes: ''
  };

  const handleSubmit = async (formData) => {
    await addRequest(formData);
    navigate('/requests');
  };

  return (
    <div>
      <h2>{t.newRequestPageTitle}</h2>
      <RequestForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/requests')}
      />
    </div>
  );
}