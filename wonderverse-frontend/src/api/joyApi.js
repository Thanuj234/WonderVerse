import api from "./api";

export const getJoyActivities = async (mood = "") => {

  const response = await api.get(
    "/joy/activities",
    {
      params: mood ? { mood } : {},
    }
  );

  return response.data;
};

export const completeJoyActivity = async activityId => {

  const response = await api.post(
    `/joy/activities/${activityId}/complete`
  );

  return response.data;
};

export const getJoyHistory = async () => {

  const response = await api.get(
    "/joy/history"
  );

  return response.data;
};