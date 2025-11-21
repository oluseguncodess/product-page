import CartIcon from '../assets/images/icon-cart.svg?react';
import minus from '../assets/images/icon-minus.svg';
import plus from '../assets/images/icon-plus.svg';
import { useStoreContext } from '../contexts/hooks/useStoreContext';
export default function ProductDescription() {
  const { handleDecrement, addToCart, product } = useStoreContext();
  return (
    <div className='md:w-1/2 w-full flex items-center md:justify-end p-4 md:p-0'>
      <div className='md:max-w-[450px] w-full flex flex-col'>
        <h2 className='uppercase text-dark-grayish-blue font-[700] md:text-[0.85rem] tracking-[0.16em] mb-4'>
          Sneaker company
        </h2>
        <h3 className='capitalize text-black md:text-[2.5rem] text-[1.8rem] leading-9 font-bold md:leading-12 md:mb-10 mb-5 text-'>
          Fall limited edition sneakers
        </h3>
        <p className='text-dark-grayish-blue md:mb-5 mb-6 md:leading-6 leading-7'>
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they'll withstand everything
          the weather can offer.
        </p>
        <div className='flex md:flex-col items-center md:items-start justify-between gap-3 mb-5 md:mb-8'>
          <div className='flex gap-4 items-center'>
            <span className='text-black text-[1.7rem] font-bold tracking-wider'>
              $125.00
            </span>
            <span className='px-1.5 py-0.5 bg-black text-white w-12 text-center rounded-[4px] font-bold'>
              50%
            </span>
          </div>
          <span className='text-dark-grayish-blue line-through font-bold'>
            $250.00
          </span>
        </div>
        <div className='flex gap-5 flex-col md:flex-row'>
          <div className='flex md:w-[150px] w-full h-[55px] items-center justify-between px-4 md:py-3 bg-light-grayish-blue rounded-[10px]'>
            <button
              onClick={() => handleDecrement()}
              className='hover:cursor-pointer hover:opacity-50'
            >
              <img src={minus} alt='decrement' />
            </button>
            <span className='font-bold'>{product.quantity}</span>
            <button
              onClick={() => addToCart()}
              className='hover:cursor-pointer hover:opacity-50'
            >
              <img src={plus} alt='increment' />
            </button>
          </div>
          <button
            className='flex justify-center gap-6 md:w-[270px] w-full h-[55px] bg-orange items-center rounded-xl hover:cursor-pointer hover:opacity-80'
            onClick={() => addToCart()}
          >
            <div className='w-10 h-10 flex justify-center items-center'>
              <CartIcon className='w-6 h-6 text-black' />
            </div>
            <p className='font-semibold'>Add to cart</p>
          </button>
        </div>
      </div>
    </div>
  );
}
