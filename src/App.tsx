import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { Cursor, ToastProvider } from '@/components/ui'
import { AuthProvider } from '@/lib/auth'
import { StoreProvider } from '@/lib/store'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import NotFound from '@/pages/NotFound'
import PcBuilder from '@/pages/PcBuilder'
import ProductPage from '@/pages/Product'
import Shop from '@/pages/Shop'
import Wishlist from '@/pages/Wishlist'

/** Route map. Keep scripts/screenshot.mjs ROUTES in sync so submission screenshots cover every screen. */
export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <ToastProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Cursor />
            <Routes>
              <Route element={<PublicLayout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="shop/:category" element={<Shop />} />
                <Route path="new-in" element={<Shop preset="new" />} />
                <Route path="offers" element={<Shop preset="offers" />} />
                <Route path="product/:id" element={<ProductPage />} />
                <Route path="pc-builder" element={<PcBuilder />} />
                <Route path="wishlist" element={<Wishlist />} />
                <Route path="cart" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="*" element={<NotFound />} />
              </Route>
              <Route path="/login" element={<Login />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </StoreProvider>
    </AuthProvider>
  )
}
