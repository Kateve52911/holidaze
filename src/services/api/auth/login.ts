import type {
  LoginRequest,
  LoginResponse,
} from '@/services/api/auth/auth.types';
import { AUTH, BASE_URL, LOGIN } from '@/config/constants';
import { apiRequest } from '@/services/api/apiRequest';

export async function login(userData: LoginRequest): Promise<LoginResponse> {
  const response = await apiRequest<LoginResponse>(
    `${BASE_URL}${AUTH}${LOGIN}?_holidaze=true`,
    {
      method: 'POST',
      body: JSON.stringify(userData),
    },
  );

  return response.data;
}
