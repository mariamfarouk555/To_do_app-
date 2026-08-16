import apiClient from './axios';

/**
 * Fetches a single GitHub user by ID.
 * @param {number|string} userId - The numeric GitHub user ID (defaults to 1).
 * @returns {Promise<Object>} The GitHub user object.
 */
export const getGithubUser = async (userId = 1) => {
  const response = await apiClient.get(`/users/${userId}`);
  return response.data;
};
