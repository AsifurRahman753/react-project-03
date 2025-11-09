import React, { useContext } from "react";
import MoreInfoButton from "../../components/MoreInfoButton";
import material1 from "../../assets/material1.png";
import material2 from "../../assets/material2.png";
import material3 from "../../assets/material3.png";
import { ThemeContext } from "../../context/ThemeContext";

const Materials = () => {
  const {isDarkMode} = useContext(ThemeContext);
  return (
    <section className="section-container flex flex-col md:flex-row gap-8 justify-center items-center">
      <div className="md:w-1/2 mx-auto">
        <h3 className="text-primary font-semibold uppercase">Materials</h3>
        <h2 className="font-bold text-2xl uppercase my-5">
          Very serious materials for making furniture
        </h2>
        <p className={`text-base ${isDarkMode ? "text-white" : "text-gray-600"} mb-12`}>
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price
        </p>
        <MoreInfoButton text="More Info" />
      </div>
      {/* img section */}
      <div className="md:w-1/2 mx-auto grid grid-cols-2 md:grid-cols-3 items-center md:items-end">
        <div>
          <img src={material1} />
          <img src={material2} />
        </div>
        <div className="md:col-span-2">
          <img src={material3} className=" w-full md:h-[547px]" />
        </div>
      </div>
    </section>
  );
};

export default Materials;
