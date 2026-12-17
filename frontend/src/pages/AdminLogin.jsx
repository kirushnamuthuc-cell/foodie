import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();

    setMessage("");

    // Demo admin credentials
    if (
      email === "admin@foodie.com" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "foodieAdminLoggedIn",
        "true"
      );

      navigate("/admin-orders");
    } else {
      setMessage(
        "Invalid admin email or password."
      );
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-box">

        <div className="admin-login-icon">
          🔐
        </div>

        <h1>Admin Login</h1>

        <p>
          Login to manage Foodie orders
        </p>

        <form onSubmit={handleAdminLogin}>

          <div className="admin-form-group">
            <label>Admin Email</label>

            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />
          </div>

          {message && (
            <p className="admin-login-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-btn"
          >
            Login as Admin 🔑
          </button>

        </form>

      </div>
    </div>
  );
}

export default AdminLogin;