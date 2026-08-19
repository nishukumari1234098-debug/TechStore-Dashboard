import formatCurrency from '../utils/formatCurrency'

function CartItem({ item, onUpdateQuantity, onRemove }) {
	return (
		<div className="cart-item">
			<img src={item.image} alt="" />
			<div className="cart-item-info">
				<p className="eyebrow">{item.category}</p>
				<h3>{item.name}</h3>
				<span>{formatCurrency(item.price)}</span>
			</div>
			<div className="quantity">
				<button onClick={() => onUpdateQuantity(item.id, -1)} aria-label="Decrease quantity">-</button>
				<span>{item.quantity}</span>
				<button onClick={() => onUpdateQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
			</div>
			<button className="remove" onClick={() => onRemove(item.id)}>Remove</button>
		</div>
	)
}

export default CartItem
