'use client';

import React, { useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';

import theme2ImgOne from '../../../assets/png/theme2ImgOne.jpeg';
import theme2ImgTwo from '../../../assets/png/theme2ImgTwo.webp';
import theme2ImgThree from '../../../assets/png/theme2ImgThree.webp';
import theme2ImgFour from '../../../assets/png/theme2ImgFour.webp';
import theme2ImgFive from '../../../assets/png/theme2ImgFive.jpg';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const images = [
  { src: theme2ImgOne, alt: 'Image 1' },
  { src: theme2ImgTwo, alt: 'Image 2' },
  { src: theme2ImgThree, alt: 'Image 3' },
  { src: theme2ImgFour, alt: 'Image 4' },
  { src: theme2ImgFive, alt: 'Image 5' },
];

const ThemeTwoExclusiveDeal = () => {
  const [current, setCurrent] = useState<Number>(0);
  const totalDots = 5;
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    // beforeChange: (_old, newIndex) => setCurrent(newIndex),
    // customPaging: (i: number) => {
    //   const middleIndex = Math.floor(totalDots / 2);

    //   let size = 7;
    //   let bgColor = '';

    //   if (i === middleIndex) {
    //     size = 11; // middle dot bigger
    //     bgColor = '';
    //   } else if (i === current) {
    //     // currently active dot (not middle)
    //     size = 7;
    //     bgColor = '';
    //   }

    //   return (
    //     <button
    //       style={{
    //         width: size,
    //         height: size,
    //         borderRadius: '50%',
    //         backgroundColor: bgColor,
    //         border: 'none',
    //         padding: 0,
    //         margin: '3.5px 4.5px',
    //         cursor: 'pointer',
    //         transition: 'all 0.3s ease',
    //       }}
    //     />
    //   );
    // },
    // appendDots: (dots: React.ReactNode) => (
    //   <div>
    //     <ul style={{ margin: 0, display: 'flex', justifyContent: 'center' }}>
    //       {dots}
    //     </ul>
    //   </div>
    // ),
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="mb-6 text-2xl font-semibold text-gray-600">
        Save Big with Limited-Time Travel Offers
      </div>
      <div className="max-w-5xl mx-auto p-4 slider-wrapper">
        <Slider {...settings}>
          {images.map(({ src, alt }) => (
            <div key={alt} className="relative h-[200px]">
              <Image
                src={src}
                alt={alt}
                fill
                style={{ objectFit: 'cover', borderRadius: '0.6rem' }}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ThemeTwoExclusiveDeal;
