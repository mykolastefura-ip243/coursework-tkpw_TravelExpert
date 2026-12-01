import { useParams, useNavigate } from 'react-router-dom';
import { useRequests } from '../providers/RequestsProvider';
import { useLanguage } from '../providers/LanguageProvider';
import RequestForm from '../components/RequestForm';

export default function RequestEditPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const { requests, updateRequest, isLoading } = useRequests();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="card state-box">
        <h3>{t.loadingRequestsTitle}</h3>
      </div>
    );
  }

  const existing = requests.find((r) => r.id === requestId);

  if (!existing) {
    return (
      <div className="card state-box">
        <h3>{t.requestNotFound404}</h3>
        <button className="btn-primary" onClick={() => navigate('/requests')}>
          {t.backToListBtn}
        </button>
      </div>
    );
  }

  const handleSubmit = async (formData) => {
    await updateRequest(requestId, formData);
    navigate('/requests');
  };

  return (
    <div>
      <h2>{t.editRequestPageTitle} #{existing.id}</h2>
      <RequestForm
        initialValues={existing}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/requests')}
      />
    </div>
  );
}