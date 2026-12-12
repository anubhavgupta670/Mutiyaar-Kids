import PolicyLayout from '../components/PolicyLayout'

const sections = [
  {
    title: '1. About this website',
    text:
      'Mutiyaar Kids is a demonstration e-commerce frontend created for project and educational purposes. It does not operate as a live retail business.',
  },
  {
    title: '2. Information entered into forms',
    text:
      'The checkout and contact forms allow users to enter sample information for testing. The application does not intentionally transmit these form submissions to a backend. Users should enter fictional information rather than sensitive personal details.',
  },
  {
    title: '3. Local browser storage',
    text:
      'The application uses LocalStorage to remember shopping bag items, wishlist selections, coupon codes, recently viewed products and demonstration order history.',
  },
  {
    title: '4. Order information',
    text:
      'Saved demo orders contain product information, quantities, prices, order identifiers, dates and simulated payment status. The application does not intentionally persist checkout names, email addresses, phone numbers or street addresses in LocalStorage.',
  },
  {
    title: '5. Payment information',
    text:
      'Payment options are simulations. The website does not request actual card numbers, UPI PINs, bank credentials or payment authorizations.',
  },
  {
    title: '6. External resources',
    text:
      'The website may load fonts from Google Fonts. External resource providers and future hosting services may process technical request information according to their own privacy practices.',
  },
  {
    title: '7. Removing saved information',
    text:
      'Users can remove products from the cart and wishlist, clear order history through the My Orders page, or clear the website’s browser storage through browser settings.',
  },
  {
    title: '8. Future changes',
    text:
      'This notice describes the current demonstration implementation. If real authentication, analytics, payments or backend services are added, the privacy notice will need to be updated.',
  },
]

export default function DataNotice() {
  return (
    <PolicyLayout
      title="Privacy policy."
      description="A little transparency about how this demonstration website handles information."
    >

      {sections.map(section => (

        <section key={section.title}>

          <h2 className="mb-4 text-2xl font-bold">
            {section.title}
          </h2>

          <p className="text-black/65">
            {section.text}
          </p>

        </section>

      ))}

    </PolicyLayout>
  )
}