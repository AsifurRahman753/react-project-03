import React, { useContext } from "react";
import { Link } from "react-router";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";

const Footer = () => {
  const {isDarkMode} = useContext(ThemeContext);
  return (
    <footer className={`${isDarkMode ? "bg-gray-700 text-white" : "bg-bgSecondary"}  py-12`}>
      {/* upper parent div */}
      <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* div 01 with span 2 */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">
            <Link to="/">Panto</Link>
          </h2>
          <p>
            {" "}
            The advantage of hiring a workspace with us is that givees you
            comfortable service and all-around facilities.
          </p>
        </div>
        {/* div 02 */}
        <div>
          <h3 className="font-semibold text-primary text-lg mb-2">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-primary">
                Email Marketing
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary">
                Campaigns
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary">
                Branding
              </Link>
            </li>
          </ul>
        </div>
        {/* div 03 */}
        <div>
          <h3 className="font-semibold text-primary text-lg mb-2">Furniture</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-primary">
                Beds
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary">
                Chair
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-primary">
                All
              </Link>
            </li>
          </ul>
        </div>
        {/* div 04 */}
        <div>
          <h3 className="font-semibold text-primary text-lg mb-2">Follow Us</h3>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="hover:text-primary flex space-x-2 items-center"
              >
                <FaFacebookF />
                <span>Facebook</span>
              </Link>
            </li>
            <li>
              <Link
                to="/"
                className="hover:text-primary flex space-x-2 items-center"
              >
                <FaTwitter />
                <span>Twitter</span>
              </Link>
            </li>
            <li>
              <Link
                to="/"
                className="hover:text-primary flex space-x-2 items-center"
              >
                <FaInstagram />
                <span>Instagram</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
      {/* lower parent div */}
      <div className={`section-container ${isDarkMode ? "text-white" : "text-gray-600"}  border-t border-gray-300 mt-12 flex flex-col sm:flex-row sm:justify-between items-center gap-4`}>
        <p>&copy; copyright {new Date().getFullYear()}</p>

        <p className="flex gap-5">
          <Link to="/" className="hover:text-primary">Terms & Conditions</Link>
          <Link to="/" className="hover:text-primary">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
