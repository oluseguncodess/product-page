import { StoreContext } from './store';
import { useState } from 'react';
import thumbnail1 from '../assets/images/image-product-1-thumbnail.jpg';
import thumbnail2 from '../assets/images/image-product-2-thumbnail.jpg';
import thumbnail3 from '../assets/images/image-product-3-thumbnail.jpg';
import thumbnail4 from '../assets/images/image-product-4-thumbnail.jpg';

const THUMBNAILS = [
  { id: 1, image: thumbnail1 },
  { id: 2, image: thumbnail2 },
  { id: 3, image: thumbnail3 },
  { id: 4, image: thumbnail4 },
];

export default function StoreProvider({ children }) {
  const [thumbnails] = useState(THUMBNAILS);
  const [product, setProduct] = useState({ id: 1, price: 125, quantity: 0 });

  function addToCart() {
    setProduct((product) =>
      product.quantity === 0
        ? { ...product, quantity: 1 }
        : { ...product, quantity: product.quantity++ }
    );
  }

  function handleDecrement() {
    setProduct((product) =>
      product.quantity === 0
        ? {...product, quantity: 0}
        : { ...product, quantity: product.quantity-- }
    );
  }

  function removeItemFromCart() {
    setProduct({ id: 1, price: 125, quantity: 0 })
  }

  const ctxValue = {
    thumbnails,
    product,
    addToCart,
    handleDecrement,
    removeItemFromCart
  };
  return (
    <StoreContext.Provider value={ctxValue}>{children}</StoreContext.Provider>
  );
}
