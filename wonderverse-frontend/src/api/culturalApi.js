import api from "./api";

export const getCulturalExperiences = async (
  countryCode
) => {

  const response = await api.get(
    `/explore/countries/${encodeURIComponent(countryCode)}/experiences`
  );

  return response.data;
};

export const completeCulturalExperience = async (
  experienceId,
  reflection = ""
) => {

  const response = await api.post(
    `/explore/experiences/${experienceId}/complete`,
    {
      reflection,
    }
  );

  return response.data;
};