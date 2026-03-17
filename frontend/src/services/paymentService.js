import apiClient from "./apiClient";

export async function initiatePayment(payload) {
  const { data } = await apiClient.post("/payments/initiate", payload);
  return data;
}

export async function confirmPayment(payload) {
  const { data } = await apiClient.post("/payments/confirm", payload);
  return data;
}
