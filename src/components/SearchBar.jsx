function SearchBar({ value, onChange }) {
	return (
		<label className="search-box">
			<span aria-hidden="true">⌕</span>
			<input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search by product title" aria-label="Search products" />
		</label>
	)
}

export default SearchBar
