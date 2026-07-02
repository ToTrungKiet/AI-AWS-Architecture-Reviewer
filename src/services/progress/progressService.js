import apiClient from '../api/apiClient';

export const getReviewStatus = async (reviewId) => {
  return apiClient.get(`/reviews/${reviewId}/status`);
};

export const getReviewById = async (reviewId) => {
  return apiClient.get(`/reviews/${reviewId}`);
};
