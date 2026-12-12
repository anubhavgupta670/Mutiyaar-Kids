import PolicyLayout from '../components/PolicyLayout'

const sections = [
  {
    title: '1. Demonstration purpose',
    text:
      'Mutiyaar Kids is a frontend demonstration project intended to showcase an online clothing shopping experience. It is not a live commercial store.',
  },
  {
    title: '2. Product catalogue',
    text:
      'Product names, prices, discounts, descriptions, size information and availability are sample catalogue entries. They do not represent actual products available for purchase.',
  },
  {
    title: '3. Orders',
    text:
      'Orders placed through this website are simulated. Submitting a demonstration order does not create an actual purchase or delivery obligation.',
  },
  {
    title: '4. Payments',
    text:
      'Cash on delivery, UPI and card payment options are included only to demonstrate checkout functionality. No actual payment is collected.',
  },
  {
    title: '5. Pricing and promotional codes',
    text:
      'All displayed prices and promotional codes are illustrative. Discount and shipping calculations are implemented locally for demonstration purposes.',
  },
  {
    title: '6. Shipping and returns',
    text:
      'Delivery estimates and shipping rules are sample business logic. No physical products are shipped, returned or exchanged through this website.',
  },
  {
    title: '7. User information',
    text:
      'Users should provide fictional information while testing forms and should not submit sensitive personal information or financial credentials.',
  },
  {
    title: '8. Availability and local storage',
    text:
      'The website is provided as a project demonstration. Locally saved shopping information may be lost when browser data is cleared or when a different device is used.',
  },
  {
    title: '9. Future development',
    text:
      'The project may change as additional features are implemented. These demonstration terms will need to be reviewed before any commercial launch.',
  },
]

export default function Terms() {
  return (
    <PolicyLayout
      title="Terms & conditions."
      description="The little details about using our demonstration shopping experience."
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