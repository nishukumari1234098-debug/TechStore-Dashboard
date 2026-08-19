import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Header() {
	const { count } = useCart()

	return (
		<header className="site-header">
			<Link to="/" className="brand">
				<span className="brand-mark">+</span> TECHSTORE
			</Link>

			<nav className="main-nav" aria-label="Main navigation">
				<NavLink to="/" end>Home</NavLink>
				<NavLink to="/shop">Shop</NavLink>
				<NavLink to="/checkout">Checkout</NavLink>
			</nav>

			<Link to="/cart" className="cart-link">
				Cart <span className="cart-count">{count}</span>
			</Link>
		</header>
	)
}

export default Header
