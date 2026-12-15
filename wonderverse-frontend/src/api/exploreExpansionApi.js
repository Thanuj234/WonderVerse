import api from "./api";

const BASE = "/explore";

export async function getDestinations(params = {}) {
  const response = await api.get(
    `${BASE}/destinations`,
    { params }
  );
  return response.data;
}

export async function getDestination(id) {
  const response = await api.get(
    `${BASE}/destinations/${id}`
  );
  return response.data;
}

export async function getFavoritePlaces() {
  const response = await api.get(
    `${BASE}/favorites`
  );
  return response.data;
}

export async function saveFavoritePlace(id) {
  const response = await api.put(
    `${BASE}/favorites/${id}`
  );
  return response.data;
}

export async function removeFavoritePlace(id) {
  const response = await api.delete(
    `${BASE}/favorites/${id}`
  );
  return response.data;
}

export async function getFavoriteCount() {
  const response = await api.get(
    `${BASE}/favorites/count`
  );
  return response.data;
}

export async function getCulturalStories(params = {}) {
  const response = await api.get(
    `${BASE}/stories`,
    { params }
  );
  return response.data;
}

export async function getCulturalStory(id) {
  const response = await api.get(
    `${BASE}/stories/${id}`
  );
  return response.data;
}

export async function getExploreStats() {
  const response = await api.get(
    `${BASE}/stats`
  );
  return response.data;
}