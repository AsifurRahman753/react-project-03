import React from "react";
import contactBg from "../../assets/contact-background.jpg";
import Materials from "../Home/Materials";
import Testimonial from "../Home/Testimonial";

const Contact = () => {
  return (
    <div className="min-h-screen">
      {/* background banner */}
      <div
        style={{ backgroundImage: `url(${contactBg})` }}
        className="h-[400px] bg-cover bg-center flex items-center justify-center  w-full"
      >
        <h1 className="text-5xl text-white font-bold text-center">
          Contact Us
        </h1>
      </div>
      <Materials />
      <Testimonial />
    </div>
  );
};

export default Contact;
