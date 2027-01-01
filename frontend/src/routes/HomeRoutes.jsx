import HomePage from '../pages/HomePage';
import GestionPage from '../pages/GestionPage';
import CoffeeSalesAdminPage from '../pages/CoffeeSalesAdminPage';
import PaymentHistoryPage from '../pages/PaymentHistoryPage';
import FarmsDetailsPage from '../pages/FarmsDetailsPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import CoffeeNewsPage from '../pages/CoffeeNewsPage';
import NotFoundPage from '../pages/NotFoundPage';

import ProtectedRoute from './ProtectedRoute';

const HomeRoutes = [
  {
    index: true,
    element: <HomePage />,
  },
  {
    path: 'table-gestion',
    element: <GestionPage />,
  },
  {
    path: 'table-sales',
    element: <CoffeeSalesAdminPage />,
  },
  {
    path: 'payment-history',
    element: <PaymentHistoryPage />,
  },
  {
    path: 'analytics',
    element: <AnalyticsPage />,
  },
  {
    path: 'coffee-news',
    element: <CoffeeNewsPage />,
  },
  {
    element: <ProtectedRoute allowedRoles={['PROPIETARIO']} />,
    children: [
      {
        path: 'farms-details',
        element: <FarmsDetailsPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default HomeRoutes;