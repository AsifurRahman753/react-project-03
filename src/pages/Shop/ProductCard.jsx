import React, { useContext } from "react";
import { getImgUrl } from "../../utils/getImgUrl.js";
import Rating from "./Rating.jsx";
import { FaCirclePlus } from "react-icons/fa6";
import { ThemeContext } from "../../context/ThemeContext.jsx";
import { CartContext } from "../../context/CartContext.jsx";

const ProductCard = ({ product }) => {
  const { isDarkMode } = useContext(ThemeContext);
  const {addToCart} = useContext(CartContext);
  return (
    <>
      <div key={product.id} className="bg-gray-100 shadow-md">
        {/* img */}
        <div>
          <img
            src={getImgUrl(`${product.imageUrl}`)}
            alt={product.name}
            className="w-full md:h-72 "
          />
        </div>
        {/* texts */}
        <div
          className={`${
            isDarkMode ? "bg-black text-white" : "bg-white"
          }  p-4 text-left space-y-4`}
        >
          <h3 className="text-lg font-extralight text-gray-500">
            {product.category}
          </h3>
          <h2 className="font-semibold text-xl">{product.name}</h2>
          <Rating ratings={product.rating} />
          <div className="flex justify-between">
            <p className="font-semibold text-xl">
              <sup>$ </sup>
              <span>{product.price}</span>
            </p>
            <button onClick={() => addToCart(product)} className="text-2xl cursor-pointer hover:text-primary">
              <FaCirclePlus />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
