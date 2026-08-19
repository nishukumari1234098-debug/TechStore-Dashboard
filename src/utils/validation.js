function validateCheckout(form) {
	const errors = {}

	if (!/^\S+@\S+\.\S+$/.test(form.email)) {
		errors.email = 'Enter a valid email.'
	}

	if (!form.name.trim()) {
		errors.name = 'Name is required.'
	}

	if (!form.address.trim()) {
		errors.address = 'Address is required.'
	}

	return errors
}

export default validateCheckout
