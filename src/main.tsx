import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ProductsProvider } from './components/context/ProductProvider'
import { CartProvider } from './components/context/CartProvider'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProductsProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ProductsProvider>
  </StrictMode>,
)
