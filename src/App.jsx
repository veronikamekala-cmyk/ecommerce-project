import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { useContext, useState } from "react";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { CartContext } from "./context/CartContext";

function AppContent() {
  const { cartItems = [] } = useContext(CartContext) || {};
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800 sticky top-0 bg-gray-950 z-50">

        <h1 className="text-3xl font-bold text-cyan-400">
          NovaCart
        </h1>

        <div className="flex gap-8 text-lg">

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({cartItems.length})</Link>

          {!isLoggedIn ? (
            <Link
              to="/login"
              className="bg-cyan-400 text-black px-5 py-2 rounded-xl font-bold"
            >
              Login / Signup
            </Link>
          ) : (
            <button
              onClick={() => setIsLoggedIn(false)}
              className="bg-red-500 px-5 py-2 rounded-xl font-bold"
            >
              Logout
            </button>
          )}

        </div>
      </nav>

      {/* Routes (YOUR ORIGINAL PAGES RESTORED) */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:category" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}