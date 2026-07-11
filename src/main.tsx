import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CartProvider from './cartprovider/CartProvider.tsx'
import { OrderProvider } from './cartprovider/OrderProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <OrderProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </OrderProvider>
  </StrictMode>,
)
