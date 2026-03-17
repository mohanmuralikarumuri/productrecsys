import apiClient from "./apiClient";

export async function getProducts(params = {}) {
  const { data } = await apiClient.get("/products", { params });
  return data;
}

export async function getProductById(id) {
  const { data } = await apiClient.get(`/products/${id}`);
  return data;
}

export async function getCategories() {
  const { data } = await apiClient.get("/categories");
  return data;
}

export async function getBrands() {
  const { data } = await apiClient.get("/brands");
  return data;
}
