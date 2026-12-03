import { request } from "./api.js";
import { API_BASE } from "./apiConfig.js";

function normalizeCategoryList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.value)) return data.value;
  if (data?.id) return [data];
  return [];
}

async function getAllCategories() {
  const data = await request(`${API_BASE}/categories`);
  return normalizeCategoryList(data);
}

async function getCategoryById(id) {
  if (!id) {
    throw new Error("ID da categoria não informado.");
  }

  return request(`${API_BASE}/categories/${id}`);
}

export { getAllCategories, getCategoryById };
