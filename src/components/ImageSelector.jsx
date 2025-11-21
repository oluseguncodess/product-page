import { useState } from 'react';
import product1 from '../assets/images/image-product-1.jpg';
import product2 from '../assets/images/image-product-2.jpg';
import product3 from '../assets/images/image-product-3.jpg';
import product4 from '../assets/images/image-product-4.jpg';
import Cross from '../assets/images/icon-close.svg?react';
import { useStoreContext } from '../contexts/hooks/useStoreContext';

const images = [
  { id: 1, image: product1 },
  { id: 2, image: product2 },
  { id: 3, image: product3 },
  { id: 4, image: product4 },
];

export default function ImageSelector({ Click}) {
  const [position, setPositon] = useState(0);
  const { thumbnails } = useStoreContext();

  function handleSwitchImage(index) {
    setPositon((position) =>
      index < 0 || index >= images.length ? position : index
    );
  }

  return (
    <div className='flex flex-col gap-5 md:w-1/2 w-full md:max-w-[450px] relative'>
      <div
        className='w-full md:h-[450px] h-[300px] relative overflow-hidden'
        onClick={Click}
      >
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.image}
            className={`w-full h-full object-cover md:rounded-xl absolute top-0 left-0  ${
              index === position ? 'opacity-100 z-10' : 'opacity-0'
            }`}
            alt='product-image'
          />
        ))}
      </div>
      <div className='hidden w-full justify-between md:flex'>
        {thumbnails.map((thumb, index) => (
          <div
            key={thumb.id}
            className={`w-22.5 h-22.5 ${
              index === position ? 'border-3 border-orange rounded-xl' : ''
            }`}
            onClick={() => handleSwitchImage(index)}
          >
            <img
              src={thumb.image}
              alt='image-1-thumbnail'
              className={`w-full h-full object-cover hover:opacity-50 cursor-pointer ${
                index === position ? 'opacity-50 rounded-none' : 'rounded-xl'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
