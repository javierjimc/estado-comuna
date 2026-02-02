import { useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useQueryParams = () => {
  const { search: searchParams, pathname } = useLocation();
  const navigate = useNavigate();

  const queryParams = useMemo(() => new URLSearchParams(searchParams), [searchParams]);

  const setQueryParams = useCallback(
    (key: string, value: string | null) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      value ? queryParams.set(key, value) : queryParams.delete(key);
    },
    [queryParams],
  );

  // TODO: this function support multiple query params with the same key

  const setQueryParamsAdvanced = useCallback(
    (key: string, value: string | null, type: 'set' | 'append' = 'set') => {
      if (value && type === 'set') {
        queryParams.set(key, value);
      } else {
        if (value && type === 'append') {
          queryParams.append(key, value);
        } else {
          queryParams.delete(key);
        }
      }
    },
    [queryParams],
  );

  const deleteQueryParams = useCallback(
    (key: string) => {
      queryParams.delete(key);
    },
    [queryParams],
  );

  const getQueryParams = useCallback((key: string) => queryParams.get(key), [queryParams]);

  const handleOnNavigate = useCallback(() => {
    navigate(!queryParams ? pathname : `${pathname}?${queryParams}`);
  }, [navigate, pathname, queryParams]);

  return {
    queryParams,
    getQueryParams,
    setQueryParams,
    setQueryParamsAdvanced,
    deleteQueryParams,
    handleOnNavigate,
  };
};
