import { type IApiResponse } from '@core/types';
import { API_BASE_URL } from '@core/constants';
import { type UserAuthEntity } from '@muni-sanfer/types-organizacion';

export const loaderRootPage = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/validate-session`, {
      method: 'POST',
      credentials: 'include',
    });

    return (await response.json()) as IApiResponse<{ user: UserAuthEntity }>;
  } catch (e) {
    return { data: null };
  }
};
