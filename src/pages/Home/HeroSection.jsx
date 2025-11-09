import React, { useContext } from "react";
import BannerImg from "../../assets/banner.png";
import { FaSearch } from "react-icons/fa";
import { BsMoon, BsSun } from "react-icons/bs";
import TooltipButton from "../../components/TooltipButton";
import { ThemeContext } from "../../context/ThemeContext";

const HeroSection = () => {
  // using context
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  // console.log(isDarkMode);
  return (
    <section
      style={{ backgroundImage: `url(${BannerImg})` }}
      className="relative min-h-screen bg-cover bg-center text-center text-white"
    >
      <div className="relative md:pt-30 pt-28 md:w-1/2 mx-auto px-4 space-y-4  z-10">
        <h1 className=" md:text-5xl text-3xl font-medium">
          Make your interior more minimalistic & modern
        </h1>
        <p className="text-sm md:text-lg md:w-1/2 mx-auto">
          Turn your room with panto into a lot more minimalist and modern with
          ease and speed
        </p>

        {/* Search field with input and icon */}
        <div className="relative  inline-block  z-10">
          <input
            type="text"
            placeholder="Search Furniture"
            className="w-full md:w-80 px-6 py-2 rounded-full placeholder:text-white border border-gray-300 focus:outline-none bg-white/15"
          />
          <div className="bg-primary p-2 rounded-full absolute top-1 right-1 cursor-pointer">
            <FaSearch />
          </div>
        </div>
      </div>

      {/* blur at the bottom */}
      <div className="absolute inset-x-0 -mb-2 bottom-0 h-2/3 bg-linear-to-t from-white via-transparent to-transparent blur-sm"></div>
      {/* 👇 these divs are for understand inset more */}
      {/* <div className="bg-green-500 absolute inset-0"></div> */}
      {/* <div className="bg-green-500 absolute inset-x-0 h-1/2"></div> */}

      {/* hover button for displaying tooltip box */}
      <div className="hidden lg:block absolute bottom-40 left-24 group">
        <TooltipButton
          clr1={"bg-red-700"}
          clr2={"bg-green-700"}
          clr3={"bg-blue-700"}
        />
      </div>
      <div className="hidden lg:block absolute bottom-52 left-96 group">
        <TooltipButton
          clr1={"bg-yellow-700"}
          clr2={"bg-fuchsia-700"}
          clr3={"bg-pink-700"}
        />
      </div>
      <div className="hidden lg:block absolute bottom-24 right-[820px] group">
        <TooltipButton
          clr1={"bg-orange-700"}
          clr2={"bg-amber-700"}
          clr3={"bg-yellow-700"}
        />
      </div>
      <div className="hidden lg:block absolute bottom-35 right-28 group">
        <TooltipButton
          clr1={"bg-lime-700"}
          clr2={"bg-cyan-700"}
          clr3={"bg-blue-700"}
        />
      </div>

      {/* dark and light mode */}
      <div className="absolute bottom-16 right-16 z-40">
        <button
          onClick={toggleTheme}
          className="focus:outline-none font-bold text-lg bg-black text-white p-5 rounded-full "
        >
          {isDarkMode ? <BsSun className="text-yellow-300" /> : <BsMoon />}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
