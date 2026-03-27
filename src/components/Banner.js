import React from 'react'

function Banner() {
  return (
    <div className="h-[10vh] md:h-[90vh] bg-cover bg-center flex items-end" style={{ backgroundImage: 'url("https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/DB176BD1488D7E4822256EF1778C124FC17388FC1E7F0F6D89B38AFF5FB001F6/scale?width=1200&amp;aspectRatio=1.78&amp;format=webp")' }}>

      <div className='text-white text-2xl text-center w-full bg-gray-900/60 p-4'>Avengers Endgame</div>
    </div>
  )
}

export default Banner
