import React from 'react'
import HeroSection from './HeroSection'
import WhyChoose from './WhyChoose'
import Products from '../Shop/Products'
import Experience from './Experience'
import Materials from './Materials'
import Testimonial from './Testimonial'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <WhyChoose />
      <Products heading={"Best Selling Product"}/>
      <Experience />
      <Materials />
      <Testimonial />
    </div>
  )
}

export default Home
