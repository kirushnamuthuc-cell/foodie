import { useState } from "react";
import { Link } from "react-router-dom";
import FoodCard from "../components/FoodCardTemp";

function Home({ setCart }) {
  const [search, setSearch] = useState("");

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
      name: "Veg Noodles",
      price: "150",
      category: "Noodles",
      emoji: "🍜",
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

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="home">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="hero">

        <div className="hero-content">

          <p className="welcome-text">
            Welcome to Foodie 🍴
          </p>

          <h1>
            Delicious Food,
            <br />
            Delivered Fast 🚀
          </h1>

          <p className="hero-text">
            Discover delicious meals from your favorite
            restaurants and get them delivered right to
            your doorstep.
          </p>

          <div className="hero-buttons">

            <Link
              to="/menu"
              className="hero-menu-btn"
            >
              Explore Menu 🍽️
            </Link>

            <Link
              to="/restaurants"
              className="hero-restaurant-btn"
            >
              View Restaurants 🏪
            </Link>

          </div>

          <div className="search-box">

            <input
              type="text"
              placeholder="Search for food..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <button>
              🔎 Search
            </button>

          </div>

        </div>

      </section>


      {/* =========================
          CATEGORIES SECTION
      ========================= */}

      <section className="categories">

        <h2>
          Explore Categories 🍽️
        </h2>

        <p className="section-subtitle">
          Choose your favorite food category
        </p>

        <div className="category-list">

          <Link
            to="/menu?category=Pizza"
            className="category-card"
          >
            <span className="category-icon">
              🍕
            </span>

            <span>
              Pizza
            </span>
          </Link>


          <Link
            to="/menu?category=Burger"
            className="category-card"
          >
            <span className="category-icon">
              🍔
            </span>

            <span>
              Burgers
            </span>
          </Link>


          <Link
            to="/menu?category=Chicken"
            className="category-card"
          >
            <span className="category-icon">
              🍗
            </span>

            <span>
              Chicken
            </span>
          </Link>


          <Link
            to="/menu?category=Noodles"
            className="category-card"
          >
            <span className="category-icon">
              🍜
            </span>

            <span>
              Noodles
            </span>
          </Link>

        </div>

      </section>


      {/* =========================
          POPULAR FOODS SECTION
      ========================= */}

      <section className="popular-foods">

        <h2>
          {search
            ? "Search Results 🔎"
            : "Popular Foods 🍴"}
        </h2>

        <div className="food-grid">

          {filteredFoods.length > 0 ? (

            filteredFoods.map((food) => (

              <FoodCard
                key={food.name}
                name={food.name}
                price={food.price}
                category={food.category}
                emoji={food.emoji}
                onAddToCart={() =>
                  addToCart(food)
                }
              />

            ))

          ) : (

            <p>
              No food found 😔
            </p>

          )}

        </div>

      </section>
      {/* =========================
    WHY CHOOSE FOODIE
========================= */}

<section className="why-foodie">

  <div className="why-foodie-container">

    <h2>Why Choose Foodie? ❤️</h2>

    <p className="section-subtitle">
      Everything you need for a simple and delicious food ordering experience
    </p>

    <div className="why-foodie-list">

      <div className="why-foodie-card">
        <div className="why-icon">🚀</div>
        <h3>Fast Delivery</h3>
        <p>
          Get your favorite food delivered quickly to your doorstep.
        </p>
      </div>

      <div className="why-foodie-card">
        <div className="why-icon">🍴</div>
        <h3>Delicious Food</h3>
        <p>
          Explore tasty food options and choose what you love.
        </p>
      </div>

      <div className="why-foodie-card">
        <div className="why-icon">🔒</div>
        <h3>Secure Ordering</h3>
        <p>
          Place your orders easily with a simple and secure process.
        </p>
      </div>

      <div className="why-foodie-card">
        <div className="why-icon">❤️</div>
        <h3>Easy Experience</h3>
        <p>
          Search, order and track your food in one convenient place.
        </p>
      </div>

    </div>

  </div>

</section>

    </main>
  );
}

export default Home;