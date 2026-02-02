import { useCallback } from 'react';
import type { IGetListPaginationResponse } from '../helpers';
import { useQueryParams } from './useQueryParams.ts';


export const useTablePagination = ({ totalPageLimits }: IGetListPaginationResponse) => {
  const { setQueryParams, deleteQueryParams, handleOnNavigate } = useQueryParams();

  const onChangePageLimit = useCallback(
    (pageLimit: number) => {
      deleteQueryParams('pagina');
      pageLimit !== totalPageLimits[0] ? setQueryParams('limite', pageLimit.toString()) : deleteQueryParams('limite');
      handleOnNavigate();
    },
    [deleteQueryParams, totalPageLimits, setQueryParams, handleOnNavigate],
  );

  const onChangePage = useCallback(
    (page: number) => {
      page !== 1 ? setQueryParams('pagina', page.toString()) : deleteQueryParams('pagina');

      handleOnNavigate();
    },
    [setQueryParams, deleteQueryParams, handleOnNavigate],
  );

  return {
    onChangePageLimit,
    onChangePage,
  };
};
