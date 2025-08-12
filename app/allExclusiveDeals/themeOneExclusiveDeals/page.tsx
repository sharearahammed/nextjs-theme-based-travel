'use client';
import theme1ImgOne from '../../../assets/png/theme1ImgOne.webp';
import theme1ImgTwo from '../../../assets/png/theme1ImgTwo.jpg';
import theme1ImgThree from '../../../assets/png/theme1ImgThree.webp';
import theme1ImgFour from '../../../assets/png/theme1ImgFour.jpg';
import theme1ImgFive from '../../../assets/png/theme1ImgFive.jpg';
import theme1ImgSix from '../../../assets/png/theme1ImgSix.webp';
import Image from 'next/image';

const locations = ['Rajasthan', 'Bali', 'Paris', 'Agra', 'Vietnam', 'Thailand'];

const leftTop = { src: theme1ImgOne, alt: locations[0] };
const leftBottom = [
  { src: theme1ImgTwo, alt: locations[1] },
  { src: theme1ImgThree, alt: locations[2] },
];
const middle = { src: theme1ImgFour, alt: locations[3] };
const right = [
  { src: theme1ImgFive, alt: locations[4] },
  { src: theme1ImgSix, alt: locations[5] },
];

const ImgCard = ({
  src,
  alt,
  className,
}: {
  src: any;
  alt: string;
  className?: string;
}) => (
  <div
    className={`${
      className ?? ''
    } relative rounded overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group`}>
    <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} />
    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-lg font-semibold transition-opacity duration-300 rounded">
      {alt}
    </div>
  </div>
);

const ThemeOneExclusiveDeal = () => (
  <div className="max-w-5xl mx-auto p-4">
    <h2 className="text-2xl font-bold mb-6">Exclusive Deals 1</h2>

    <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[500px]">
      {/* Left column */}
      <div className="flex flex-col justify-between row-span-3 gap-3">
        <ImgCard src={leftTop.src} alt={leftTop.alt} className="h-2/4" />
        <div className="flex space-x-3 h-2/4">
          {leftBottom.map(({ src, alt }) => (
            <ImgCard key={alt} src={src} alt={alt} className="flex-1" />
          ))}
        </div>
      </div>

      {/* Middle column */}
      <ImgCard src={middle.src} alt={middle.alt} className="row-span-3" />

      {/* Right column */}
      <div className="flex flex-col justify-between row-span-3 gap-3">
        {right.map(({ src, alt }) => (
          <ImgCard key={alt} src={src} alt={alt} className="h-2/4" />
        ))}
      </div>
    </div>
  </div>
);

export default ThemeOneExclusiveDeal;
