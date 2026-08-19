import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { useCart } from '../context/CartContext'
import formatCurrency from '../utils/formatCurrency'

function CartPage() {
	const { cart, total, updateQuantity, removeFromCart } = useCart()

	if (cart.length === 0) {
		return <main className="empty-state section-wrap"><p className="eyebrow">Your selection</p><h1>Your cart is empty.</h1><Link to="/shop" className="button button-dark">Browse products</Link></main>
	}

	return (
		<main className="cart-page section-wrap">
			<div className="page-intro compact"><div><p className="eyebrow">Your selection</p><h1>Shopping cart.</h1></div><p className="intro-copy">Review your items before checkout.</p></div>
			<div className="checkout-layout">
				<div className="cart-items">{cart.map((item) => <CartItem key={item.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />)}</div>
				<aside className="checkout-panel"><div className="summary-line"><span>Total</span><strong>{formatCurrency(total)}</strong></div><p className="shipping-note">Free shipping on every order.</p><Link to="/checkout" className="button button-dark">Continue to checkout</Link></aside>
			</div>
		</main>
	)
}

export default CartPage
