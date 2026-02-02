import { NotFoundPage, RootPage } from '../pages';
import { HomeRoutes } from './HomeRoutes.tsx';
import { type RouteObject } from 'react-router-dom';

export const GlobalRoutes: RouteObject[] = [
  {
    path: '/',
    element: <RootPage />,
    hydrateFallbackElement: <p></p>,
    // loader: loaderRootPage,
    // shouldRevalidate: () => {
    //   return true;
    // },
    children: [...HomeRoutes, ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];
