import { Component } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

export default class ErrorBoundary extends Component {

  constructor(props) {
    super(props)

    this.state = {
      hasError: false,
    }
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error, errorInfo) {
    console.error(
      'Mutiyaar Kids application error:',
      error,
      errorInfo
    )
  }

  render() {

    if (this.state.hasError) {

      return (
        <main className="container-custom py-10">

          <section
            role="alert"
            className="flex min-h-[65vh] flex-col items-center justify-center rounded-[32px] bg-[#ded2f7] p-8 text-center"
          >

            <AlertCircle
              size={64}
              strokeWidth={1.5}
              className="mb-8"
            />

            <p className="eyebrow">
              A little hiccup
            </p>

            <h1 className="my-6 text-5xl font-bold md:text-7xl">

              Something went

              <br />

              <em className="text-[#c94734]">
                a little wrong.
              </em>

            </h1>

            <p className="mb-8 max-w-lg leading-8">

              We couldn't display this part of the
              website. Try refreshing the page
              to continue your little adventure.

            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-dark"
            >

              <RefreshCw size={18} />

              Refresh website

            </button>

            <a
              href={import.meta.env.BASE_URL}
              className="btn-outline mt-4"
            >
              Back to homepage
            </a>

          </section>

        </main>
      )
    }

    return this.props.children
  }
}