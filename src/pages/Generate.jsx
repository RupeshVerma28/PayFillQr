import { useRef, useState } from 'react'
import QRCode from 'qrcode'
import LoadingScan from '../components/LoadingScan'
import QRCanvas from '../components/QRCanvas'
import { createPaymentPayload } from '../utils/qrPayload'

const defaultForm = {
  payeeName: '',
  payeeId: '',
  amount: '',
  currency: 'INR',
  note: '',
  expiryHours: '',
  protocol: 'upi',
  accentColor: '#2563eb',
}

export default function Generate() {
  const [form, setForm] = useState(defaultForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const timerRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.payeeName.trim()) nextErrors.payeeName = 'Payee name is required'
    if (!form.payeeId.trim()) nextErrors.payeeId = 'Payment identifier is required'
    if (!form.amount || Number(form.amount) <= 0)
      nextErrors.amount = 'Enter an amount greater than 0'
    if (!form.currency) nextErrors.currency = 'Select currency'
    return nextErrors
  }

  const handleGenerate = (e) => {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length) return

    if (timerRef.current) clearTimeout(timerRef.current)
    setLoading(true)
    setResult(null)

    const payload = createPaymentPayload({
      payeeName: form.payeeName.trim(),
      payeeId: form.payeeId.trim(),
      amount: Number(form.amount),
      currency: form.currency,
      note: form.note.trim(),
      expiryHours: form.expiryHours ? Number(form.expiryHours) : undefined,
      protocol: form.protocol,
    })

    timerRef.current = setTimeout(async () => {
      try {
        const svgMarkup = await QRCode.toString(payload, {
          type: 'svg',
          margin: 1,
          color: {
            dark: '#0f172a',
            light: '#ffffff',
          },
          width: 320,
        })
        const pngDataUrl = await QRCode.toDataURL(payload, {
          margin: 1,
          width: 512,
          color: {
            dark: '#0f172a',
            light: '#ffffff',
          },
        })

        setResult({
          payload,
          svgMarkup,
          pngDataUrl,
          summary: {
            payeeName: form.payeeName,
            payeeId: form.payeeId,
            amount: form.amount,
            currency: form.currency,
            note: form.note,
          },
          accentColor: form.accentColor,
        })
      } catch (error) {
        setErrors({ general: 'Unable to generate QR. Please try again.' })
        console.error(error)
      } finally {
        setLoading(false)
        timerRef.current = null
      }
    }, 1800)
  }

  const handleCancelLoading = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setLoading(false)
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          Payment QR builder
        </p>
        <h2 className="section-title">Enter details and generate your QR</h2>
        <p className="muted max-w-3xl">
          Enter your payment details, pick a currency, add optional notes, and we’ll
          build a payment-ready QR code you can download or share. Everything runs
          offline after the first load.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={handleGenerate} className="glass space-y-4 p-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-800">
              Payee name *
            </label>
            <input
              name="payeeName"
              value={form.payeeName}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              placeholder="Enter Your Name Here"
              required
            />
            {errors.payeeName && (
              <p className="text-xs text-red-600">{errors.payeeName}</p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-800">
              Payment identifier (UPI / account / IBAN) *
            </label>
            <input
              name="payeeId"
              value={form.payeeId}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              placeholder="demo@upi"
              required
            />
            {errors.payeeId && (
              <p className="text-xs text-red-600">{errors.payeeId}</p>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-800">
                Amount *
              </label>
              <input
                type="number"
                step="0.01"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
                placeholder="1000"
                required
              />
              {errors.amount && (
                <p className="text-xs text-red-600">{errors.amount}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-800">
                Currency *
              </label>
              <select
                name="currency"
                value={form.currency}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
                required
              >
                {['INR', 'USD', 'EUR', 'GBP', 'SGD', 'AUD'].map((cur) => (
                  <option key={cur} value={cur}>
                    {cur}
                  </option>
                ))}
              </select>
              {errors.currency && (
                <p className="text-xs text-red-600">{errors.currency}</p>
              )}
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-800">
              Note / reference (optional)
            </label>
            <input
              name="note"
              value={form.note}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              placeholder="Invoice #123"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-800">
                Expires in (hours)
              </label>
              <input
                type="number"
                name="expiryHours"
                value={form.expiryHours}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
                placeholder="24"
                min="0"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-800">
                Accent color
              </label>
              <input
                type="color"
                name="accentColor"
                value={form.accentColor}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white"
                aria-label="Pick accent color"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-800">
              Payload format
            </label>
            <div className="flex gap-3">
              {[
                { value: 'upi', label: 'UPI deep link' },
                { value: 'text', label: 'Plain text' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-sm ${
                    form.protocol === option.value
                      ? 'border-brand bg-brand/5 text-brand'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="protocol"
                    value={option.value}
                    className="sr-only"
                    checked={form.protocol === option.value}
                    onChange={handleChange}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
          {errors.general && (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {errors.general}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="submit" className="btn-primary">
              Generate
            </button>
            <button
              type="button"
              onClick={() => {
                setForm(defaultForm)
                setResult(null)
                setErrors({})
              }}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Reset
            </button>
            <span className="muted text-xs">
              Loading duration ~1.8s (press cancel to skip).
            </span>
          </div>
        </form>

        <div className="glass p-6">
          <h3 className="text-lg font-semibold text-slate-900">Preview</h3>
          <p className="muted text-sm">
            A quick summary of what will be encoded. Update any field and tap Generate
            to see your QR.
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span>Payee</span>
              <span className="font-semibold">{form.payeeName || '—'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Payment ID</span>
              <span className="font-semibold">{form.payeeId || '—'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Amount</span>
              <span className="font-semibold">
                {form.amount ? `${form.currency} ${form.amount}` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Note</span>
              <span className="font-semibold">{form.note || '—'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Expires</span>
              <span className="font-semibold">
                {form.expiryHours ? `${form.expiryHours} hours` : 'Not set'}
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
              <p className="font-semibold text-slate-800">Offline & privacy</p>
              <p>
                This PWA works offline after first load. Payment details never leave
                your browser.
              </p>
            </div>
          </div>
        </div>
      </div>

      {loading && <LoadingScan onCancel={handleCancelLoading} />}

      {result && (
        <QRCanvas
          svgMarkup={result.svgMarkup}
          pngDataUrl={result.pngDataUrl}
          payload={result.payload}
          summary={result.summary}
          accentColor={result.accentColor}
        />
      )}
    </div>
  )
}

