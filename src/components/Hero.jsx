import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className="Hero">
      <img src={assets.greenLeaf} width={300} />
      <img src={assets.marvel} width={300} />
      <img src={assets.redFort} width={300} />
    </div>
  )
}

export default Hero