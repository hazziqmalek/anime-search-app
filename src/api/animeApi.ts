import axios from "axios";

const API_URL = "https://api.jikan.moe/v4/anime";

export const searchAnime = async (query: string, page = 1) => {
  const response = await axios.get(API_URL, {
    params: { q: query, page, limit: 10 },
  });
  return response.data.data;
};
