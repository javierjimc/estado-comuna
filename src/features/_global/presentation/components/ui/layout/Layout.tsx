import Sidebar, { type ISidebarItem } from './Sidebar.tsx';
import Header from './Header.tsx';
import { type ReactNode, useCallback, useEffect, useState } from 'react';

import { Drawer } from 'antd';
import { RiApps2Fill, RiArrowLeftSLine, RiCloseLine, RiSearchLine } from '@remixicon/react';
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItems } from '@headlessui/react';
import { Link } from 'react-router-dom';
import * as RemixIcon from '@remixicon/react';
import CommandPalette from '../navigation/CommandPalette.tsx';
import { Footer } from './Footer.tsx';

export interface IAppItem {
  [key: string]: {
    name: string;
    description: string;
    iconName: string;
    disabled: boolean;
    url: string;
    textColor: string;
    backgroundColor: string;
  };
}

interface ILayoutProps {
  sidebarItems: ISidebarItem[];
  children: ReactNode;
}

const Layout = ({ sidebarItems, children }: ILayoutProps) => {
  // const { userData } = useUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [appItems, setAppItems] = useState<IAppItem>({});
  const [openSearch, setOpenSearch] = useState<boolean>(false);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen(prev => !prev);
  }, []);

  // const user = useMemo(() => {
  //   if (userData?.root) {
  //     return {
  //       name: userData.tag,
  //       photo: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png',
  //     };
  //   }
  //
  //   return {
  //     name: `${userData?.employee?.person?.name || ''} ${userData?.employee?.person?.lastName || ''}`,
  //     photo: userData?.photo || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png',
  //   };
  // }, [userData]);
  //
  // const userNavigation = useMemo(
  //   () => [
  //     {
  //       name: userData?.root ? 'Configuración - Admin' : 'Mi Perfil',
  //       href: userData?.root ? `${APP_INTRANET_URL}/admin/config` : `${APP_INTRANET_URL}/mi-perfil`,
  //     },
  //     // { name: 'Mis preferencias', href: '#' },
  //     { name: 'Cerrar sesión', href: `${APP_INTRANET_URL}/cerrar-sesion`, danger: true },
  //   ],
  //   [userData?.root],
  // );

  useEffect(() => {
    // fetch(`${API_BASE_URL}/apps/${APP_ENVIRONMENT}`)
    //   .then(res => res.json())
    //   .then((data: IAppItem) => setAppItems(data))
    //   .catch(error => console.error(error));
    setAppItems({});
  }, []);

  return (
    <>
      <div className="min-h-full bg-primary-50 dark:bg-slate-700">
        <Sidebar items={sidebarItems} isOpen={sidebarOpen} toggleSidebar={toggleSidebar} apps={appItems} />
        <main className="flex min-h-screen flex-1 flex-col lg:pl-64">
          <div className="bg-primary-700 pb-56 lg:rounded-bl-2xl">
            <Header
              onSidebarToggle={toggleSidebar}
              onMenuToggle={toggleMenu}
              apps={appItems}
              openSearch={openSearch}
              setOpenSearch={setOpenSearch}
            />
          </div>
          {children}
          <Footer />
        </main>
        <Drawer
          size={256}
          title={
            <div className="flex h-16 flex-shrink-0 items-center justify-between gap-4 bg-primary-800 px-4 lg:justify-center">
              <button
                type="button"
                className="text-gray-100 focus:ring-2 focus:ring-primary-500 focus:outline-none focus:ring-inset lg:hidden"
                onClick={toggleMenu}
              >
                <span className="sr-only">Cerrar sidebar</span>
                <RiCloseLine className="h-6 w-6" aria-hidden="true" />
              </button>
              <Menu as="div" className="relative ml-3">
                <div>
                  <MenuButton className="relative flex max-w-xs items-center gap-4 rounded-full bg-transparent text-sm focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:outline-none">
                    <span className="absolute -inset-1.5" />
                    <span className="sr-only">Abrir menú usuario</span>
                    {/* <span className="text-white">{user.name}</span>*/}
                    {/* <img alt="" src={user.photo} className="size-8 rounded-full" />*/}
                  </MenuButton>
                </div>

                <MenuItems
                  transition
                  className="absolute right-0 z-10 mt-4 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-200 data-[enter]:ease-out data-[leave]:duration-75 data-[leave]:ease-in"
                >
                  <div className="absolute -top-[6px] left-[170px] h-3 w-3 rotate-45 bg-white dark:border-gray-700 dark:bg-gray-800"></div>
                  {/* {userNavigation.map(item => (*/}
                  {/*  <MenuItem key={item.name}>*/}
                  {/*    <Link*/}
                  {/*      to={item.href}*/}
                  {/*      className={`block px-4 py-2 text-sm ${item.danger ? 'border-t text-red-600' : 'text-gray-700'} data-[focus]:bg-gray-100 data-[focus]:outline-none`}*/}
                  {/*    >*/}
                  {/*      {item.name}*/}
                  {/*    </Link>*/}
                  {/*  </MenuItem>*/}
                  {/*))}*/}
                </MenuItems>
              </Menu>
            </div>
          }
          closable={false}
          onClose={toggleMenu}
          open={menuOpen}
          styles={{ header: { padding: 0 }, body: { padding: 0 } }}
          destroyOnHidden
        >
          <div className="flex h-full flex-grow flex-col overflow-y-auto rounded-tr-2xl bg-white dark:bg-gray-900">
            <nav className="mt-5 flex flex-1 flex-col overflow-y-auto" aria-label="Sidebar">
              <div className="space-y-1 px-2">
                <ul role="list" className="flex flex-1 flex-col gap-y-2">
                  <li>
                    <div className="flex flex-1 justify-center lg:ml-6 lg:justify-end">
                      <div className="grid w-full max-w-lg grid-cols-1 lg:max-w-xs">
                        <CommandPalette isOpen={openSearch} closeCommandPalette={() => setOpenSearch(false)} />
                        <div
                          className="flex md:ml-0"
                          onClick={() => {
                            setMenuOpen(false);
                            setOpenSearch(true);
                          }}
                        >
                          <label htmlFor="search-field" className="sr-only">
                            Buscar
                          </label>
                          <div className="relative w-full rounded-md border text-gray-500">
                            <div
                              className="pointer-events-none absolute inset-y-0 left-0 ml-2 flex items-center"
                              aria-hidden="true"
                            >
                              <RiSearchLine className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <input
                              id="search-field"
                              name="search-field"
                              className="block w-full rounded-md border-transparent py-2 pr-3 pl-8 text-sm text-gray-700 placeholder:text-gray-400 focus:border-transparent focus:ring-0 focus:outline-none"
                              placeholder="Buscar..."
                              type="search"
                              readOnly
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li>
                    <Disclosure as="div" className="border-r-4 border-primary-700">
                      <DisclosureButton className="group flex w-full items-center rounded-md p-2 text-left text-sm leading-6 font-medium text-gray-800 hover:bg-primary-100 dark:text-gray-300">
                        <RiArrowLeftSLine
                          aria-hidden="true"
                          className="mr-auto h-5 w-5 shrink-0 text-gray-400 group-data-[open]:rotate-90 group-data-[open]:text-gray-500"
                        />
                        <div className="flex items-center gap-2">
                          <span>Aplicaciones</span>
                          <RiApps2Fill className="h-6 w-6" />
                        </div>
                      </DisclosureButton>
                      <DisclosurePanel as="ul" className="px-2">
                        {Object.values(appItems)
                          .filter(app => app.name !== 'Pre-Obligado' && !app.disabled)
                          .map(app => {
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            // @ts-expect-error
                            const Icon = RemixIcon[app.iconName];

                            return (
                              <li className="border-b pr-2" key={app.name}>
                                <Link
                                  to={app.url}
                                  className="group flex items-center justify-end rounded-md py-2 pl-2 text-end text-sm leading-6 font-medium text-gray-800 hover:bg-primary-100 dark:text-gray-200"
                                >
                                  {app.name}
                                  <div
                                    className={`ml-2 flex size-6 flex-none items-center justify-center rounded-md ${app.disabled ? 'bg-gray-100' : app.backgroundColor}`}
                                  >
                                    <Icon
                                      aria-hidden="true"
                                      className={`size-5 ${app.disabled ? 'text-gray-800' : app.textColor}`}
                                    />
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                      </DisclosurePanel>
                    </Disclosure>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </Drawer>
      </div>
    </>
  );
};

export { Layout };
