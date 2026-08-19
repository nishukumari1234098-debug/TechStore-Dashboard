import { useForm } from 'react-hook-form'

function CheckoutForm({ onSuccess }) {
	const { register, handleSubmit, formState: { errors } } = useForm()

	function submitForm(formData) {
		onSuccess(formData)
	}

	return (
		<form className="checkout-form" onSubmit={handleSubmit(submitForm)} noValidate>
			<label>Full Name
				<input {...register('name', { required: 'Full name is required.', minLength: { value: 3, message: 'Full name must be at least 3 characters.' } })} />
				{errors.name && <small>{errors.name.message}</small>}
			</label>
			<label>Email
				<input type="email" {...register('email', { required: 'Email is required.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email.' } })} />
				{errors.email && <small>{errors.email.message}</small>}
			</label>
			<label>Shipping Address
				<textarea rows="4" {...register('address', { required: 'Shipping address is required.' })} />
				{errors.address && <small>{errors.address.message}</small>}
			</label>
			<button className="button button-dark" type="submit">Place order</button>
		</form>
	)
}

export default CheckoutForm
