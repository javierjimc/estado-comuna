import { type RemixiconComponentType, RiArrowRightSLine, RiCircleFill, RiCloseLine } from '@remixicon/react';
import { createElement, type FC } from 'react';
import { Link } from 'react-router-dom';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { type IAppItem } from './Layout.tsx';

export interface ISidebarItem {
  key: string;
  title: string;
  href: string;
  icon: RemixiconComponentType;
  iconColor: string;
  current?: boolean | null;
  children?: ISidebarItem[];
}

interface ISidebarProps {
  items: ISidebarItem[];
  isOpen: boolean;
  apps?: IAppItem | null;
  toggleSidebar: () => void;
}

const Sidebar: FC<ISidebarProps> = ({ items, isOpen, toggleSidebar }) => {
  const classNames = (...classes: string[]) => classes.filter(Boolean).join(' ');

  return (
    <>
      <div
        className={classNames(
          'fixed inset-y-0 z-40 flex w-64 flex-col bg-primary-700 transition-transform duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:flex',
        )}
      >
        <div className="flex h-16 flex-shrink-0 items-center justify-between gap-4 px-4 lg:justify-center">
          <Link to="/home" onClick={toggleSidebar}>
            <img className="h-9 w-auto" src="/assets/img.png" alt="logo" />
          </Link>

          <button
            type="button"
            className="text-gray-100 focus:ring-2 focus:ring-primary-500 focus:outline-none focus:ring-inset lg:hidden"
            onClick={toggleSidebar}
          >
            <span className="sr-only">Cerrar sidebar</span>
            <RiCloseLine className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-grow flex-col overflow-y-auto rounded-tr-2xl bg-white dark:bg-gray-900">
          <nav className="mt-5 flex flex-1 flex-col overflow-y-auto" aria-label="Sidebar">
            <div className="space-y-1 px-2">
              <ul role="list" className="flex flex-1 flex-col gap-y-2">
                {items.map(item => (
                  <li key={item.key}>
                    {!item.children ? (
                      <Link
                        to={item.href}
                        onClick={toggleSidebar}
                        className={classNames(
                          item.current
                            ? 'bg-primary-500/20 text-primary-700 dark:text-primary-100'
                            : 'text-primary-800 hover:bg-primary-50 dark:text-primary-300',
                          'group flex items-center rounded-md px-2 py-2 text-sm leading-6 font-medium',
                        )}
                      >
                        {createElement(item.icon, {
                          className: classNames(
                            item.current ? 'text-primary-700' : item.iconColor,
                            'mr-3 h-6 w-6 flex-shrink-0',
                          ),
                          'aria-hidden': 'true',
                        })}
                        {item.title}
                      </Link>
                    ) : (
                      <Disclosure as="div">
                        <DisclosureButton
                          className={classNames(
                            item.current
                              ? 'bg-primary-500/20 text-primary-700 dark:text-primary-100'
                              : 'text-primary-800 hover:bg-primary-50 dark:text-primary-300',
                            'group flex w-full items-center rounded-md p-2 text-left text-sm leading-6 font-medium',
                          )}
                        >
                          {createElement(item.icon, {
                            className: classNames(
                              item.current ? 'text-primary-700' : item.iconColor,
                              'mr-3 h-6 w-6 flex-shrink-0',
                            ),
                            'aria-hidden': 'true',
                          })}
                          {item.title}
                          <RiArrowRightSLine
                            aria-hidden="true"
                            className="ml-auto h-5 w-5 shrink-0 text-gray-400 group-data-[open]:rotate-90 group-data-[open]:text-gray-500"
                          />
                        </DisclosureButton>
                        <DisclosurePanel as="ul" className="mt-1 px-2">
                          {item.children.map(subItem => (
                            <li key={subItem.key}>
                              <Link
                                to={subItem.href}
                                onClick={toggleSidebar}
                                className={classNames(
                                  'text-primary-800 hover:bg-primary-50 dark:text-primary-200',
                                  'group flex items-center rounded-md py-2 pr-2 pl-10 text-sm leading-6 font-medium',
                                )}
                              >
                                {createElement(RiCircleFill, {
                                  className: classNames(
                                    'text-gray-800 dark:text-gray-200',
                                    'mr-3 h-1.5 w-1.5 flex-shrink-0',
                                  ),
                                  'aria-hidden': 'true',
                                })}
                                {subItem.title}
                              </Link>
                            </li>
                          ))}
                        </DisclosurePanel>
                      </Disclosure>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      {isOpen && <div className="fixed inset-0 z-30 bg-black opacity-50 lg:hidden" onClick={toggleSidebar} />}
    </>
  );
};

export default Sidebar;
