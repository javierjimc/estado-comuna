import { DocumentMetadata, LinkCard } from '../components';
import { homeCardItems } from '../staticData';

export default function HomePage() {
  return (
    <>
      <DocumentMetadata title="Inicio - Estado comuna " />
      {/* <BreadCrumb title="Configuración" navItems={navItems} /> */}

      <main className="flex-1 pb-8" style={{ marginTop: '-188px' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-white shadow dark:bg-gray-800">
            <div className="py-6">
              <div className="mx-auto px-6 lg:px-8">
                <div className="mx-auto lg:mx-0">
                  <p className="text-lg font-bold text-gray-900 dark:text-gray-100">Accesos directos</p>
                </div>
                <div className="mx-auto mt-5 gap-x-8 gap-y-16 border-t border-gray-200 pt-5 lg:mx-0 lg:max-w-none dark:border-gray-700">
                  <LinkCard items={homeCardItems} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
