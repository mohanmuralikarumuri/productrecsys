import apiClient from "./apiClient";

export async function getRecommendations(productId) {
  const { data } = await apiClient.get(`/recommendations/${productId}`);
  return data;
}

export async function getCheckoutSuggestions(payload) {
  const { data } = await apiClient.post("/recommendations/checkout", payload);
  return data;
}
