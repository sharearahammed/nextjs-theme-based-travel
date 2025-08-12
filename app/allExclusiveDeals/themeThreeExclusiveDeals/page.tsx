'use client';
import { FaAngleDown } from 'react-icons/fa6';
import React from 'react';
import Image from 'next/image';

import theme2ImgFive from '../../../assets/png/theme2ImgFive.jpg';
import theme1ImgOne from '../../../assets/png/theme1ImgOne.webp';
import theme1ImgTwo from '../../../assets/png/theme1ImgTwo.jpg';
import theme1ImgThree from '../../../assets/png/theme1ImgThree.webp';
import theme1ImgFour from '../../../assets/png/theme1ImgFour.jpg';
import theme1ImgFive from '../../../assets/png/theme1ImgFive.jpg';

const promos = [
  {
    id: 1,
    image: theme2ImgFive,
    logo: '/your-logo.png',
    logoName: 'Logo One',
    description: 'This is some descriptive text for promo one.',
    buttonText: 'Use Code: ICICICIAMZ',
  },
  {
    id: 2,
    image: theme1ImgOne,
    logo: '/your-logo.png',
    logoName: 'Logo Two',
    description: 'Promo two has some other details here.',
    buttonText: 'Use Code: SAVE20',
  },
  {
    id: 3,
    image: theme1ImgTwo,
    logo: '/your-logo.png',
    logoName: 'Logo Three',
    description: 'Details about promo three go here.',
    buttonText: 'Use Code: DISCOUNT30',
  },
  {
    id: 4,
    image: theme1ImgThree,
    logo: '/your-logo.png',
    logoName: 'Logo Four',
    description: 'Promo four details.',
    buttonText: 'Use Code: DEAL40',
  },
  {
    id: 5,
    image: theme1ImgFour,
    logo: '/your-logo.png',
    logoName: 'Logo Five',
    description: 'Promo five details.',
    buttonText: 'Use Code: OFFER50',
  },
  {
    id: 6,
    image: theme1ImgFive,
    logo: '/your-logo.png',
    logoName: 'Logo Six',
    description: 'Promo six details.',
    buttonText: 'Use Code: SPECIAL60',
  },
];

const ThemeThreeExclusiveDeal = () => (
  <div className="max-w-7xl mx-auto p-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {promos.map((promo) => (
        <div
          key={promo.id}
          className="flex border rounded-md overflow-hidden h-[200px]">
          {/* Left Image */}
          <div className="w-[50%] relative">
            <Image
              src={promo.image}
              alt={`Promo ${promo.id}`}
              fill
              style={{ objectFit: 'cover' }}
              className="rounded-l-md"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-between p-4 flex-1">
            {/* 1) Logo + Logo Name */}
            <div className="flex items-center space-x-3">
              <Image
                src={promo.image}
                alt={`logo`}
                width={30}
                height={30}
                className="object-contain rounded-full"
              />
              <span className="text-sm font-semibold">{promo.logoName}</span>
            </div>

            {/* 2) Text */}
            <p className="text-gray-700 mt-2 text-[12px]">
              {promo.description}
            </p>

            {/* 3) Video details + dropdown arrow */}
            <button className="flex items-center text-blue-600 mt-4 hover:underline focus:outline-none text-[12px]">
              Video Details
              <FaAngleDown className="w-5 h-5 ml-1" />
            </button>

            {/* 4) Button with no border, rounded, and text */}
            <button
              className="mt-4 bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition rounded text-[11px]"
              type="button">
              {promo.buttonText}
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ThemeThreeExclusiveDeal;
