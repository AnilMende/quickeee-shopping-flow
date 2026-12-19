
import { Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Products from "./pages/Products.jsx";

const Placeholder = ({ title }) => {
  return (
    <main className="flex-1 min-h-[60vh] flex items-center justify-center">
      <h1 className="text-3xl font-bold">{title}</h1>
    </main>
  );
}

const App = () => {
  
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Products />} />
            <Route
              path="/bag"
              element={<Placeholder title="Shopping Bag" />}
            />
            <Route
              path="/coupons"
              element={<Placeholder title="Coupons" />}
            />
            <Route
              path="/checkout"
              element={<Placeholder title="Checkout" />}
            />
            <Route
              path="/success"
              element={<Placeholder title="Payment Success" />}
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
