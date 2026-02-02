import { Combobox, ComboboxInput, ComboboxOptions, Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react';
import { createElement, useState } from 'react';
import { RiFolder2Line, RiSearchLine } from '@remixicon/react';
import { searchEngine } from '../../../staticData';
import { Link } from 'react-router-dom';

interface ICommandPaletteProps {
  isOpen: boolean;
  closeCommandPalette: () => void;
}

export default function CommandPalette({ closeCommandPalette, isOpen }: ICommandPaletteProps) {
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    closeCommandPalette();
  };

  const filteredModules = searchEngine.reduce<typeof searchEngine>((acc, module) => {
    const filteredModule = module.moduleName.toLowerCase().includes(query.toLowerCase());

    if (filteredModule) {
      acc.push(module);

      return acc;
    }

    const filteredSubModules = module.subModules.filter(
      sub =>
        sub.name.toLowerCase().includes(query.toLowerCase()) ||
        sub.description.toLowerCase().includes(query.toLowerCase()),
    );

    if (filteredSubModules.length > 0) {
      acc.push({ ...module, subModules: filteredSubModules });
    }

    return acc;
  }, []);

  return (
    <Dialog className="relative z-10" open={isOpen} onClose={handleClose}>
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/25 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto p-4 sm:p-6 md:p-20">
        <DialogPanel
          transition
          className="mx-auto max-w-2xl transform divide-y divide-gray-100 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5 transition-all data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        >
          <Combobox>
            <div className="grid grid-cols-1">
              <ComboboxInput
                autoFocus
                className="col-start-1 row-start-1 h-12 w-full bg-transparent pl-11 pr-4 text-base text-gray-900 outline-none placeholder:text-gray-500 sm:text-sm"
                placeholder="Buscar..."
                onChange={event => setQuery(event.target.value)}
              />
              <RiSearchLine
                className="pointer-events-none col-start-1 row-start-1 ml-4 size-5 self-center text-gray-900/40"
                aria-hidden="true"
              />
            </div>

            {filteredModules.length > 0 ? (
              <ComboboxOptions
                static
                as="ul"
                className="max-h-80 scroll-py-2 divide-y divide-gray-500/10 overflow-y-auto"
              >
                {filteredModules.map(item => (
                  <li key={item.moduleName} className="p-2">
                    <h2 className="mb-2 mt-4 px-3 text-xs font-semibold text-gray-900">{item.moduleName}</h2>
                    <ul className="text-sm text-gray-700">
                      {item.subModules.map(sub => (
                        <li
                          key={sub.url}
                          className="group flex cursor-default select-none items-center rounded-md px-3 py-2 hover:bg-gray-100"
                        >
                          <Link to={sub.url} onClick={handleClose} className="w-full">
                            <div className="flex gap-2 w-full items-start">
                              {createElement(sub.icon, { className: 'pt-0.5 h-5 w-5' })}
                              <div className="flex flex-col gap-2">
                                <span className="truncate">{sub.name}</span>
                                <span className="text-xs text-gray-400">{sub.description}</span>
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ComboboxOptions>
            ) : (
              query !== '' && (
                <div className="px-6 py-14 text-center sm:px-14">
                  <RiFolder2Line className="mx-auto size-6 text-gray-900/40" aria-hidden="true" />
                  <p className="mt-4 text-sm text-gray-900">No se encontraron resultados. Intenta con otro término.</p>
                </div>
              )
            )}
          </Combobox>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
