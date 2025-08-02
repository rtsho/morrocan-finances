const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Fetches data from a given API endpoint.
 * @param endpoint The API endpoint to fetch data from.
 * @returns A promise that resolves with the JSON response.
 */
export const fetchFromApi = async (endpoint: string) => {
  const response = await fetch(`${API_URL}/${endpoint}`);
  if (!response.ok) {
    throw new Error(`Network response was not ok for endpoint: ${endpoint}`);
  }
  return response.json();
};