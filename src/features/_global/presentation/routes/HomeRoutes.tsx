import HomePage from '../pages/HomePage.tsx';
import { type RouteObject } from 'react-router-dom';
import { ErrorPage } from '../pages';

export const HomeRoutes: RouteObject[] = [
  {
    path: 'home',
    element: <HomePage />,
    hydrateFallbackElement: <p>Cargando...</p>,
    errorElement: <ErrorPage />,
  },
];
