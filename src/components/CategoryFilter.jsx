function CategoryFilter({ categories, selectedCategory, onChange }) {
	return (
		<div className="categories" aria-label="Product categories">
			{categories.map((category) => (
				<button className={selectedCategory === category ? 'selected' : ''} onClick={() => onChange(category)} key={category}>
					{category}
				</button>
			))}
		</div>
	)
}

export default CategoryFilter
