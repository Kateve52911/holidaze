import { APIError } from './apiError';
import { apiFetch } from '@/services/api/apiFetch';
import type { ApiErrorResponse, ApiResponse } from '@/types/api';

/**
 * Sends a request to the Holidaze API and returns the full response.
 *
 * Used by the other API functions (e.g. `register`, `login`, `fetchAllVenues`)
 * so that headers and error handling are the same for every request.
 *
 * @template T - The type of `data` the request is expected to return.
 * @param url - The full URL to send the request to.
 * @param options - Optional request options, such as `method` and `body`.
 * Headers are added automatically by `apiFetch`.
 * @returns A promise that resolves to the full API response (`data` and `meta`). Returns nothing for 204 responses (for example after a delete)
 * @throws {APIError} If the response is not OK. Uses the API's own error message
 * if there is one, otherwise a message based on the status code.
 * Also thrown if the server can't be reached, for example because of a network error.
 */

export async function apiRequest<T>(
  url: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  try {
    const response = await apiFetch(url, options);
    // 204 No Content: there is no body to read
    if (response.status === 204) {
      return null as unknown as ApiResponse<T>;
    }
    const json = await response.json();

    if (!response.ok) {
      const errorBody = json as ApiErrorResponse;
      const apiMessage = errorBody.errors?.[0]?.message;

      if (apiMessage) {
        throw new APIError(apiMessage, response.status);
      }

      if (response.status === 404) {
        throw new APIError(
          `What you are looking for does not exist.`,
          response.status,
        );
      } else if (response.status === 401) {
        throw new APIError(`Please sign in.`, response.status);
      } else if (response.status === 403) {
        throw new APIError(`You do not have permission.`, response.status);
      } else if (response.status === 400) {
        throw new APIError(
          `Please check the information you sent in.`,
          response.status,
        );
      } else if (response.status >= 500) {
        throw new APIError(
          `Something went wrong, please try again later.`,
          response.status,
        );
      } else {
        throw new APIError(
          `Something went wrong, please try again.`,
          response.status,
        );
      }
    } else {
      return json as ApiResponse<T>;
    }
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    } else {
      throw new APIError(
        `Could not reach the server. Check your connection and try again.`,
      );
    }
  }
}
