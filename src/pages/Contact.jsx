import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Mail,
  MessageCircle,
  Clock,
  Send,
  Package,
} from 'lucide-react'

import toast from 'react-hot-toast'
import PageHero from '../components/PageHero'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const subjects = [
  'General enquiry',
  'Product information',
  'Sizing assistance',
  'Order assistance',
  'Shipping and returns',
  'Website feedback',
]

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
    }))

    setErrors(previous => ({
      ...previous,
      [name]: undefined,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      form.email.trim()
    )) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!subjects.includes(form.subject)) {
      nextErrors.subject = 'Please select a subject.'
    }

    if (form.message.trim().length < 10) {
      nextErrors.message =
        'Enter a message of at least 10 characters.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      toast.error('Please check your information.')
      return
    }

    toast.success(
      'Demo message validated! No email was sent.'
    )

    setForm(initialForm)
  }

  return (
    <main>

      <PageHero
        eyebrow="We would love to hear from you"
        title="Little questions."
        accent="Big conversations."
        description="Need help finding the perfect fit or exploring our little collections? Say hello."
        background="#ffda65"
      />

      <section className="container-custom section-padding grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">

        <div className="space-y-5">

          <article className="rounded-[24px] bg-[#ded2f7] p-8">

            <Mail size={30} />

            <h2 className="my-5 text-3xl font-bold">
              Say hello.
            </h2>

            <p className="leading-7">
              Use our demonstration contact form for
              product questions, suggestions or feedback.
            </p>

          </article>

          <article className="rounded-[24px] bg-[#dce8c8] p-8">

            <MessageCircle size={30} />

            <h2 className="my-5 text-3xl font-bold">
              Need a quick answer?
            </h2>

            <Link to="/faq" className="btn-dark">
              Explore FAQs
            </Link>

          </article>

          <article className="rounded-[24px] bg-[#ffb5a7] p-8">

            <Package size={30} />

            <h2 className="my-5 text-3xl font-bold">
              Looking for an order?
            </h2>

            <Link to="/orders" className="btn-dark">
              View my orders
            </Link>

          </article>

          <div className="flex items-center gap-3 text-sm text-black/60">

            <Clock size={20} />

            This demo does not provide live support.

          </div>

        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-[28px] border border-black/10 p-6 md:p-10"
        >

          <h2 className="text-4xl font-bold">
            Send a little note.
          </h2>

          <p className="text-sm leading-7 text-black/60">
            Use fictional information when testing.
            Messages are not transmitted or stored.
          </p>

          <div>

            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm font-bold"
            >
              Your name
            </label>

            <input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              className="form-input"
            />

            {errors.name && (
              <p className="mt-2 text-xs text-red-700">
                {errors.name}
              </p>
            )}

          </div>

          <div>

            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm font-bold"
            >
              Email address
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              aria-invalid={Boolean(errors.email)}
              className="form-input"
            />

            {errors.email && (
              <p className="mt-2 text-xs text-red-700">
                {errors.email}
              </p>
            )}

          </div>

          <div>

            <label
              htmlFor="contact-subject"
              className="mb-2 block text-sm font-bold"
            >
              How can we help?
            </label>

            <select
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
              className="form-input"
            >

              <option value="">
                Select a subject
              </option>

              {subjects.map(subject => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}

            </select>

            {errors.subject && (
              <p className="mt-2 text-xs text-red-700">
                {errors.subject}
              </p>
            )}

          </div>

          <div>

            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-bold"
            >
              Your message
            </label>

            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={6}
              maxLength={1000}
              placeholder="Tell us a little more..."
              aria-invalid={Boolean(errors.message)}
              className="form-input resize-y"
            />

            <p className="mt-2 text-right text-xs text-black/50">
              {form.message.length}/1000
            </p>

            {errors.message && (
              <p className="mt-2 text-xs text-red-700">
                {errors.message}
              </p>
            )}

          </div>

          <button
            type="submit"
            className="btn-dark w-full"
          >
            Submit demo message
            <Send size={18} />
          </button>

        </form>

      </section>

    </main>
  )
}