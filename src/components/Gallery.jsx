import { useCallback, useMemo, useState, useReducer, useEffect } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./Card";
function favouriteReducer(state, action) {
  switch (action.type) {
    case "Toggle_Favourite":
      return state.includes(action.payload)
        ? state.filter((id) => id !== action.payload)
        : [...state, action.payload];
    default:
      return state;
  }
}

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos(
    "https://picsum.photos/v2/list?limit=30",
  );
  const [search, setSearch] = useState("");
  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    JSON.parse(localStorage.getItem("favourites")) || [],
  );
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);
  const filteredPhoto = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4  border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  if (error) return <h2>{error}</h2>;

  return (
    <div className="p-5 ">
      <input
        type="text"
        placeholder="Search by author..."
        value={search}
        onChange={handleSearch}
        className="border rounded-lg w-full md:w-80 block mx-auto  p-3 mb-6"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-5">
        {filteredPhoto.length === 0 ? (
          <h2 className="text-3xl ">No photo found</h2>
        ) : (
          filteredPhoto.map((item) => (
            <PhotoCard
              key={item.id}
              photo={`https://picsum.photos/id/${item.id}/300/200`}
              name={item.author}
              isFavourite={favourites.includes(item.id)}
              toggleFavourite={() =>
                dispatch({
                  type: "Toggle_Favourite",
                  payload: item.id,
                })
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
