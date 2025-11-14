import axios from 'axios';
import { ref, computed } from 'vue';
import { useRuntimeConfig } from '#app'; // Nuxt 3 built-in hook

/**
 * A reusable composable for handling asynchronous API requests using Axios.
 * It provides reactive data, loading, and error states, similar to useFetch.
 *
 * @param {string} url - The API endpoint path (e.g., '/users/profile').
 * @param {string} [method='GET'] - The HTTP method (GET, POST, PUT, DELETE).
 * @param {object} [options={}] - Axios request configuration options.
 * @returns {object} An object containing reactive states and the execute function.
 */

export function useApiFetch(
  url,
  method = 'GET',
  options = {}
) {
  // Reactive state
  const data = ref(null);
  const loading = ref(false);
  const error = ref(null);

  // Get base URL from Nuxt runtime config
  const config = useRuntimeConfig();
  // Ensure you set 'apiBase' in your nuxt.config.ts public runtime config!
  const baseURL = config.public.apiBase || 'http://localhost:3001/api'; // Default fallback

  // Computed property for full URL
  const fullUrl = computed(() => `${baseURL}${url}`);

  // Fetch execution function
  const execute = async (payload) => {
    loading.value = true;
    error.value = null;

    // Simulate getting a dynamic auth token (e.g., from Pinia/Cookie)
    const authToken = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

    try {
      const response = await axios({
        method: method,
        url: fullUrl.value,
        data: payload, // Used for POST, PUT, PATCH
        // Spread standard headers and add Authorization
        headers: {
          'Content-Type': 'application/json',
          ...(authToken && { Authorization: `Bearer ${authToken}` }),
          ...options.headers,
        },
        ...options, // Spread other custom Axios options (params, timeout, etc.)
      });

      // Assign response data to reactive state
      data.value = response.data;
    } catch (err) {
      // Axios error handling is generic in JavaScript, relying on the error object structure
      const axiosError = err;
      if (axiosError.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        error.value = `API Error (${axiosError.response.status}): ${axiosError.response.data || axiosError.message}`;
      } else if (axiosError.request) {
        // The request was made but no response was received
        error.value = 'Network Error: No response received from server.';
      } else {
        // Something happened in setting up the request that triggered an Error
        error.value = `Request Setup Error: ${axiosError.message}`;
      }
      
      // Optionally, handle token expiration/logout here
      if (axiosError.response?.status === 401) {
        console.error('Authentication expired. Redirecting to login...');
        // Example: if (process.client) { await navigateTo('/login'); }
      }

    } finally {
      loading.value = false;
    }
  };

  return {
    data,
    loading,
    error,
    execute,
  };
}