import { useState } from 'react';
import cartIcon from '../assets/images/icon-cart.svg';
import avater from '../assets/images/image-avatar.png';
import Actualcart from './ActualCart';

export default function Cart() {
  const [toggleCart, setToggleCart] = useState(false);
  return (
    <div className='flex md:justify-between justify-center gap-5 items-center w-[100px]'>
      <div className='w-5 h-5 hover:cursor-pointer'>
        <img
          src={cartIcon}
          alt='cart'
          className='w-full h-full object-cover'
          onClick={() => setToggleCart((prev) => !prev)}
        />
        <Actualcart active={toggleCart} />
      </div>
      <div className='md:w-10 md:h-10 w-8 h-8 hover:cursor-pointer border-2 border-transparent hover:border-orange rounded-full'>
        <img src={avater} alt='avater' className='w-full h-full object-cover rounded-full' />
      </div>
    </div>
  );
}
