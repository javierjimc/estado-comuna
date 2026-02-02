import { useState, useCallback, useEffect, type ChangeEvent } from 'react';
import type { IDynamicFilters, IGetListFilterResponse } from '../helpers';
import { useQueryParams } from './useQueryParams.ts';
import { useDebounce } from './useDebounce.ts';


export const useTableFilter = <T extends string>({ search, dynamics = null }: IGetListFilterResponse<T>) => {
  const { setQueryParams, setQueryParamsAdvanced, deleteQueryParams, handleOnNavigate } = useQueryParams();
  const { debouncedValue, onSetValue } = useDebounce(500);
  const [filters, setFilters] = useState<IDynamicFilters<T> | null>(dynamics);

  const onChangeSearch = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (!event.target.value) {
        deleteQueryParams('busqueda');
      }
      deleteQueryParams('pagina');
      onSetValue(event.target.value || '');
    },
    [deleteQueryParams, onSetValue],
  );

  const onChangeFilter = useCallback(
    (filterKey: T, filterValue: unknown) => {
      if (!filters) {
        return;
      }

      setFilters({
        ...filters,
        [filterKey]: {
          ...filters[filterKey],
          value: filterValue,
        },
      });

      const label = filters[filterKey].label;

      if (filterValue) {
        setQueryParams(label, filterValue.toString());
      } else {
        deleteQueryParams(label);
      }

      deleteQueryParams('pagina');

      handleOnNavigate();
    },
    [deleteQueryParams, setQueryParams, handleOnNavigate, filters],
  );

  // TODO: Support multiple query params with the same key
  const onChangeFilterAdvanced = useCallback(
    (filterKey: T, filterValue: unknown, type: 'simple' | 'multiple' = 'simple') => {
      if (!filters) {
        return;
      }

      setFilters({
        ...filters,
        [filterKey]: {
          ...filters[filterKey],
          ...(type === 'simple' ? { value: filterValue } : { values: filterValue }),
        },
      });

      const label = filters[filterKey].label;

      if (filterValue && type === 'simple') {
        setQueryParams(label, filterValue.toString());
      } else {
        if (filterValue && type === 'multiple') {
          deleteQueryParams(label);

          for (const values of filterValue as string[]) {
            setQueryParamsAdvanced(label, values, 'append');
          }
        } else {
          deleteQueryParams(label);
        }
      }

      deleteQueryParams('pagina');

      handleOnNavigate();
    },
    [filters, deleteQueryParams, handleOnNavigate, setQueryParams, setQueryParamsAdvanced],
  );

  useEffect(() => {
    if (debouncedValue === search || debouncedValue === null) {
      return;
    }

    if (debouncedValue || debouncedValue === '') {
      setQueryParams('busqueda', debouncedValue);
    }

    handleOnNavigate();
  }, [debouncedValue, setQueryParams, handleOnNavigate, search]);

  return {
    onChangeSearch,
    onChangeFilter,
    onChangeFilterAdvanced,
  };
};
