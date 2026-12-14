import api from "./api";

const BASE = "/curiosity/journal";

export const saveDiscovery = async (
  topicId,
  reflection = ""
) => {

  const response = await api.post(
    `${BASE}/topics/${topicId}`,
    { reflection }
  );

  return response.data;
};

export const getMyJournal = async () => {

  const response = await api.get(
    `${BASE}/me`
  );

  return response.data;
};

export const getJournalEntry = async (entryId) => {

  const response = await api.get(
    `${BASE}/${entryId}`
  );

  return response.data;
};

export const updateJournalEntry = async (
  entryId,
  reflection
) => {

  const response = await api.put(
    `${BASE}/${entryId}`,
    { reflection }
  );

  return response.data;
};

export const deleteJournalEntry = async (entryId) => {

  await api.delete(`${BASE}/${entryId}`);
};

export const getJournalStatus = async (topicId) => {

  const response = await api.get(
    `${BASE}/topics/${topicId}/status`
  );

  return response.data;
};