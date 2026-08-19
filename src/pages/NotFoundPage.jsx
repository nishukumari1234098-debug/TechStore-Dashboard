import { Link } from 'react-router-dom'

function NotFoundPage() {
	return <main className="empty-state section-wrap"><p className="eyebrow">404</p><h1>Page not found.</h1><Link to="/" className="button button-dark">Back to catalog</Link></main>
}

export default NotFoundPage
