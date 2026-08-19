import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import useFetch from '../hooks/useFetch'
import formatCurrency from '../utils/formatCurrency'

function ProductDetailsPage() {
	const { id } = useParams()
	const navigate = useNavigate()
	const { addToCart } = useCart()
	const [added, setAdded] = useState(false)
	const { data: product, loading, error } = useFetch(`https://fakestoreapi.com/products/${id}`)

	function handleAdd() {
		addToCart({ ...product, name: product.title })
		setAdded(true)
	}

	if (loading) return <main className="empty-state section-wrap"><p>Loading product...</p></main>
	if (error || !product) return <main className="empty-state section-wrap"><h2>{error || 'Product not found'}</h2><Link to="/" className="text-link">Back to catalog</Link></main>

	return (
		<main className="detail-page section-wrap">
			<button className="back-button" onClick={() => navigate(-1)}>← Back</button>
			<div className="detail-layout">
				<div className="detail-image"><img src={product.image} alt={product.title} /></div>
				<div className="detail-copy">
					<p className="eyebrow">{product.category}</p>
					<h1>{product.title}</h1>
					<div className="detail-rating">★ {product.rating.rate} <span>({product.rating.count} reviews)</span></div>
					<p className="detail-description">{product.description}</p>
					<div className="detail-price">{formatCurrency(product.price)}</div>
					<button className="button button-dark add-large" onClick={handleAdd}>{added ? 'Added to cart' : 'Add to cart'} <span>＋</span></button>
					<div className="feature-list"><div><span>✓</span>Free shipping</div><div><span>✓</span>30-day returns</div></div>
				</div>
			</div>
		</main>
	)
}

export default ProductDetailsPage
