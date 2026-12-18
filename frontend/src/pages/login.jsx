import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch(
        "https://foodie-sable-two.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Invalid email or password.");
        return;
      }

      // Login status
      localStorage.setItem("foodieLoggedIn", "true");

      // Save logged-in user details
      localStorage.setItem(
        "foodieUser",
        JSON.stringify(data.user)
      );

      setMessage("Login successful! 🎉");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      console.error(error);
      setMessage(
        "Cannot connect to server. Please try again."
      );
    }
  };

  return (
    <div className="login-page">

      <div className="login-box">

        <h1>Welcome Back 👋</h1>

        <p>Login to your Foodie account</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

        {message && (
          <p className="login-message">
            {message}
          </p>
        )}

        <p className="signup-text">
          Don't have an account?{" "}
          <Link to="/signup">
            <span>Sign Up</span>
          </Link>
        </p>
        <div className="admin-login-link">
  <Link to="/admin-login">
    🔐 Admin Login
  </Link>
</div>

      </div>

    </div>
  );
}

export default Login;