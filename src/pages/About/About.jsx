import React from "react";
import aboutBackgroundImg from "../../assets/about-background.jpg"
import Experience from "../Home/Experience";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* background banner */}
      <div
        style={{ backgroundImage: `url(${aboutBackgroundImg})` }}
        className="h-[400px] bg-cover bg-center flex items-center justify-center  w-full"
      >
        <h1 className="text-5xl text-white font-bold text-center">
          About Us
        </h1>
      </div>
      <Experience />
    </div>
  );
};

export default About;
