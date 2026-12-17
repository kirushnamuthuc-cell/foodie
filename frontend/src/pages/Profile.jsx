import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("foodieUser")
    );

    if (!savedUser) {
      navigate("/login");
      return;
    }

    setUser(savedUser);
  }, [navigate]);

  if (!user) {
    return (
      <div className="profile-page">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="profile-header">
          <div className="profile-icon">
            👤
          </div>

          <h1>My Profile</h1>

          <p>
            Manage your Foodie account
          </p>
        </div>

        <div className="profile-card">

          <div className="profile-item">
            <span>👤 Name</span>
            <strong>{user.name}</strong>
          </div>

          <div className="profile-item">
            <span>📧 Email</span>
            <strong>{user.email}</strong>
          </div>

        </div>

        <div className="profile-actions">

          <button
            onClick={() => navigate("/my-orders")}
          >
            📦 My Orders
          </button>

          <button
            onClick={() => navigate("/favorites")}
          >
            ❤️ My Favorites
          </button>

          <button
            onClick={() => navigate("/")}
          >
            🏠 Back to Home
          </button>

        </div>

      </div>
    </div>
  );
}

export default Profile;