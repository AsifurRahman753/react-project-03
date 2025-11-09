import React from 'react'
import arrow from "../assets/button-icon.png"

const MoreInfoButton = ({text}) => {
  return (
    <button className='flex items-center text-primary gap-2 cursor-pointer'>
        {text} <img src={arrow} />
    </button>
  )
}

export default MoreInfoButton