import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const heroImage =
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80'

export default function Home() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
      return
    }

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === 'accepted') {
      setIsInstalled(true)
    }
    setDeferredPrompt(null)
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <section className="grid gap-8 rounded-3xl bg-white/80 p-6 shadow-card md:grid-cols-2 md:p-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            Secure. Offline. Fast.
          </div>
          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Generate secure payment QR codes in seconds.
          </h1>
          <p className="text-lg text-slate-600">
            Pay Fill QR is an offline-first PWA that keeps your payment data on
            your device. Create, preview, and share payment-ready QR codes with a
            single click.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/generate" className="btn-primary text-base">
              Create QR
            </Link>
            {deferredPrompt && !isInstalled && (
              <button
                onClick={handleInstallClick}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-brand bg-white px-4 py-2 text-base font-semibold text-brand hover:bg-brand/5 transition-colors"
                aria-label="Install Pay Fill QR app"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                Install App
              </button>
            )}
            {isInstalled && (
              <div className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Installed
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-800">Privacy first</p>
            <p>
              All data is processed locally in your browser; nothing is uploaded
              or stored on our servers.
            </p>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImage}
            alt="Finance illustration"
            className="h-full w-full rounded-3xl object-cover shadow-card"
            loading="lazy"
          />
          <div className="absolute -left-6 -top-6 hidden h-16 w-16 rounded-2xl bg-brand/20 md:block" />
          <div className="absolute -right-6 -bottom-6 hidden h-14 w-14 rounded-full bg-brand/10 md:block" />
        </div>
      </section>

      <section className="rounded-3xl bg-white/70 p-6 shadow-card md:p-8">
        <h2 className="section-title mb-6">How to Use Pay Fill QR</h2>
        <div className="space-y-6">
          <div className="glass p-5">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Step 1: Enter Payment Details
            </h3>
            <p className="text-slate-600 mb-3">
              Navigate to the Generate page and fill in the required information:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600 ml-2">
              <li>
                <strong>Payee Name:</strong> The name of the person or business receiving payment
              </li>
              <li>
                <strong>Payment Identifier:</strong> UPI ID (e.g., name@paytm), account number, or IBAN
              </li>
              <li>
                <strong>Amount:</strong> The payment amount (must be greater than 0)
              </li>
              <li>
                <strong>Currency:</strong> Select from INR, USD, EUR, GBP, SGD, or AUD
              </li>
              <li>
                <strong>Note/Reference:</strong> Optional payment description or transaction reference
              </li>
              <li>
                <strong>Expiry:</strong> Optional expiration time in hours
              </li>
            </ul>
          </div>

          <div className="glass p-5">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Step 2: Generate QR Code
            </h3>
            <p className="text-slate-600 mb-3">
              Click the "Generate" button. You'll see a brief scanning animation (approximately 1.8 seconds) while your QR code is being created. This animation can be cancelled if you need to adjust your details.
            </p>
          </div>

          <div className="glass p-5">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Step 3: Download or Share
            </h3>
            <p className="text-slate-600 mb-3">
              Once generated, you can:
            </p>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600 ml-2">
              <li>
                <strong>Download PNG:</strong> Get a high-resolution PNG image (512x512px) perfect for printing or digital use
              </li>
              <li>
                <strong>Download SVG:</strong> Get a scalable vector graphic that looks sharp at any size
              </li>
              <li>
                <strong>Copy Payload:</strong> Copy the encoded payment text to clipboard for manual use
              </li>
              <li>
                <strong>Share:</strong> Use your device's native share functionality to send the QR code via messaging apps, email, or social media
              </li>
            </ul>
          </div>

          <div className="glass p-5">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Protocol Options
            </h3>
            <p className="text-slate-600 text-sm">
              Choose between <strong>UPI format</strong> (for Indian payment apps like PhonePe, Google Pay, Paytm) or <strong>Plain text format</strong> for universal compatibility. UPI format generates deep links that open payment apps directly.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white/70 p-6 shadow-card md:p-8">
        <h2 className="section-title mb-6">Use Cases</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: 'Small Business Payments',
              description:
                'Generate QR codes for invoices, product sales, or service payments. Share via email, WhatsApp, or print on receipts.',
              icon: 'bi-briefcase',
            },
            {
              title: 'Event Ticketing',
              description:
                'Create payment QR codes for event registrations, workshops, or conferences. Include expiry times for time-sensitive payments.',
              icon: 'bi-ticket-perforated',
            },
            {
              title: 'Personal Transactions',
              description:
                'Quickly generate QR codes to request payments from friends and family. Perfect for splitting bills or collecting shared expenses.',
              icon: 'bi-people',
            },
            {
              title: 'Freelance & Services',
              description:
                'Freelancers and service providers can create payment QR codes for clients. Include project references or invoice numbers in the note field.',
              icon: 'bi-laptop',
            },
            {
              title: 'Donations & Fundraising',
              description:
                'Non-profits and fundraisers can generate QR codes for donations. Share on social media, websites, or printed materials.',
              icon: 'bi-heart',
            },
            {
              title: 'Rent & Utilities',
              description:
                'Landlords and utility providers can create recurring payment QR codes. Include account numbers and reference details for easy tracking.',
              icon: 'bi-house',
            },
          ].map((useCase) => (
            <div key={useCase.title} className="glass p-5">
              <div className="mb-3 flex items-center gap-3">
                <i className={`bi ${useCase.icon} text-2xl text-brand`}></i>
                <h3 className="text-lg font-semibold text-slate-900">
                  {useCase.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600">{useCase.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

