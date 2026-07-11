import { useImmer } from "use-immer";
import { addOrder } from "../contextapi/OrderActions";
import { OrderContext } from "../contextapi/Ordercontext";
import type { Order } from "../interfaces/Order";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function OrderProvider({ children }: Props) {
  const [orders, setOrders] = useImmer<Order[]>([]);

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder: (order: Order) =>
          setOrders((draft) => addOrder(draft, order)),
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
