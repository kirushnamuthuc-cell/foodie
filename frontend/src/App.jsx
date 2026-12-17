import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Restaurants from "./pages/Restaurants";
import Login from "./pages/login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import "./App.css";
import MyOrders from "./pages/MyOrders";
import FoodDetails from "./pages/FoodDetails";
import Favorites from "./pages/Favorites";
import OrderTracking from "./pages/OrderTracking";
import AdminOrders from "./pages/AdminOrders";
import AdminLogin from "./pages/AdminLogin";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>

      <Navbar cart={cart} />

      <Routes>

        <Route
          path="/"
          element={<Home setCart={setCart} />}
        />

        <Route
          path="/menu"
          element={<Menu setCart={setCart} />}
        />

        <Route
          path="/restaurants"
          element={<Restaurants />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

   <Route
  path="/cart"
  element={<Cart cart={cart} setCart={setCart} />}
/>

<Route
  path="/checkout"
  element={<Checkout cart={cart} />}
/>

<Route
  path="/order-success"
  element={<OrderSuccess />}
/>
<Route
  path="/my-orders"
  element={<MyOrders />}
/>
<Route
  path="/food-details"
  element={<FoodDetails setCart={setCart} />}
/>
<Route
  path="/favorites"
  element={<Favorites />}
/>
<Route
  path="/order-tracking/:id"
  element={<OrderTracking />}
/>
<Route
  path="/admin-orders"
  element={<AdminOrders />}
/>
<Route
  path="/admin-login"
  element={<AdminLogin />}
/>
<Route
  path="/profile"
  element={<Profile />}
/>
<Route
  path="/about"
  element={<About />}
 />

      </Routes>
      <Footer />

    </BrowserRouter>
  );
}

export default App;