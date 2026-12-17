import { Link, useNavigate } from "react-router-dom";

function Navbar({ cart }) {
  const navigate = useNavigate();

  const savedUser = JSON.parse(
    localStorage.getItem("foodieUser")
  );

  const isLoggedIn =
    localStorage.getItem("foodieLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("foodieLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        🍴 Foodie
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/menu">
          Menu
        </Link>

        <Link to="/restaurants">
          Restaurants
        </Link>

        <Link to="/about">
          About
        </Link>

        {isLoggedIn && (
          <>
            <Link to="/my-orders">
              My Orders 📦
            </Link>

            <Link to="/favorites">
              Favorites ❤️
            </Link>
          </>
        )}
      </div>

      <div className="nav-actions">

        {isLoggedIn ? (
          <>
            <Link to="/profile" className="user-profile-link">
  👤 Hi, {savedUser?.name}
</Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <button>
              Login
            </button>
          </Link>
        )}

        <Link to="/cart">
          <button>
            Cart 🛒

            {cart.length > 0 && (
              <span className="cart-count">
                {cart.reduce(
                  (total, item) =>
                    total + item.quantity,
                  0
                )}
              </span>
            )}
          </button>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;