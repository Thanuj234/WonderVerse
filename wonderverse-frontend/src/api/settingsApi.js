import api from "./api";

export const changePassword = data =>
  api.put("/settings/password", data)
    .then(response => response.data);