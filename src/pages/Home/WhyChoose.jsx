import React from "react";
import MoreInfoButton from "../../components/MoreInfoButton";

const WhyChoose = () => {
  return (
    <section className="py-12">
      {/* grid parent container */}
      <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <h2 className="font-bold text-4xl">
          Why <br /> Choosing Us
        </h2>
        {/* divs */}
        <div className="space-y-2">
          <h3 className="font-semibold text-2xl">Luxury facilities</h3>
          <p className="text-base">The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.</p>
          <MoreInfoButton text={"More Info"} className="flex"/>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-2xl">Affordable Price</h3>
          <p className="text-base">You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.</p>
          <MoreInfoButton text={"More Info"} className="flex"/>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-2xl">Many Choices</h3>
          <p className="text-base">We provide many unique work space choices so that you can choose the workspace to your liking.</p>
          <MoreInfoButton text={"More Info"} className="flex"/>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
