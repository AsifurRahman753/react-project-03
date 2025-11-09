import React, { useContext, useEffect, useState } from "react";
import { NavLink, Link } from "react-router";
import { BsCart2 } from "react-icons/bs";
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

// re-useable menu items in array of objects
const menuItems = [
  { label: "Furniture", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

// re-useable menu items
function MenuItems({ handleToggling }) {
  return (
    <ul className="flex flex-col md:flex-row gap-8">
      {menuItems.map((item, i) => (
        <li key={i} onClick={handleToggling}>
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : "hover:text-primary"
            }
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

// The actual component 🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩🚩
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false); //useStae for navbar toggling
  const [isScrolling, setIsScrolling] = useState(false); //useState for scrolling
  // using cart context
  const {cartCount} = useContext(CartContext);

  // navbar toggling handler
  function handleToggling() {
    setMenuOpen((prev) => !prev);
  }

  //handling scrolling
  useEffect(() => {
    function handleScrolling() {
      if (window.scrollY > 50) {
        setIsScrolling(true);
      } else {
        setIsScrolling(false);
      }
    }
    window.addEventListener("scroll", handleScrolling);
    return () => window.removeEventListener("scroll", handleScrolling);
  }, []);

  return (
    // learns: we had used (inset: 0 ⚠) instead (top-0 left-0 w-full)
    <header
      className={`fixed top-0 left-0 w-full z-50 ${
        isScrolling ? "bg-white shadow-md text-black" : "bg-transparent text-white"
      }`}
    >
      <nav className="flex justify-between items-center py-6  container p-4 mx-auto ">
        {/* logo */}
        <Link to="/" className="font-bold text-2xl">
          Panto
        </Link>
        {/* menu items : Desktop*/}
        <div className="hidden md:block">
          <MenuItems />
        </div>
        {/* cart */}
        <div className="hidden md:block relative">
          <BsCart2 className="text-2xl cursor-pointer" />
          <sup className="absolute -top-3 right-0 bg-primary text-white rounded-full size-5 flex items-center justify-center text-xs">
            {cartCount}
          </sup>
        </div>
        {/* mobile nav button */}
        <button onClick={handleToggling} className="md:hidden text-xl">
          {menuOpen ? null : <FaBars />}
        </button>
        {/* mobile menu items */}
        <div
          className={`md:hidden bg-black/80 fixed inset-0 text-white ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          } transition-transform duration-300 flex flex-col justify-center items-center`}
        >
          <button
            onClick={handleToggling}
            className="absolute top-8 right-5 text-xl"
          >
            <FaTimes />
          </button>
          {/* menu item */}
          <div>
            <MenuItems handleToggling={handleToggling} />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
