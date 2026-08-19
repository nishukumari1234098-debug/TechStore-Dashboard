import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import formatCurrency from '../utils/formatCurrency'

function ProductCard({ product, onAdd }) {
	const [added, setAdded] = useState(false)
	const productName = product.name || product.title || 'Product'

	function handleAdd() {
		onAdd(product)
		setAdded(true)
		window.setTimeout(() => setAdded(false), 1200)
	}

	return (
		<article className="product-card">
			<Link to={`/product/${product.id}`} className="product-image">
				<img src={product.image} alt={productName} />
				{product.badge && <span className="product-badge">{product.badge}</span>}
			</Link>

			<div className="product-card-body">
				<div className="product-meta">
					<span>{product.category}</span>
					<span>★ {product.rating?.rate || 'New'}</span>
				</div>

				<Link to={`/product/${product.id}`}>
					<h3>{productName}</h3>
				</Link>

				<div className="card-bottom">
					<strong>{formatCurrency(product.price)}</strong>
					<button className="add-button" onClick={handleAdd}>
						{added ? 'Added' : 'Add +'}
					</button>
				</div>
			</div>
		</article>
	)
}

export default memo(ProductCard)
