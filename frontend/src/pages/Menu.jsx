import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import FoodCard from "../components/FoodCardTemp";

function Menu({ setCart }) {
  const [searchParams] = useSearchParams();

  const categoryFromURL = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromURL || "All"
  );

  const [searchTerm, setSearchTerm] = useState("");

  const foods = [
    {
      name: "Cheese Pizza",
      price: "249",
      category: "Pizza",
      emoji: "🍕",
    },
    {
      name: "Classic Burger",
      price: "179",
      category: "Burger",
      emoji: "🍔",
    },
    {
      name: "Chicken Biryani",
      price: "220",
      category: "Biryani",
      emoji: "🍛",
    },
    {
      name: "Chicken Wings",
      price: "199",
      category: "Chicken",
      emoji: "🍗",
    },
    {
      name: "Veg Noodles",
      price: "150",
      category: "Noodles",
      emoji: "🍜",
    },
    {
      name: "Pepperoni Pizza",
      price: "299",
      category: "Pizza",
      emoji: "🍕",
    },
  ];

  const addToCart = (food) => {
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
  };

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="menu-page">

      <div className="menu-header">
        <h1>Our Menu 🍴</h1>
        <p>Choose your favorite food and enjoy!</p>
      </div>

      {/* SEARCH */}
      <div className="menu-search">
        <input
          type="text"
          placeholder="Search your favorite food... 🔍"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* CATEGORIES */}
      <div className="menu-categories">
        <button onClick={() => setSelectedCategory("All")}>
          All
        </button>

        <button onClick={() => setSelectedCategory("Pizza")}>
          Pizza 🍕
        </button>

        <button onClick={() => setSelectedCategory("Burger")}>
          Burger 🍔
        </button>

        <button onClick={() => setSelectedCategory("Chicken")}>
          Chicken 🍗
        </button>

        <button onClick={() => setSelectedCategory("Biryani")}>
          Biryani 🍛
        </button>

        <button onClick={() => setSelectedCategory("Noodles")}>
          Noodles 🍜
        </button>
      </div>

      {/* FOOD GRID */}
      <div className="menu-grid">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <FoodCard
              key={food.name}
              name={food.name}
              price={food.price}
              category={food.category}
              emoji={food.emoji}
              onAddToCart={() => addToCart(food)}
            />
          ))
        ) : (
          <div className="no-food">
            <h2>😔 Food Not Found</h2>
            <p>Try searching for another food.</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Menu;