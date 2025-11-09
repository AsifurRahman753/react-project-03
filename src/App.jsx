import React from "react";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <div>
          <Navbar />
          <main className="min-h-screen">
            <Outlet />
          </main>
          <Footer />
          <ScrollToTopButton />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
App;
