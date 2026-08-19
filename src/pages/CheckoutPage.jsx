import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import CheckoutForm from '../components/CheckoutForm'
import formatCurrency from '../utils/formatCurrency'

function CheckoutPage() {
	const { cart, total, updateQuantity, removeFromCart, clearCart } = useCart()
	const [customer, setCustomer] = useState(null)

	function completeOrder(formData) {
		setCustomer(formData)
		clearCart()
	}

	if (customer) {
		return <main className="success-state section-wrap"><span className="success-icon">✓</span><p className="eyebrow">Order received</p><h1>Thank you, {customer.name.split(' ')[0]}.</h1><p>Your order confirmation was sent to {customer.email}.</p><Link to="/" className="button button-dark">Continue shopping</Link></main>
	}

	if (cart.length === 0) {
		return <main className="empty-state section-wrap"><h1>Your cart is empty</h1><Link to="/" className="text-link">Browse the catalog ↗</Link></main>
	}

	return (
		<main className="checkout-page section-wrap">
			<div className="page-intro compact"><div><p className="eyebrow">Secure checkout</p><h1>Complete your order.</h1></div><p className="intro-copy">Review your products and enter your delivery details.</p></div>
			<div className="checkout-layout">
				<div className="cart-items">{cart.map((item) => <CartItem key={item.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />)}</div>
				<div className="checkout-panel"><div className="summary-line"><span>Subtotal</span><strong>{formatCurrency(total)}</strong></div><CheckoutForm onSuccess={completeOrder} /></div>
			</div>
		</main>
	)
}

export default CheckoutPage
