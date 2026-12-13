import api from "./api";

// Get all countries, search and filter

export const getCountries = async (
  continent = "",
  keyword = ""
) => {

  const params = {};

  if (continent && continent !== "ALL") {

    params.continent = continent;
  }

  if (keyword.trim()) {

    params.keyword = keyword.trim();
  }

  const response = await api.get(
    "/explore/countries",
    { params }
  );

  return response.data;
};

// Get individual country

export const getCountryDetails = async (
  countryCode
) => {

  const response = await api.get(
    `/explore/countries/${encodeURIComponent(countryCode)}`
  );

  return response.data;
};

// Get available continents

export const getContinents = async () => {

  const response = await api.get(
    "/explore/continents"
  );

  return response.data;
};