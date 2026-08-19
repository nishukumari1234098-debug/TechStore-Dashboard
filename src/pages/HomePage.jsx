import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import useFetch from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'

const PRODUCTS_URL = 'https://fakestoreapi.com/products'
const categories = ['All', 'electronics', 'jewelery', "men's clothing", "women's clothing"]

function HomePage() {
	const { data: products = [], loading, error } = useFetch(PRODUCTS_URL)
	const { addToCart } = useCart()
	const [search, setSearch] = useState('')
	const [category, setCategory] = useState('All')
	const debouncedSearch = useDebounce(search, 500)

	const addProduct = useCallback((product) => {
		addToCart({ ...product, name: product.title })
	}, [addToCart])

	const filteredProducts = (products || []).filter((product) => {
		const title = product.title || product.name || ''
		const matchesSearch = title.toLowerCase().includes(debouncedSearch.toLowerCase())
		const matchesCategory = category === 'All' || product.category === category
		return matchesSearch && matchesCategory
	})

	return (
		<main>
			<section className="hero">
				<div className="hero-copy">
					<p className="eyebrow">Everyday technology</p>
					<h1>Find your next<br /><em>favorite.</em></h1>
					<p className="hero-text">A simple catalog of useful tech, accessories, and essentials for daily life.</p>
					<Link className="button button-dark" to="#catalog">Explore catalog</Link>
				</div>
				<div className="hero-image"><img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=85" alt="Laptop on a clean desk" /></div>
			</section>

			<section className="catalog-section section-wrap" id="catalog">
				<div className="section-heading"><div><p className="eyebrow">Live catalog</p><h2>Shop products.</h2></div><Link to="/checkout" className="text-link">Checkout ↗</Link></div>
				<div className="catalog-tools"><CategoryFilter categories={categories} selectedCategory={category} onChange={setCategory} /><SearchBar value={search} onChange={setSearch} /></div>
				{loading && <p className="status-message">Loading products...</p>}
				{error && <p className="status-message error-message">{error}</p>}
				{!loading && !error && filteredProducts.length === 0 && <p className="status-message">No products match your search.</p>}
				<div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addProduct} />)}</div>
			</section>
		</main>
	)
}

export default HomePage
