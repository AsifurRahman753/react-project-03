import React, { useContext } from "react";
import expricences from "../../assets/expricences.png";
import MoreInfoButton from "../../components/MoreInfoButton";
import { ThemeContext } from "../../context/ThemeContext";

const Experience = () => {
  const {isDarkMode} = useContext(ThemeContext);
  return (
    <section className="section-container my-12 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="md:w-1/2 md:h-[547px]">
        <img src={expricences} className="h-full w-full"/>
      </div>
      <div className="md:w-1/2 mx-auto">
        <h3 className="text-primary font-semibold uppercase">experiences</h3>
        <h2 className="font-bold text-2xl uppercase my-5">we provide you the best experience</h2>
        <p className={`text-base ${isDarkMode ? "text-white" : "text-gray-600"} mb-12`}>You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
        <MoreInfoButton text="More Info"/>
      </div>
    </section>
  );
};

export default Experience;
