import React from 'react'
import bannerImg from "../../assets/banner.png"
import Products from './Products'

const Shop = () => {
  return (
    <div className='min-h-screen'>
      {/* background banner */}
      <div style={{backgroundImage: `url(${bannerImg})`}} className='h-[400px] bg-cover bg-center flex items-center justify-center  w-full'>
        <h1 className='text-5xl text-white font-bold text-center'>Shop Our Products</h1>
      </div>
      {/* products */}
      <Products heading={"What's Your Choice"}/>
    </div>
  )
}

export default Shop