
import { Link } from "react-router-dom";
import useFavoriteStore from "../store/favoriteStore";

function Favorites() {
  const favorites = useFavoriteStore((state) => state.favorites);
  const removeFromFavorites = useFavoriteStore(
    (state) => state.removeFromFavorites
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">
        My Favorites ❤️
      </h1>

      {favorites.length === 0 ? (
        <p>You haven't added any favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((product) => (
            <div key={product._id} className="bg-white p-4 rounded-xl shadow">
              <Link to={`/product/${product._id}`}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-contain"
                />
                <h2 className="font-bold mt-4">{product.title}</h2>
                <p>${product.price}</p>
              </Link>

              <button
                onClick={() => removeFromFavorites(product._id)}
                className="bg-red-500 text-white w-full px-4 py-2 rounded-full mt-4"
              >
                Delete 
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
