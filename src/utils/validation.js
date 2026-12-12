export const indianStates = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

export function validateCheckout(values) {
  const errors = {}

  if (values.firstName.trim().length < 2) {
    errors.firstName = 'Enter your first name.'
  }

  if (!values.lastName.trim()) {
    errors.lastName = 'Enter your last name.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    values.email.trim()
  )) {
    errors.email = 'Enter a valid email address.'
  }

  if (!/^[6-9]\d{9}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile number.'
  }

  if (values.address.trim().length < 5) {
    errors.address = 'Enter your complete address.'
  }

  if (values.city.trim().length < 2) {
    errors.city = 'Enter your city.'
  }

  if (!indianStates.includes(values.state)) {
    errors.state = 'Select your state or union territory.'
  }

  if (!/^[1-9]\d{5}$/.test(values.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit PIN code.'
  }

  if (!['cod', 'upi', 'card'].includes(
    values.paymentMethod
  )) {
    errors.paymentMethod = 'Select a payment method.'
  }

  if (!values.acceptTerms) {
    errors.acceptTerms =
      'Please accept the demo checkout terms.'
  }

  return errors
}