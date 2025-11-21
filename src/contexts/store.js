import { createContext } from "react";

export const StoreContext = createContext({
  thumbnails: [],
  product: {},
  addToCart: () => {},
  handleDecrement: () => {},
  removeItemFromCart: () => {}
})