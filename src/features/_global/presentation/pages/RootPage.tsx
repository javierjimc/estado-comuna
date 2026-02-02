import {
  Outlet,
  useLocation,
  useNavigation,
} from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { Layout, Spinner } from '../components';
import { sidebarItemsApp } from '../staticData';
// import { useNotification, useUser } from '@core/contexts';
// import { APP_INTRANET_URL } from '@core/constants';
// import { type loaderRootPage } from './datafetching/loaderRootPage.ts';
import { loadingIgnoredPaths } from './loadingIgnoredPaths.ts';

export const RootPage = () => {
  // const { data } = useLoaderData<typeof loaderRootPage>();
  // const { setNotification } = useNotification();
  // const { setUserData } = useUser();
  const { pathname } = useLocation();
  // const navigate = useNavigate();
  const navigation = useNavigation();
  const [isLoad, setIsLoad] = useState<boolean>(false);

  const sidebarItems = useMemo(
    () => sidebarItemsApp.map(item => ({ ...item, current: item.href !== '' && pathname.startsWith(item.href) })),
    [pathname],
  );

  useEffect(() => {
    if (navigation.state === 'idle') {
      setIsLoad(false);

      return;
    }

    const isIgnoredPath = loadingIgnoredPaths.some(ignoredPath => {
      return ignoredPath === navigation.location.pathname;
    });

    if (isIgnoredPath) {
      setIsLoad(false);

      return;
    }

    setIsLoad(true);
  }, [navigation]);

  // useEffect(() => {
  //   if (!data?.user) {
  //     window.location.href = `${APP_INTRANET_URL}/inicio-de-sesion`;
  //
  //     return;
  //   }
  //
  //   if (data?.user) {
  //     setUserData(data.user);
  //   }
  //
  //   if (pathname === '/' && data?.user.id) {
  //     navigate('/home');
  //
  //     return;
  //   }
  // }, [data, navigate, pathname, setNotification, setUserData]);

  return (
    <>
      <Layout sidebarItems={sidebarItems}>
        <Outlet />
      </Layout>
      {isLoad && <Spinner />}
    </>
  );
};
