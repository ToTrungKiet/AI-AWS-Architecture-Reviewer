import axios from 'axios';

const normalizeApiError = (error) => {
  if (!error.response) {
    return {
      message: "Unable to connect to the API server.",
      status: 0,
      data: null,
      isNetworkError: true,
    };
  }

  return {
    message: error.response.data?.message || error.message || "Something went wrong.",
    status: error.response.status,
    data: error.response.data,
    isNetworkError: false,
  };
};

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Future: Add Authorization header if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Depending on API response format, we might want to return response.data.data
    // Assuming the standard success response is { success: true, data: {} }
    if (response.data && response.data.success !== undefined) {
       return response.data.data || response.data;
    }
    return response.data;
  },
  (error) => {
    const normalized = normalizeApiError(error);
    const customError = new Error(normalized.message);
    customError.originalError = error;
    customError.status = normalized.status;
    customError.data = normalized.data;
    customError.isNetworkError = normalized.isNetworkError;
    return Promise.reject(customError);
  }
);

export default apiClient;
