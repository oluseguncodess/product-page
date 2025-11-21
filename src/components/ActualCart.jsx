import { useStoreContext } from '../contexts/hooks/useStoreContext';
import CartItem from './CartItem';

export default function Actualcart({ active }) {
  const { product } = useStoreContext();
  return (
    <div
      className={`md:w-[370px] w-[95%] h-[250px] absolute md:right-27 md:left-[69%] left-1/2 md:top-18 top-48 transform -translate-x-1/2 md:-translate-x-0 md:-translate-y-0 -translate-y-1/2 rounded-xl bg-white shadow-xl z-50 ${
        active ? 'block' : 'hidden'
      }`}
    >
      <div className='flex flex-col items-center justify-center'>
        <div className='pt-4 pl-4 border-b-1 border-grayishblue/50 h-[65px] w-full'>
          <p className='text-black font-medium'>Cart</p>
        </div>
        {product.quantity > 0 ? (
          <div className='p-4 flex flex-col gap-3'>
            <CartItem />
            <div className='w-full'>
              <button className='bg-orange h-[55px] w-full rounded-[5px] flex justify-center items-center text-black font-bold'>
                Checkout
              </button>
            </div>
          </div>
        ) : (
          <p className='text-gray-600 font-bold p-4 h-[185px] flex items-center'>Your cart is empty</p>
        )}
      </div>
    </div>
  );
}
