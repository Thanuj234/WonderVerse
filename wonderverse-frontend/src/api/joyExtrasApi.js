import api from "./api";

// MEMORY MATCH GAME

export const getGames = () =>
  api.get("/joy/memory").then(r => r.data);

export const saveGame = data =>
  api.post("/joy/memory", data).then(r => r.data);


// DAILY HAPPINESS CHALLENGE

export const getDaily = () =>
  api.get("/joy/daily").then(r => r.data);

export const finishDaily = date =>
  api.post("/joy/daily/complete", { date })
    .then(r => r.data);


// GRATITUDE JOURNAL

export const getEntries = () =>
  api.get("/joy/gratitude").then(r => r.data);

export const saveEntry = (id, data) =>
  (
    id
      ? api.put(`/joy/gratitude/${id}`, data)
      : api.post("/joy/gratitude", data)
  ).then(r => r.data);

export const deleteEntry = id =>
  api.delete(`/joy/gratitude/${id}`);