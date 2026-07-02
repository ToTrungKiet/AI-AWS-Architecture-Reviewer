import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

// Layout
import MainLayout from '../layouts/MainLayout';

// Pages
import DashboardPage from '../pages/Dashboard/DashboardPage';
import UploadPage from '../pages/Upload/UploadPage';
import ReviewProgressPage from '../pages/ReviewProgress/ReviewProgressPage';
import HistoryPage from '../pages/History/HistoryPage';
import ReportPage from '../pages/Report/ReportPage';
import SettingsPage from '../pages/Settings/SettingsPage';
import NotFoundPage from '../pages/NotFound/NotFoundPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.UPLOAD} element={<UploadPage />} />
        <Route path={ROUTES.PROGRESS} element={<ReviewProgressPage />} />
        <Route path={ROUTES.HISTORY} element={<HistoryPage />} />
        <Route path={ROUTES.REPORT} element={<ReportPage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
