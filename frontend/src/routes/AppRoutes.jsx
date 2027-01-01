import { Navigate } from 'react-router-dom';

import HomeLayout from '../layouts/HomeLayout';
import LoginPage from '../pages/LoginPage';
import UserRegisterPage from '../pages/UserRegisterPage';
import FarmRegisterPage from '../pages/FarmRegisterPage';
import FarmsPage from '../pages/FarmsPage';
import UnauthorizedPage from '../pages/UnauthorizedPage';
import NotFoundPage from '../pages/NotFoundPage';

import HomeRoutes from './HomeRoutes';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = [
  {
    path: '/',
    element: <LoginPage />,
  },
  {
    path: '/register-user',
    element: <UserRegisterPage />,
  },
  {
    path: '/register-farm',
    element: <FarmRegisterPage />,
  },
  {
    path: '/unauthorized',
    element: <UnauthorizedPage />,
  },
  {
    path: '/cpanel',
    element: <Navigate to="/unauthorized" replace />,
  },
  {
    path: '/reset-password',
    element: <Navigate to="/unauthorized" replace />,
  },
  {
    element: (
      <ProtectedRoute
        allowedRoles={['ADMINISTRADOR', 'PROPIETARIO']}
      />
    ),
    children: [
      {
        path: '/farms',
        element: <FarmsPage />,
      },
      {
        path: '/home',
        element: <HomeLayout />,
        children: HomeRoutes,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default AppRoutes;