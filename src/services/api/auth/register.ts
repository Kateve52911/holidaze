import type { RegisterRequest } from '@/services/api/auth/auth.types';
import { AUTH, BASE_URL, REGISTER } from '@/config/constants';
import type { Profile } from '@/types/profile';
import { apiRequest } from '@/services/api/apiRequest';

export async function register(userData: RegisterRequest): Promise<Profile> {
  const response = await apiRequest<Profile>(`${BASE_URL}${AUTH}${REGISTER}`, {
    method: 'POST',
    body: JSON.stringify(userData),
  });

  return response.data;
}
