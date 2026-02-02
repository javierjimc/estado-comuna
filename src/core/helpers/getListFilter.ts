export type IDynamicFilters<T extends string> = {
  [K in T]: IDynamicFilterData;
};

export interface IGetListFilterResponse<T extends string> {
  search: string;
  dynamics: IDynamicFilters<T> | null;
}

interface IDynamicFilterData {
  value?: string;
  values?: string[];
  label: string;
}

export const getListFilter = <T extends string>(filters: { url: URL; dynamicFilters?: IDynamicFilters<T> }) => {
  const { url, dynamicFilters } = filters;
  const search = url.searchParams.get('busqueda') || '';

  const dynamics = dynamicFilters
    ? Object.entries(dynamicFilters).reduce((acc, [key, filterData]) => {
        const data = filterData as IDynamicFilterData;
        const value = url.searchParams.get(data.label) || '';
        const values = url.searchParams.getAll(data.label) || [];

        return { ...acc, [key]: { label: data.label, value, values } };
      }, {} as IDynamicFilters<T>)
    : null;

  return { search, dynamics };
};
