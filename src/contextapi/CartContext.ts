import { createContext } from "react";
import type { CartItem } from "../interfaces/CartItem";
import type { Product } from "../interfaces/Product";


//1.Declare all the types 
export interface CartContextType {
         cart: CartItem[];

  addToCart: (product:Product) => void;

  removeFromCart: (id: number) => void;

  increaseQuantityCart: (id: number) => void;

  decreaseQuantityCart: (id: number) => void;

  clearCart: () => void;


}
//2.create the context :: box object
export const CartContext = createContext<CartContextType>(null!);