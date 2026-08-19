import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

function cartReducer(cart, action) {
	switch (action.type) {
		case 'ADD_TO_CART': {
			const existing = cart.find((item) => item.id === action.product.id)

			if (existing) {
				return cart.map((item) => {
					if (item.id === action.product.id) {
						return { ...item, quantity: item.quantity + 1 }
					}

					return item
				})
			}

			return [...cart, { ...action.product, quantity: 1 }]
		}
		case 'REMOVE_FROM_CART':
			return cart.filter((item) => item.id !== action.id)
		case 'UPDATE_QUANTITY':
			return cart.flatMap((item) => {
				if (item.id !== action.id) {
					return [item]
				}

				const newQuantity = item.quantity + action.change
				return newQuantity > 0 ? [{ ...item, quantity: newQuantity }] : []
			})
		case 'CLEAR_CART':
			return []
		default:
			return cart
	}
}

export function CartProvider({ children }) {
	const [cart, dispatch] = useReducer(cartReducer, [])
	const addToCart = useCallback((product) => dispatch({ type: 'ADD_TO_CART', product }), [])
	const removeFromCart = useCallback((id) => dispatch({ type: 'REMOVE_FROM_CART', id }), [])
	const updateQuantity = useCallback((id, change) => dispatch({ type: 'UPDATE_QUANTITY', id, change }), [])
	const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), [])
	const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])
	const count = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
	const value = useMemo(() => ({ cart, addToCart, removeFromCart, updateQuantity, clearCart, count, total }), [cart, addToCart, removeFromCart, updateQuantity, clearCart, count, total])

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
	return useContext(CartContext)
}