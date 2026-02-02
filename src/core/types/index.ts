interface ValidationType {
  field: string;
  constraint: string[] | string;
}

interface SuccessResponse<T> {
  data?: T;
}

interface ErrorResponse {
  error?: {
    message: string;
    validationErrors?: ValidationType[];
    status: number;
  };
}

export interface BaseListPagination {
  page?: number;
  limit?: number;
}

export interface BaseListFilter {
  search?: string;
}

export type TListFilter<T = NonNullable<unknown>> = BaseListFilter & T;

export interface IApiResponse<T> extends SuccessResponse<T>, ErrorResponse {}
