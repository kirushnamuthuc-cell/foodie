import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [message, setMessage] = useState("");

  const handleConfirmOrder = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!cart || cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("foodieUser")
    );

    if (!savedUser) {
      setMessage("Please login before placing an order.");
      return;
    }

    const totalAmount = cart.reduce(
      (sum, item) =>
        sum + Number(item.price) * item.quantity,
      0
    );

    try {
      const response = await fetch(
        "https://foodie-sable-two.vercel.app/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userEmail: savedUser.email,
            fullName,
            phone,
            address,
            paymentMethod,
            items: cart,
            totalAmount,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Order failed.");
        return;
      }

      navigate("/order-success");

    } catch (error) {
      console.error(error);

      setMessage(
        "Cannot connect to server. Please try again."
      );
    }
  };

  return (
    <div className="checkout-page">

      <div className="checkout-container">

        <div className="checkout-header">
          <h1>Checkout 🛍️</h1>
          <p>Complete your order</p>
        </div>

        <form
          className="checkout-form"
          onSubmit={handleConfirmOrder}
        >

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Delivery Address</label>

            <textarea
              placeholder="Enter your complete delivery address"
              rows="4"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Payment Method</label>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              required
            >
              <option value="">
                Select Payment Method
              </option>

              <option value="cod">
                Cash on Delivery
              </option>

              <option value="upi">
                UPI
              </option>

              <option value="card">
                Card
              </option>
            </select>
          </div>

          {message && (
            <p className="checkout-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="confirm-order-btn"
          >
            Confirm Order
          </button>

        </form>

      </div>

    </div>
  );
}

export default Checkout;