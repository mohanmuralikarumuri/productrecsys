import apiClient from "./apiClient";

export async function placeOrder(payload) {
  const { data } = await apiClient.post("/orders", payload);
  return data;
}

export async function getMyOrders() {
  const { data } = await apiClient.get("/orders/my");
  return data;
}

export async function getOrderById(orderId) {
  const { data } = await apiClient.get(`/orders/${orderId}`);
  return data;
}

export async function trackOrder(orderId) {
  const { data } = await apiClient.get(`/orders/${orderId}/tracking`);
  return data;
}
