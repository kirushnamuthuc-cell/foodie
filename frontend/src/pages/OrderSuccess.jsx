import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-page">

      <div className="success-box">

        <div className="success-icon">
          ✅
        </div>

        <h1>Order Confirmed!</h1>

        <p className="success-message">
          Your food order has been placed successfully 🎉
        </p>

        <p className="success-info">
          Thank you for ordering with Foodie.
          <br />
          Your delicious food is on the way! 🍕🍔
        </p>

        <div className="order-details">

          <div>
            <span>📦 Order Status</span>
            <strong>Confirmed</strong>
          </div>

          <div>
            <span>🚚 Delivery</span>
            <strong>25–40 mins</strong>
          </div>

        </div>

        <button
          onClick={() => navigate("/my-orders")}
        >
          View My Orders 📦
        </button>

        <button
          onClick={() => navigate("/menu")}
        >
          Continue Shopping 🍴
        </button>

        <button
          className="home-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

      </div>

    </div>
  );
}

export default OrderSuccess;