import api from "./api";

const BASE = "/creative";

// CREATIVE PROMPTS

export const getCreativePrompts = (category = "") =>
  api.get(`${BASE}/prompts`, {
    params: category ? { category } : {},
  }).then(response => response.data);

// COMPLETE CHALLENGE

export const completeCreativeChallenge = (id, reflection) =>
  api.post(`${BASE}/prompts/${id}/complete`, {
    reflection,
  }).then(response => response.data);

// CHALLENGE HISTORY

export const getCreativeHistory = () =>
  api.get(`${BASE}/history`)
    .then(response => response.data);

// MY CREATIONS

export const getMyCreations = () =>
  api.get(`${BASE}/creations/me`)
    .then(response => response.data);

// CREATE OR UPDATE CREATION

export const saveCreation = (id, data) =>
  (
    id
      ? api.put(`${BASE}/creations/${id}`, data)
      : api.post(`${BASE}/creations`, data)
  ).then(response => response.data);

// DELETE CREATION

export const deleteCreation = id =>
  api.delete(`${BASE}/creations/${id}`);

// PUBLISH CREATION

export const publishCreation = id =>
  api.put(`${BASE}/creations/${id}/publish`)
    .then(response => response.data);

// UNPUBLISH CREATION

export const unpublishCreation = id =>
  api.put(`${BASE}/creations/${id}/unpublish`)
    .then(response => response.data);

// CREATIVE GALLERY

export const getCreativeGallery = (page = 0) =>
  api.get(`${BASE}/gallery`, {
    params: { page },
  }).then(response => response.data);

// SHARE TO SOCIAL FEED

export const shareCreation = id =>
  api.post(`${BASE}/creations/${id}/share`);

// PRIVATE CREATIVE JOURNAL

export const getCreativeJournal = () =>
  api.get(`${BASE}/journal`)
    .then(response => response.data);

// SAVE JOURNAL ENTRY

export const saveCreativeJournal = (id, data) =>
  (
    id
      ? api.put(`${BASE}/journal/${id}`, data)
      : api.post(`${BASE}/journal`, data)
  ).then(response => response.data);

// DELETE JOURNAL ENTRY

export const deleteCreativeJournal = id =>
  api.delete(`${BASE}/journal/${id}`);