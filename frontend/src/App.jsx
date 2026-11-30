import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Home from "./pages/Home";

import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import AdminDashboard from "./admin/AdminDashboard";
import ManageOrders from "./admin/ManageOrders";
import "./index.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
             <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Auth />} />
             <Route path="/register" element={<Auth />} />
             <Route path="/admin" element={<AdminDashboard />} />
             <Route path="/orders" element={<ManageOrders />} />
      
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;