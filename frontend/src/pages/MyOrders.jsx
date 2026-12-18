import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem("foodieUser")
        );

        if (!savedUser) {
          setMessage("Please login to view your orders.");
          setLoading(false);
          return;
        }

        const response = await fetch(
          `https://foodie-sable-two.vercel.app/api/orders/my-orders/${encodeURIComponent(
            savedUser.email
          )}`
        );

        const data = await response.json();

        if (!response.ok) {
          setMessage(
            data.message || "Failed to fetch orders."
          );
          setLoading(false);
          return;
        }

        setOrders(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setMessage(
          "Cannot connect to server. Please try again."
        );
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <h1>My Orders 📦</h1>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">

        <div className="orders-header">
          <h1>My Orders 📦</h1>
          <p>View your previous Foodie orders</p>
        </div>

        {message && (
          <p className="orders-message">
            {message}
          </p>
        )}

        {!message && orders.length === 0 && (
          <div className="no-orders">
            <div className="no-orders-icon">🍽️</div>
            <h2>No Orders Yet</h2>
            <p>
              You haven't placed any orders yet.
            </p>
          </div>
        )}

        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>

              <div className="order-card-header">
                <div>
                  <h2>Order #{order._id.slice(-6)}</h2>
                  <p>
                    {new Date(
                      order.createdAt
                    ).toLocaleString()}
                  </p>
                </div>

                <span className="order-status">
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div
                    className="order-item"
                    key={index}
                  >
                    <div className="order-item-left">
                      <span className="order-emoji">
                        {item.emoji}
                      </span>

                      <div>
                        <h3>{item.name}</h3>
                        <p>
                          {item.category} ×{" "}
                          {item.quantity}
                        </p>
                      </div>
                    </div>

                    <strong>
                      ₹
                      {Number(item.price) *
                        item.quantity}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="order-card-footer">
                <div>
                  <span>Payment</span>
                  <strong>
                    {order.paymentMethod === "cod"
                      ? "Cash on Delivery"
                      : order.paymentMethod.toUpperCase()}
                  </strong>
                </div>

                <div>
                  <span>Total</span>
                  <strong>
                    ₹{order.totalAmount}
                  </strong>
                </div>
              </div>
              <button
  className="track-order-btn"
  onClick={() =>
    navigate(`/order-tracking/${order._id}`)
  }
>
  Track Order 🚚
</button>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MyOrders;