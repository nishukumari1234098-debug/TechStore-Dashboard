import { useCallback, useState } from 'react'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import useFetch from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'
import { useCart } from '../context/CartContext'

const categories = ['All', 'electronics', 'jewelery', "men's clothing", "women's clothing"]

function ShopPage() {
	const { data: products = [], loading, error } = useFetch('https://fakestoreapi.com/products')
	const { addToCart } = useCart()
	const [search, setSearch] = useState('')
	const [category, setCategory] = useState('All')
	const debouncedSearch = useDebounce(search, 500)

	const addProduct = useCallback((product) => {
		addToCart({ ...product, name: product.title })
	}, [addToCart])

	const visibleProducts = (products || []).filter((product) => {
		const title = (product.title || product.name || '').toLowerCase()
		const matchesSearch = title.includes(debouncedSearch.toLowerCase())
		const matchesCategory = category === 'All' || product.category === category
		return matchesSearch && matchesCategory
	})

	return (
		<main className="shop-page section-wrap">
			<div className="page-intro">
				<div><p className="eyebrow">The collection</p><h1>Shop all<br /><em>products.</em></h1></div>
				<p className="intro-copy">Search the complete product catalog and add anything you like to your cart.</p>
			</div>
			<div className="catalog-tools"><CategoryFilter categories={categories} selectedCategory={category} onChange={setCategory} /><SearchBar value={search} onChange={setSearch} /></div>
			{loading && <p className="status-message">Loading products...</p>}
			{error && <p className="status-message error-message">{error}</p>}
			{!loading && !error && visibleProducts.length === 0 && <p className="status-message">No products found.</p>}
			<div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addProduct} />)}</div>
		</main>
	)
}

export default ShopPage
