import { useContext } from "react";
import { StoreContext } from "../store";

export function useStoreContext() {
  const context = useContext(StoreContext)
  if(context === undefined) {
    throw new Error('Context must be used within provider')
  }
  return context
}