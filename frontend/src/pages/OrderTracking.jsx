import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function OrderTracking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(
          `https://foodie-sable-two.vercel.app/api/orders/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || "Order not found.");
          setLoading(false);
          return;
        }

        setOrder(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setMessage(
          "Cannot connect to server. Please try again."
        );
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="tracking-page">
        <div className="tracking-container">
          <h1>Order Tracking 🚚</h1>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (message) {
    return (
      <div className="tracking-page">
        <div className="tracking-container">
          <h1>Order Tracking 🚚</h1>
          <p>{message}</p>

          <button onClick={() => navigate("/my-orders")}>
            ← Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  const steps = [
    {
      title: "Order Confirmed",
      status: "Confirmed",
      icon: "✅",
    },
    {
      title: "Preparing Food",
      status: "Preparing",
      icon: "👨‍🍳",
    },
    {
      title: "Out for Delivery",
      status: "Out for Delivery",
      icon: "🛵",
    },
    {
      title: "Delivered",
      status: "Delivered",
      icon: "🏠",
    },
  ];

  const currentStatus = steps.findIndex(
    (step) => step.status === order.status
  );

  return (
    <div className="tracking-page">
      <div className="tracking-container">

        <div className="tracking-header">
          <h1>Track Your Order 🚚</h1>

          <p>
            Order #{order._id.slice(-6)}
          </p>
        </div>

        <div className="tracking-status">
          <h2>
            Current Status: {order.status}
          </h2>

          <div className="tracking-steps">
            {steps.map((step, index) => (
              <div
                className={`tracking-step ${
                  index <= currentStatus
                    ? "active"
                    : ""
                }`}
                key={step.title}
              >
                <div className="tracking-icon">
                  {step.icon}
                </div>

                <h3>{step.title}</h3>

                {index < steps.length - 1 && (
                  <div
                    className={`tracking-line ${
                      index < currentStatus
                        ? "active"
                        : ""
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="tracking-order-info">
          <h2>Order Details</h2>

          {order.items.map((item, index) => (
            <div
              className="tracking-item"
              key={index}
            >
              <span>
                {item.emoji} {item.name} × {item.quantity}
              </span>

              <strong>
                ₹{Number(item.price) * item.quantity}
              </strong>
            </div>
          ))}

          <div className="tracking-total">
            <span>Total Amount</span>
            <strong>
              ₹{order.totalAmount}
            </strong>
          </div>
        </div>

        <button
          className="back-orders-btn"
          onClick={() => navigate("/my-orders")}
        >
          ← Back to My Orders
        </button>

      </div>
    </div>
  );
}

export default OrderTracking;