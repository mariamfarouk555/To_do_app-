import axios from 'axios';

/**
 * Base Axios instance for the GitHub API.
 * All requests made through this instance share a common baseURL and headers.
 */
const apiClient = axios.create({
  baseURL: 'https://api.github.com',
  timeout: 10000,
  headers: {
    Accept: 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
  },
});

export default apiClient;
