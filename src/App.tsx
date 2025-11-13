import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store/store";
import { setQuery, fetchAnime } from "./features/animeSlice";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { query, results, loading } = useSelector(
    (state: RootState) => state.anime
  );

  useEffect(() => {
    if (!query) return;

    const delay = setTimeout(() => {
      dispatch(fetchAnime(query));
    }, 300);

    return () => clearTimeout(delay);
  }, [query, dispatch]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Anime Search App</h1>

      <input
        type="text"
        placeholder="Search anime..."
        value={query}
        onChange={(e) => dispatch(setQuery(e.target.value))}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px",
          borderRadius: "5px",
        }}
      />

      {loading && <p>Loading...</p>}

      <div style={{ marginTop: "30px" }}>
        {results.length > 0 ? (
          results.map((anime) => (
            <div key={anime.mal_id}>
              <h3>{anime.title}</h3>
              <img
                src={anime.images.jpg.image_url}
                alt={anime.title}
                width="150"
              />
            </div>
          ))
        ) : (
          !loading && query && <p>No results found.</p>
        )}
      </div>
    </div>
  );
}

export default App;