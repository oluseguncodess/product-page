import { useState } from 'react';
import product1 from '../assets/images/image-product-1.jpg';
import product2 from '../assets/images/image-product-2.jpg';
import product3 from '../assets/images/image-product-3.jpg';
import product4 from '../assets/images/image-product-4.jpg';
import Cross from '../assets/images/icon-close.svg?react';
import { useStoreContext } from '../contexts/hooks/useStoreContext';
import Previous from '../assets/images/icon-previous.svg?react';
import Next from '../assets/images/icon-next.svg?react';

const images = [
  { id: 1, image: product1 },
  { id: 2, image: product2 },
  { id: 3, image: product3 },
  { id: 4, image: product4 },
];

export default function ProductModalComponent({ Click }) {
  const [position, setPositon] = useState(0);
  const { thumbnails } = useStoreContext();

  function handleSwitchImage(index) {
    setPositon((position) =>
      index < 0 || index >= images.length ? position : index
    );
  }

  function handleToggleImageForward() {
    setPositon((position) =>
      position === images.length - 1 ? 0 : position + 1
    );
  }

  function handleToggleImageBackward() {
    setPositon((position) =>
      position === 0 ? images.length - 1 : position - 1
    );
  }

  return (
    <div className='flex flex-col gap-5 w-1/2 max-w-[450px] relative'>
      <>
        <button
          className='absolute focus:outline-none cursor-pointer z-20 top-[250px] bg-white w-12 h-12 flex justify-center rounded-full items-center left-[-24px]'
          onClick={handleToggleImageBackward}
        >
          <Previous className='w-4 h-4' />
        </button>
        <button
          className='absolute focus:outline-none cursor-pointer z-20 top-[250px] bg-white w-12 h-12 flex justify-center rounded-full items-center right-[-24px]'
          onClick={handleToggleImageForward}
        >
          <Next className='w-4 h-4 text-orange' />
        </button>
      </>
      <div className='self-end text-white hover:text-orange' onClick={Click}>
        <Cross />
      </div>
      <div className='w-full h-[450px] relative overflow-hidden'>
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.image}
            className={`w-full h-full object-cover rounded-xl absolute top-0 left-0  ${
              index === position ? 'opacity-100 z-10' : 'opacity-0'
            }`}
            alt='product-image'
          />
        ))}
      </div>
      <div className='flex w-full justify-between'>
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
