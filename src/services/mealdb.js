const BASE = "https://www.themealdb.com/api/json/v1/1";

async function request(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getCategories() {
  const data = await request("/categories.php");
  return data.categories ?? [];
}

export async function getMealsByCategory(category) {
  const data = await request(`/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals ?? [];
}

export async function getMealsByFirstLetter(letter = "a") {
  const data = await request(`/search.php?f=${encodeURIComponent(letter)}`);
  return data.meals ?? [];
}

export async function getMealById(id) {
  const data = await request(`/lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ?? null;
}

export async function searchMealsByName(query) {
  const data = await request(`/search.php?s=${encodeURIComponent(query)}`);
  return data.meals ?? [];
}
