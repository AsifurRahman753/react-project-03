import React, { useContext, useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "../../utils/products";
import MoreInfoButton from "../../components/MoreInfoButton";
import { ThemeContext } from "../../context/ThemeContext";

const categories = ["Chair", "Beds", "Sofa", "Lamp"];

const Products = ({ heading }) => {
  const {isDarkMode} = useContext(ThemeContext); //dark mode
  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const [visibleProducts, setVisibleProducts] = useState(4);

  // filtering products
  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  );
  // console.log(filteredProducts);

  // load more products function
  function loadmore() {
    setVisibleProducts((prev) => prev + 4);
  }

  return (
    <div className={`${isDarkMode ? "bg-gray-900 text-white" : "bg-bgSecondary"}   `}>
      {/* container div */}
      <div className=" section-container text-center">
        {/* headline */}
        <h1 className="font-bold text-5xl">{heading}</h1>

        {/* category tabs */}
        <div className="bg-[#EEEEEE]  flex flex-col sm:flex-row gap-4 items-center sm:justify-between max-w-lg mx-auto my-5 px-5 py-3 sm:rounded-full rounded-lg text-black">
          {categories.map((category, i) => (
            <button
              onClick={() => setSelectedCategory(category)}
              key={i}
              className={`cursor-pointer hover:bg-primary hover:text-white px-6 py-2 rounded-full ${
                category === selectedCategory ? "bg-primary text-white" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.slice(0, visibleProducts).map((product, i) => (
            <ProductCard key={i} product={product} />
          ))}
        </div>

        {/* load more button */}
        {visibleProducts < filteredProducts.length ? (
          <div
            onClick={loadmore}
            className="flex justify-center items-center my-8"
          >
            <MoreInfoButton text="Show More" />
          </div>
        ) : (
          <div className="flex justify-center items-center my-8">
            <button onClick={() => setVisibleProducts(4)}>
              <MoreInfoButton text="Show Less" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
