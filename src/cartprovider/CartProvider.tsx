import { useImmer } from "use-immer";
import { CartContext } from '../contextapi/CartContext';
import { addToCart, removeFromCart,   clearCart, increaseQuantity, decreaseQuantity } from '../contextapi/CartActions';
import type { CartItem } from "../interfaces/CartItem";

interface CartProviderProps {
  children: React.ReactNode;
}

function CartProvider({ children }: CartProviderProps) {

  const [cart, setCart] = useImmer<CartItem[]>([]);

  return (
    <CartContext.Provider
      value={{
        
        cart,

        addToCart: (product) => {

          console.log("2️⃣ CartProvider addToCart triggered:", product);

          setCart((draft) => addToCart(draft, product))
        },

        removeFromCart: (id) => setCart((draft) => removeFromCart(draft, id)),

        increaseQuantityCart: (id) =>setCart((draft) => increaseQuantity(draft, id)),

        decreaseQuantityCart: (id) =>setCart((draft) => decreaseQuantity(draft, id)),

         clearCart: () => setCart((draft) => clearCart(draft)),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;