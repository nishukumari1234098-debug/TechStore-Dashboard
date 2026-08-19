function formatCurrency(value) {
	return `$${value.toLocaleString('en-US')}`
}

export default formatCurrency
