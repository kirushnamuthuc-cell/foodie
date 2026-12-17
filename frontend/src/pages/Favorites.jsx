import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("foodieFavorites")
    ) || [];

    setFavorites(savedFavorites);
  }, []);

  const removeFavorite = (name) => {
    const updatedFavorites = favorites.filter(
      (item) => item.name !== name
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "foodieFavorites",
      JSON.stringify(updatedFavorites)
    );
  };

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h1>My Favorites ❤️</h1>
        <p>Your favorite foods are saved here.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="no-favorites">
          <div>💔</div>
          <h2>No Favorites Yet</h2>
          <p>Add your favorite food to see it here.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((food) => (
            <div className="favorite-card" key={food.name}>
              <div className="favorite-image">
                {food.emoji}
              </div>

              <div className="favorite-info">
                <span>{food.category}</span>

                <h2>{food.name}</h2>

                <strong>₹{food.price}</strong>

                <button
                  onClick={() =>
                    removeFavorite(food.name)
                  }
                >
                  Remove ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;