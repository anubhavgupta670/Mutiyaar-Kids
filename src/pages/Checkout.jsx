import { useRef, useState } from 'react'

import {
  Link,
  useNavigate,
} from 'react-router-dom'

import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  UserRound,
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  Truck,
  LockKeyhole,
  CheckCircle2,
} from 'lucide-react'

import toast from 'react-hot-toast'

import useShopping from '../hooks/useShopping'

import {
  indianStates,
  validateCheckout,
} from '../utils/validation'

import {
  createOrder,
  saveOrder,
} from '../utils/orderStorage'

import formatCurrency from '../utils/formatCurrency'

import CheckoutSummary from '../components/CheckoutSummary'

const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  pincode: '',
  paymentMethod: 'cod',
  acceptTerms: false,
}

const paymentMethods = [
  {
    id: 'cod',
    icon: Banknote,
    title: 'Cash on delivery',
    description: 'Simulated payment on delivery.',
  },
  {
    id: 'upi',
    icon: Smartphone,
    title: 'UPI payment',
    description: 'Simulated UPI transaction.',
  },
  {
    id: 'card',
    icon: CreditCard,
    title: 'Credit or debit card',
    description: 'Simulated card transaction.',
  },
]

function CheckoutField({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  required = true,
  autoComplete,
  maxLength,
  inputMode,
}) {
  return (
    <div>

      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold"
      >
        {label}
        {required && (
          <span className="text-[#c94734]"> *</span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        inputMode={inputMode}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${name}-error` : undefined
        }
        className={`form-input ${
          error ? 'border-red-600' : ''
        }`}
      />

      {error && (
        <p
          id={`${name}-error`}
          className="mt-2 text-xs text-red-700"
        >
          {error}
        </p>
      )}

    </div>
  )
}

function SectionHeading({ icon: Icon, title, number }) {
  return (
    <div className="mb-6 flex items-center gap-4">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ffda65]">

        <Icon size={22} />

      </div>

      <div>

        <p className="eyebrow">
          Step {number}
        </p>

        <h2 className="mt-1 text-2xl font-bold">
          {title}
        </h2>

      </div>

    </div>
  )
}

export default function Checkout() {
  const navigate = useNavigate()

  const {
    cart,
    totals,
    couponCode,
    clearCart,
  } = useShopping()

  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const submissionLock = useRef(false)

  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target

    setValues(previous => ({
      ...previous,
      [name]: type === 'checkbox'
        ? checked
        : value,
    }))

    setErrors(previous => ({
      ...previous,
      [name]: undefined,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (submissionLock.current) return

    if (!cart.length) {
      toast.error('Your shopping bag is empty.')
      return
    }

    const validationErrors =
      validateCheckout(values)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length) {

      toast.error(
        'Please check your checkout information.'
      )

      const firstField =
        Object.keys(validationErrors)[0]

      document.getElementById(firstField)?.focus()

      return
    }

    submissionLock.current = true
    setSubmitting(true)

    try {
      const order = createOrder({
        cart,
        totals,
        couponCode,
        paymentMethod: values.paymentMethod,
      })

      if (!saveOrder(order)) {
        throw new Error('Unable to save order.')
      }

      clearCart()

      toast.success(
        'Your demo order has been placed!'
      )

      navigate(
        `/order-success/${order.id}`,
        { replace: true }
      )

    } catch {
      submissionLock.current = false
      setSubmitting(false)

      toast.error(
        'Unable to save your order. Please try again.'
      )
    }
  }

  if (!cart.length) {
    return (
      <main className="container-custom flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">

        <ShoppingBag
          size={85}
          strokeWidth={1}
        />

        <h1 className="my-6 text-5xl font-bold">
          Nothing to checkout.
        </h1>

        <p className="mb-8 text-black/60">
          Add some little favourites to your bag first.
        </p>

        <Link to="/shop" className="btn-dark">
          Explore the shop
        </Link>

      </main>
    )
  }

  const commonFieldProps = {
    onChange: handleChange,
  }

  return (
    <main className="container-custom section-padding">

      <Link
        to="/cart"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeft size={17} />
        Back to shopping bag
      </Link>

      <div className="mb-10">

        <p className="eyebrow">
          Almost there!
        </p>

        <h1 className="my-5 text-5xl font-bold md:text-7xl">
          Little things await.
        </h1>

        <p className="text-black/60">
          Complete your details to place a demo order.
        </p>

      </div>

      {/* CHECKOUT PROGRESS */}

      <div className="mb-10 flex flex-wrap items-center gap-3 text-xs font-semibold md:text-sm">

        <Link
          to="/cart"
          className="flex items-center gap-2"
        >
          <CheckCircle2
            size={18}
            className="text-green-700"
          />
          Shopping bag
        </Link>

        <ArrowRight size={16} />

        <span className="rounded-full bg-[#ffda65] px-4 py-2">
          Checkout
        </span>

        <ArrowRight size={16} />

        <span className="text-black/40">
          Confirmation
        </span>

      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">

        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-w-0 space-y-8"
        >

          {/* DEMO NOTICE */}

          <div className="rounded-2xl bg-[#dce8c8] p-5">

            <p className="font-bold">
              This is a demonstration store.
            </p>

            <p className="mt-2 text-sm leading-7">
              Use fictional customer details.
              No real payments, deliveries or emails
              will be processed.
            </p>

          </div>

          {/* CUSTOMER INFORMATION */}

          <section className="rounded-[28px] border border-black/10 p-6 md:p-8">

            <SectionHeading
              icon={UserRound}
              title="Customer information"
              number="1"
            />

            <div className="grid gap-5 sm:grid-cols-2">

              <CheckoutField
                {...commonFieldProps}
                label="First name"
                name="firstName"
                value={values.firstName}
                error={errors.firstName}
                placeholder="First name"
                autoComplete="given-name"
              />

              <CheckoutField
                {...commonFieldProps}
                label="Last name"
                name="lastName"
                value={values.lastName}
                error={errors.lastName}
                placeholder="Last name"
                autoComplete="family-name"
              />

              <CheckoutField
                {...commonFieldProps}
                label="Email address"
                name="email"
                type="email"
                value={values.email}
                error={errors.email}
                placeholder="name@example.com"
                autoComplete="email"
              />

              <CheckoutField
                {...commonFieldProps}
                label="Mobile number"
                name="phone"
                type="tel"
                value={values.phone}
                error={errors.phone}
                placeholder="10-digit mobile number"
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel-national"
              />

            </div>

          </section>

          {/* DELIVERY ADDRESS */}

          <section className="rounded-[28px] border border-black/10 p-6 md:p-8">

            <SectionHeading
              icon={MapPin}
              title="Delivery address"
              number="2"
            />

            <div className="space-y-5">

              <CheckoutField
                {...commonFieldProps}
                label="Street address"
                name="address"
                value={values.address}
                error={errors.address}
                placeholder="House number and street"
                autoComplete="address-line1"
              />

              <CheckoutField
                {...commonFieldProps}
                label="Apartment or landmark"
                name="apartment"
                value={values.apartment}
                placeholder="Optional"
                required={false}
                autoComplete="address-line2"
              />

              <div className="grid gap-5 sm:grid-cols-2">

                <CheckoutField
                  {...commonFieldProps}
                  label="City"
                  name="city"
                  value={values.city}
                  error={errors.city}
                  placeholder="City"
                  autoComplete="address-level2"
                />

                <div>

                  <label
                    htmlFor="state"
                    className="mb-2 block text-sm font-semibold"
                  >
                    State / Union Territory *
                  </label>

                  <select
                    id="state"
                    name="state"
                    value={values.state}
                    onChange={handleChange}
                    autoComplete="address-level1"
                    required
                    aria-invalid={Boolean(errors.state)}
                    className="form-input"
                  >

                    <option value="">
                      Select your state
                    </option>

                    {indianStates.map(state => (
                      <option
                        key={state}
                        value={state}
                      >
                        {state}
                      </option>
                    ))}

                  </select>

                  {errors.state && (
                    <p className="mt-2 text-xs text-red-700">
                      {errors.state}
                    </p>
                  )}

                </div>

                <CheckoutField
                  {...commonFieldProps}
                  label="PIN code"
                  name="pincode"
                  value={values.pincode}
                  error={errors.pincode}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                  inputMode="numeric"
                  autoComplete="postal-code"
                />

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Country
                  </label>

                  <input
                    value="India"
                    aria-label="Country"
                    readOnly
                    className="form-input bg-black/5"
                  />

                </div>

              </div>

            </div>

            <div className="mt-6 flex items-center gap-4 rounded-2xl bg-[#dce8c8] p-5">

              <Truck size={26} />

              <div>

                <p className="font-semibold">
                  Standard delivery
                </p>

                <p className="mt-1 text-xs">
                  Demo estimate: 3–7 days
                </p>

              </div>

              <span className="ml-auto text-sm font-bold">
                {totals.shipping === 0
                  ? 'Free'
                  : formatCurrency(totals.shipping)}
              </span>

            </div>

          </section>

          {/* PAYMENT METHODS */}

          <section className="rounded-[28px] border border-black/10 p-6 md:p-8">

            <SectionHeading
              icon={CreditCard}
              title="Payment method"
              number="3"
            />

            <div className="space-y-4">

              {paymentMethods.map(
                ({
                  id,
                  icon: Icon,
                  title,
                  description,
                }) => (

                  <label
                    key={id}
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition-colors ${
                      values.paymentMethod === id
                        ? 'border-[#25231f] bg-[#ffda65]/40'
                        : 'border-black/10 hover:bg-white'
                    }`}
                  >

                    <input
                      type="radio"
                      name="paymentMethod"
                      value={id}
                      checked={
                        values.paymentMethod === id
                      }
                      onChange={handleChange}
                      className="accent-[#25231f]"
                    />

                    <Icon size={25} />

                    <div>

                      <p className="font-bold">
                        {title}
                      </p>

                      <p className="mt-1 text-xs text-black/60">
                        {description}
                      </p>

                    </div>

                  </label>

                )
              )}

            </div>

            {errors.paymentMethod && (
              <p className="mt-3 text-sm text-red-700">
                {errors.paymentMethod}
              </p>
            )}

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#ded2f7] p-4">

              <LockKeyhole size={20} />

              <p className="text-xs leading-6">
                All payment options are simulated.
                No banking credentials are required.
              </p>

            </div>

          </section>

          {/* PLACE ORDER */}

          <section className="rounded-[28px] bg-[#ffda65] p-6 md:p-8">

            <label className="flex cursor-pointer items-start gap-3 text-sm">

              <input
                id="acceptTerms"
                type="checkbox"
                name="acceptTerms"
                checked={values.acceptTerms}
                onChange={handleChange}
                className="mt-1 accent-[#25231f]"
              />

              <span>
                I understand this is a demonstration
                order and no actual purchase or payment
                will take place.
              </span>

            </label>

            {errors.acceptTerms && (
              <p className="mt-3 text-xs text-red-700">
                {errors.acceptTerms}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-dark mt-6 w-full"
            >

              {submitting
                ? 'Placing order...'
                : `Place demo order — ${formatCurrency(
                    totals.total
                  )}`}

              <ArrowRight size={19} />

            </button>

          </section>

        </form>

        <CheckoutSummary />

      </div>

    </main>
  )
}