import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomePage from '@/pages/HomePage';
import PlatformPage from '@/pages/PlatformPage';
import MobileAppPage from '@/pages/MobileAppPage';
import SimulatorsPage from '@/pages/SimulatorsPage';
import PricingPage from '@/pages/PricingPage';
import AboutPage from '@/pages/AboutPage';
import NotFoundPage from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'platform', element: <PlatformPage /> },
      { path: 'app', element: <MobileAppPage /> },
      { path: 'simulators', element: <SimulatorsPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
