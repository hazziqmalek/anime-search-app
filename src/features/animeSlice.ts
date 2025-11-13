import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface Anime {
  mal_id: number;
  title: string;
  images: { jpg: { image_url: string } };
}

interface AnimeState {
  query: string;
  results: Anime[];
  loading: boolean;
}

const initialState: AnimeState = {
  query: "",
  results: [],
  loading: false,
};

// fetch anime from Jikan API
export const fetchAnime = createAsyncThunk(
  "anime/fetchAnime",
  async (query: string) => {
    const res = await axios.get("https://api.jikan.moe/v4/anime", {
      params: { q: query, limit: 10 },
    });
    return res.data.data;
  }
);

const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnime.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchAnime.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setQuery } = animeSlice.actions;
export default animeSlice.reducer;