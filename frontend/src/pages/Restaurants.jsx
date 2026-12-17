import { useNavigate } from "react-router-dom";

function Restaurants() {
  const navigate = useNavigate();

  const restaurants = [
    {
      id: 1,
      name: "Pizza Palace",
      category: "Pizza",
      emoji: "🍕",
      rating: "4.8",
      time: "25-35 mins",
    },
    {
      id: 2,
      name: "Burger Hub",
      category: "Burger",
      emoji: "🍔",
      rating: "4.6",
      time: "20-30 mins",
    },
    {
      id: 3,
      name: "Biryani House",
      category: "Biryani",
      emoji: "🍛",
      rating: "4.7",
      time: "30-40 mins",
    },
    {
      id: 4,
      name: "Chicken Corner",
      category: "Chicken",
      emoji: "🍗",
      rating: "4.5",
      time: "25-35 mins",
    },
  ];

  const openRestaurant = (category) => {
    navigate(`/menu?category=${category}`);
  };

  return (
    <div className="restaurants-page">
      <div className="restaurants-header">
        <h1>Popular Restaurants 🍴</h1>
        <p>Choose a restaurant and order your favorite food!</p>
      </div>

      <div className="restaurants-grid">
        {restaurants.map((restaurant) => (
          <div
            className="restaurant-card"
            key={restaurant.id}
            onClick={() =>
              openRestaurant(restaurant.category)
            }
          >
            <div className="restaurant-image">
              {restaurant.emoji}
            </div>

            <div className="restaurant-info">
              <h2>{restaurant.name}</h2>

              <p className="restaurant-category">
                {restaurant.category}
              </p>

              <div className="restaurant-details">
                <span>⭐ {restaurant.rating}</span>
                <span>🕒 {restaurant.time}</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openRestaurant(restaurant.category);
                }}
              >
                View Menu 🍴
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Restaurants;