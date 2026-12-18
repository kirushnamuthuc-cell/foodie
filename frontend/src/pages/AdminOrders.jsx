import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        "/api/orders"
      );

      const data = await response.json();
https://foodie-sable-two.vercel.app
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

  useEffect(() => {
    const isAdminLoggedIn =
      localStorage.getItem("foodieAdminLoggedIn") === "true";

    if (!isAdminLoggedIn) {
      navigate("/admin-login");
      return;
    }

    fetchOrders();
  }, [navigate]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(
        `https://foodie-sable-two.vercel.app/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message || "Failed to update status."
        );
        return;
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                status: newStatus,
              }
            : order
        )
      );

      alert("Order status updated successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Cannot connect to server.");
    }
  };

  if (loading) {
    return (
      <div className="admin-orders-page">
        <div className="admin-orders-container">
          <h1>Admin Orders 📦</h1>
          <p>Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-orders-page">
      <div className="admin-orders-container">

        <div className="admin-orders-header">
          <h1>Manage Orders 📦</h1>
          <p>
            View and update customer orders
          </p>
        </div>

        {message && (
          <p className="admin-message">
            {message}
          </p>
        )}

        {orders.length === 0 ? (
          <div className="no-admin-orders">
            <div>📦</div>
            <h2>No Orders Found</h2>
            <p>There are no orders yet.</p>
          </div>
        ) : (
          <div className="admin-orders-list">

            {orders.map((order) => (
              <div
                className="admin-order-card"
                key={order._id}
              >

                <div className="admin-order-header">
                  <div>
                    <h2>
                      Order #{order._id.slice(-6)}
                    </h2>

                    <p>
                      {new Date(
                        order.createdAt
                      ).toLocaleString()}
                    </p>
                  </div>

                  <span className="admin-current-status">
                    {order.status}
                  </span>
                </div>

                <div className="admin-customer">
                  <h3>Customer Details</h3>

                  <p>
                    <strong>Name:</strong>{" "}
                    {order.fullName}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {order.userEmail}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {order.phone}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {order.address}
                  </p>
                </div>

                <div className="admin-items">
                  <h3>Ordered Items</h3>

                  {order.items.map(
                    (item, index) => (
                      <div
                        className="admin-item"
                        key={index}
                      >
                        <span>
                          {item.emoji}{" "}
                          {item.name} ×{" "}
                          {item.quantity}
                        </span>

                        <strong>
                          ₹
                          {Number(item.price) *
                            item.quantity}
                        </strong>
                      </div>
                    )
                  )}
                </div>

                <div className="admin-order-footer">

                  <div>
                    <span>Payment</span>

                    <strong>
                      {order.paymentMethod ===
                      "cod"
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

                <div className="status-update">

                  <label>
                    Update Order Status
                  </label>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(
                        order._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Preparing">
                      Preparing
                    </option>

                    <option value="Out for Delivery">
                      Out for Delivery
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>
                  </select>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminOrders;