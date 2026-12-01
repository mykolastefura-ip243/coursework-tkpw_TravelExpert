import { Link } from 'react-router-dom';
import { useLanguage } from '../providers/LanguageProvider';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="card state-box">
      <h2>{t.notFoundTitle}</h2>
      <p>{t.notFoundDesc}</p>
      <Link to="/" className="btn-primary">{t.goHomeBtn}</Link>
    </div>
  );
}