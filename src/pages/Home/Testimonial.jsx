// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Pagination, Navigation } from "swiper/modules";

import { reviews } from "../../utils/reviews.js";

// custom fuc$king css
import "./testimonial.css";

//importing ratings
import Rating from "../Shop/Rating.jsx";

const Testimonial = () => {
  return (
    <section className="section-container">
      {/* Subheading and Heading */}
      <div className="text-center mb-12">
        <h3 className="text-primary uppercase font-semibold">Testimonials</h3>
        <h2 className="text-4xl font-bold">What Our Clients Say</h2>
      </div>
      {/* Carousel */}
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper max-w-7xl mx-auto relative "
      >
        {reviews.map((review, i) => (
          <SwiperSlide
            key={i}
            style={{ backgroundImage: `url(${review.coverImg})` }}
            className="bg-no-repeat bg-cover"
          >
            {/* parent div */}
            <div className="h-[547px] flex justify-center items-center">
              <div className="bg-white md:w-4/5 p-4 relative rounded-lg">
                <img
                  src={review.image}
                  className="size-20 ring-3 ring-primary rounded-full absolute -top-5 left-1/2 -translate-x-1/2 "
                />
                {/* div after image */}
                <div className="mt-16 text-center">
                  <h2 className="text-secondary text-xl font-semibold mb-2">
                    {review.name}
                  </h2>
                  <h3 className=" mb-3 dark:text-black">Verified Customer</h3>
                  <p className="text-gray-500 px-12 md:px-0">{review.review}</p>
                  {/* rating */}
                  <div className="w-full mx-auto my-8  flex items-center justify-center text-center">
                    <Rating ratings={review.rating} />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonial;
