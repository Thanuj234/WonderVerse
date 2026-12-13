import api from "./api";

export const getCulturalPassport = async () => {

  const response = await api.get(
    "/explore/passport"
  );

  return response.data;
};

export const getStampStatus = async (countryCode) => {

  const response = await api.get(
    `/explore/passport/${encodeURIComponent(countryCode)}`
  );

  return response.data;
};

export const collectCountryStamp = async (countryCode) => {

  const response = await api.post(
    `/explore/passport/${encodeURIComponent(countryCode)}/collect`
  );

  return response.data;
};