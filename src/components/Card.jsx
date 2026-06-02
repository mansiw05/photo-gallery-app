import { FaHeart } from "react-icons/fa";
export default function PhotoCard({
  photo,
  name,
  isFavourite,
  toggleFavourite,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img
        src={photo}
        alt={name}
        className="w-full h-56 object-cover"
        loading="lazy"
      />
      <div className="p-4 flex justify-between items-center">
        <h2 className="font-medium text-gray-800">{name}</h2>

        <button onClick={toggleFavourite}>
          <FaHeart
            className={
              isFavourite ? "text-red-500 text-xl" : "text-gray-500 text-xl"
            }
          />
        </button>
      </div>
    </div>
  );
}
