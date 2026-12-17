import { useNavigate } from "react-router-dom";

function FoodCard({
  name,
  price,
  category,
  emoji,
  onAddToCart,
}) {
  const navigate = useNavigate();

  const food = {
    name,
    price,
    category,
    emoji,
  };

  const addToFavorites = () => {
    const savedFavorites =
      JSON.parse(
        localStorage.getItem("foodieFavorites")
      ) || [];

    const alreadyFavorite = savedFavorites.some(
      (item) => item.name === food.name
    );

    if (!alreadyFavorite) {
      const updatedFavorites = [
        ...savedFavorites,
        food,
      ];

      localStorage.setItem(
        "foodieFavorites",
        JSON.stringify(updatedFavorites)
      );

      alert("Added to Favorites ❤️");
    } else {
      alert("Already in Favorites ❤️");
    }
  };

  const openDetails = () => {
    navigate("/food-details", {
      state: { food },
    });
  };

  return (
    <div className="food-card">

      <div
        className="food-image"
        onClick={openDetails}
      >
        {emoji}
      </div>

      <div className="food-info">

        <span className="food-category">
          {category}
        </span>

        <h3 onClick={openDetails}>
          {name}
        </h3>

        <p>
          Fresh and delicious food 😋
        </p>

        <div className="food-bottom">

          <strong>₹{price}</strong>

          <div className="food-buttons">

            <button
              className="favorite-btn"
              onClick={addToFavorites}
            >
              ❤️
            </button>

            <button
              onClick={() => {
                console.log("Add to Cart clicked");
                onAddToCart();
              }}
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default FoodCard;