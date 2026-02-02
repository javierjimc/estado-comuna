export interface IGetListPaginationResponse {
  page: number;
  limit: number;
  totalPageLimits: number[];
}

export const getListPagination = (pagination: { url: URL; totalPageLimits?: number[] }) => {
  const { url, totalPageLimits = [10, 25, 100] } = pagination;
  const page = Number(url.searchParams.get('pagina')) || 1;
  const limit = Number(url.searchParams.get('limite')) || totalPageLimits[0];

  return { page, limit, totalPageLimits };
};
