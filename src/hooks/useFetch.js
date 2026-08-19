import { useEffect, useState } from 'react'
import axios from 'axios'

function useFetch(url) {
	const [data, setData] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		let isActive = true

		async function loadData() {
			setLoading(true)
			setError('')

			try {
				const response = await axios.get(url)
				if (isActive) setData(response.data)
			} catch (requestError) {
				if (isActive) setError('Products could not be loaded.')
			} finally {
				if (isActive) setLoading(false)
			}
		}

		loadData()

		return () => {
			isActive = false
		}
	}, [url])

	return { data, loading, error }
}

export default useFetch
