import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { Catalog } from '@/pages/Catalog'
import { Cart } from '@/pages/Cart'
import { Favorites } from '@/pages/Favorites'
import { Privacy } from '@/pages/Privacy'
import { Product } from '@/pages/Product'
import { Checkout } from '@/pages/Checkout'
import { CheckoutSuccess } from '@/pages/CheckoutSuccess'
import { Quiz } from '@/pages/Quiz'
import { ChekKlimat } from '@/pages/ChekKlimat'
import { NotFound } from '@/pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="catalog/:productId" element={<Product />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="checkout/success" element={<CheckoutSuccess />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="chekklimat" element={<ChekKlimat />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
