import { type ErrorResponse, Link, useRouteError } from 'react-router-dom';

export const ErrorPage = () => {
  const error = useRouteError() as ErrorResponse;

  return (
    <>
      <nav style={{ marginTop: '-158px' }} className="pb-8"></nav>
      <main className="flex-1 pb-8">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-lg bg-white dark:bg-gray-800 shadow">
            <div className="py-6">
              <div className="mx-auto px-6 lg:px-8">
                <div className="text-center">
                  <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                    {error.data}
                  </h1>
                  <p className="mt-6 text-pretty text-lg font-medium text-gray-500 sm:text-xl/8">{error.statusText}</p>
                  <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link
                      to="/home"
                      className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                    >
                      ← Volver
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
