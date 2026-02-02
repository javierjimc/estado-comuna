import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiCloseLine,
  RiMenuLine,
  RiSearchLine,
  RiSidebarFoldLine,
} from '@remixicon/react';
import * as RemixIcon from '@remixicon/react';
import { type FC } from 'react';
import {
  Disclosure,
  DisclosureButton,
  Menu,
  MenuButton,
  MenuItems,
  Popover,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/react';
import { Link, useLocation } from 'react-router-dom';
import CommandPalette from '../navigation/CommandPalette.tsx';
import { type IAppItem } from './Layout.tsx';

interface IHeaderProps {
  onSidebarToggle: () => void;
  onMenuToggle: () => void;
  apps: IAppItem;
  openSearch: boolean;
  setOpenSearch: (open: boolean) => void;
}

const Header: FC<IHeaderProps> = ({ onSidebarToggle, onMenuToggle, apps, setOpenSearch, openSearch }) => {
  // const { userData } = useUser();
  const { pathname } = useLocation();

  // const userNavigation = [
  //   {
  //     name: userData?.root ? 'Configuración - Admin' : 'Mi Perfil',
  //     href: userData?.root ? `${APP_INTRANET_URL}/admin/config` : `${APP_INTRANET_URL}/mi-perfil`,
  //   },
  //   // { name: 'Mis preferencias', href: '#' },
  //   { name: 'Cerrar sesión', href: `${APP_INTRANET_URL}/cerrar-sesion`, danger: true },
  // ];
  //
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

  return (
    <div className="flex flex-shrink-0 border-b border-white/20 lg:px-8">
      <button
        type="button"
        className="border-r border-white/20 px-4 text-gray-100 focus:ring-2 focus:ring-primary-500 focus:outline-none focus:ring-inset md:px-6 lg:hidden"
        onClick={onSidebarToggle}
      >
        <span className="sr-only">Abrir barra lateral</span>
        <RiSidebarFoldLine className="h-6 w-6" aria-hidden="true" />
      </button>
      <div className="relative flex h-16 w-full items-center justify-center border-white/20 lg:w-80 lg:justify-start lg:border-r">
        <h3 className="text-lg font-semibold text-white">Estado comuna</h3>
      </div>
      <button
        type="button"
        className="border-l border-white/20 px-4 text-gray-100 focus:ring-2 focus:ring-primary-500 focus:outline-none focus:ring-inset md:px-6 lg:hidden"
        onClick={onMenuToggle}
      >
        <span className="sr-only">Abrir menú</span>
        <RiMenuLine className="h-6 w-6" aria-hidden="true" />
      </button>
      <Disclosure as="nav" className="hidden w-full lg:block">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex items-center px-2 lg:px-0">
            <div className="hidden lg:ml-10 lg:block">
              <div className="flex space-x-8">
                <div
                  className={`${pathname === '/home' ? 'rounded-md bg-primary-600' : ''} flex h-8 w-16 items-center justify-center`}
                >
                  <Link to="/home" className="text-sm/6 text-white">
                    Inicio
                  </Link>
                </div>
                <div className="flex h-8 w-auto items-center justify-center">
                  <Popover>
                    {({ open }) => (
                      <>
                        <PopoverButton
                          className={`flex items-center gap-x-1 text-sm/6 text-white ${open ? 'underline decoration-2' : ''}`}
                        >
                          Aplicaciones
                          {!open ? (
                            <RiArrowDownSLine aria-hidden="true" className="size-5 flex-none text-gray-400" />
                          ) : (
                            <RiArrowUpSLine aria-hidden="true" className="size-5 flex-none text-gray-400" />
                          )}
                        </PopoverButton>

                        <PopoverPanel
                          transition
                          className="absolute inset-x-0 top-0 z-10 mt-[72px] max-w-4xl rounded-md bg-white shadow-lg ring-1 ring-gray-900/5 transition data-[closed]:-translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[enter]:ease-out data-[leave]:duration-150 data-[leave]:ease-in"
                        >
                          <div className="grid max-h-96 max-w-7xl grid-cols-1 gap-2 overflow-y-auto px-8 py-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-0 lg:grid-cols-3 lg:gap-4 xl:gap-8">
                            {Object.values(apps)
                              .filter(app => app.name !== 'Pre-Obligado' && !app.disabled)
                              .map(item => {
                                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                // @ts-expect-error
                                const Icon = RemixIcon[item.iconName];

                                return (
                                  <div
                                    key={item.name}
                                    className="group relative -mx-3 flex gap-6 rounded-lg p-3 text-sm/6 hover:bg-gray-50 sm:flex-col"
                                  >
                                    <div
                                      className={`flex size-11 flex-none items-center justify-center rounded-lg ${item.disabled ? 'bg-gray-100' : item.backgroundColor}`}
                                    >
                                      <Icon
                                        aria-hidden="true"
                                        className={`size-6 ${item.disabled ? 'text-gray-800' : item.textColor}`}
                                      />
                                    </div>
                                    <div>
                                      <Link
                                        to={item.url}
                                        className={`font-semibold text-gray-900 ${item.disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                        {...(item.disabled ? {} : { onClick: close })}
                                      >
                                        {item.name}
                                        <span className="absolute inset-0" />
                                      </Link>
                                      <p className="mt-1 text-gray-600">{item.description}</p>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        </PopoverPanel>
                      </>
                    )}
                  </Popover>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-1 justify-center px-2 lg:ml-6 lg:justify-end">
            <div className="grid w-full max-w-lg grid-cols-1 lg:max-w-xs">
              <CommandPalette isOpen={openSearch} closeCommandPalette={() => setOpenSearch(false)} />
              <div className="flex md:ml-0" onClick={() => setOpenSearch(true)}>
                <label htmlFor="search-field" className="sr-only">
                  Buscar
                </label>
                <div className="relative w-full text-primary-500">
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 ml-2 flex items-center"
                    aria-hidden="true"
                  >
                    <RiSearchLine className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <input
                    id="search-field"
                    name="search-field"
                    className="block w-full rounded-md border-transparent bg-primary-600 py-2 pr-3 pl-8 text-sm text-primary-50 placeholder:text-primary-500 focus:border-transparent focus:ring-0 focus:outline-none"
                    placeholder="Buscar..."
                    type="search"
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex lg:hidden">
            {/* Mobile menu button */}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md bg-primary-600 p-2 text-primary-200 hover:bg-primary-500/75 hover:text-white focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600 focus:outline-hidden">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <RiMenuLine aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <RiCloseLine aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="hidden lg:ml-4 lg:block">
            <div className="flex items-center">
              {/* Profile dropdown */}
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
                  className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-200 data-[enter]:ease-out data-[leave]:duration-75 data-[leave]:ease-in"
                >
                  <div className="absolute -top-[2px] left-[170px] -z-50 h-3 w-3 rotate-45 bg-white dark:border-gray-700 dark:bg-gray-800"></div>
                  {/* {userNavigation.map(item => (*/}
                  {/*  <MenuItem key={item.name}>*/}
                  {/*    <Link*/}
                  {/*      to={item.href}*/}
                  {/*      className={`block px-4 py-2 text-sm ${item.danger ? 'border-t text-red-600' : 'text-gray-700'} data-[focus]:bg-gray-100 data-[focus]:outline-none`}*/}
                  {/*    >*/}
                  {/*      {item.name}*/}
                  {/*    </Link>*/}
                  {/*  </MenuItem>*/}
                  {/* ))}*/}
                </MenuItems>
              </Menu>
            </div>
          </div>
        </div>
      </Disclosure>
    </div>
  );
};

export default Header;
