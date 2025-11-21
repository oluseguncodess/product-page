import { useStoreContext } from '../contexts/hooks/useStoreContext';
import DeleteIcon from '../assets/images/icon-delete.svg?react';
export default function CartItem() {
  const { thumbnails, product, removeItemFromCart } = useStoreContext();
  const totalPrice = product.price * product.quantity;
  return (
    <div className='flex gap-3 items-center justify-between'>
      <div className='w-12.5 h-12.5'>
        <img
          src={thumbnails[0].image}
          alt={'product-1'}
          className='w-full h-full object-cover rounded-[5px]'
        />
      </div>
      <div className='flex flex-col gap-2'>
        <p className='text-dark-grayish-blue/80'>
          Fall Limitted Edition Sneakers
        </p>
        <span className='text-dark-grayish-blue/80'>
          {product.price}.00 x {product.quantity}{' '}
          <span className='font-bold text-black'>${totalPrice}.00</span>
        </span>
      </div>
      <div
        className='w-10 h-10 flex justify-center items-center'
        onClick={removeItemFromCart}
      >
        <DeleteIcon className='w-5 h-5' />
      </div>
    </div>
  );
}
