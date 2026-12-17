import { useLocation, useNavigate } from "react-router-dom";

function FoodDetails({ setCart }) {
  const location = useLocation();
  const navigate = useNavigate();

  const food = location.state?.food;

  if (!food) {
    return (
      <div className="food-details-page">
        <h2>Food not found 😔</h2>

        <button onClick={() => navigate("/menu")}>
          Back to Menu
        </button>
      </div>
    );
  }

  const addToCart = () => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.name === food.name
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.name === food.name
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...food,
          quantity: 1,
        },
      ];
    });

    navigate("/cart");
  };

  return (
    <div className="food-details-page">
      <div className="food-details-card">

        <div className="food-details-image">
          {food.emoji}
        </div>

        <div className="food-details-info">
          <span className="food-details-category">
            {food.category}
          </span>

          <h1>{food.name}</h1>

          <div className="food-rating">
            ⭐ 4.8 / 5
          </div>

          <p>
            Enjoy our delicious and freshly prepared{" "}
            {food.name}. Made with quality ingredients
            and served with great taste. 😋
          </p>

          <h2 className="food-details-price">
            ₹{food.price}
          </h2>

          <button
            className="details-cart-btn"
            onClick={addToCart}
          >
            🛒 Add to Cart
          </button>

          <button
            className="back-menu-btn"
            onClick={() => navigate("/menu")}
          >
            ← Back to Menu
          </button>
        </div>

      </div>
    </div>
  );
}

export default FoodDetails;