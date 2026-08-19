import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import ShopPage from '../pages/ShopPage'
import CartPage from '../pages/CartPage'

const ProductDetailsPage = lazy(() => import('../pages/ProductDetailsPage'))
const CheckoutPage = lazy(() => import('../pages/CheckoutPage'))

function LoadingPage() {
	return (
		<main className="empty-state section-wrap">
			<p>Loading...</p>
		</main>
	)
}

export default function AppRoutes() {
	return (
		<Suspense fallback={<LoadingPage />}>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/shop" element={<ShopPage />} />
				<Route path="/cart" element={<CartPage />} />
				<Route path="/product/:id" element={<ProductDetailsPage />} />
				<Route path="/checkout" element={<CheckoutPage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</Suspense>
	)
}
