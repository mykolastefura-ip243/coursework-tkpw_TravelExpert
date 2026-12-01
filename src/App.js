import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LanguageProvider from './providers/LanguageProvider';
import RequestsProvider from './providers/RequestsProvider';
import ToursMetaProvider from './providers/ToursMetaProvider';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ToursCatalogPage from './pages/ToursCatalogPage';
import TourDetailsPage from './pages/TourDetailsPage';
import RequestsPage from './pages/RequestsPage';
import RequestCreatePage from './pages/RequestCreatePage';
import RequestEditPage from './pages/RequestEditPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

export default function App() {
  return (
    <LanguageProvider>
      <RequestsProvider>
        <ToursMetaProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="tours" element={<ToursCatalogPage />} />
                <Route path="tours/:tourId" element={<TourDetailsPage />} />
                <Route path="requests" element={<RequestsPage />} />
                <Route path="requests/new" element={<RequestCreatePage />} />
                <Route path="requests/:requestId/edit" element={<RequestEditPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToursMetaProvider>
      </RequestsProvider>
    </LanguageProvider>
  );
}