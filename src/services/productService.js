const API_URL = 'https://fakestoreapi.com/products'

function normalizeProduct(product) {
	return {
		...product,
		name: product.title,
	}
}

export async function getProducts() {
	const response = await fetch(API_URL)

	if (!response.ok) {
		throw new Error('Could not load products')
	}

	const products = await response.json()
	return products.map(normalizeProduct)
}

export async function getProduct(id) {
	const response = await fetch(`${API_URL}/${id}`)

	if (!response.ok) {
		throw new Error('Could not load product')
	}

	const product = await response.json()
	return normalizeProduct(product)
}
