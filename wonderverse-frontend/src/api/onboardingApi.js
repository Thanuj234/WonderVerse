import api from "./api";

export const getInterests = async () => {
  const response = await api.get(
    "/onboarding/interests"
  );

  return response.data;
};

export const getOnboardingPreferences = async () => {
  const response = await api.get(
    "/onboarding/me"
  );

  return response.data;
};

export const completeOnboarding = async (data) => {
  const response = await api.put(
    "/onboarding/complete",
    data
  );

  return response.data;
};