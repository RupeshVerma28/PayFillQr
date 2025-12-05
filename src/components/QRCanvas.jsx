import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'

export default function QRCanvas({
  svgMarkup,
  pngDataUrl,
  payload,
  summary,
  accentColor = '#2563eb',
}) {
  const cardRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const [exporting, setExporting] = useState(false)

  const downloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    triggerDownload(url, 'pay-fill-qr.svg')
    URL.revokeObjectURL(url)
  }

  const downloadPng = () => {
    triggerDownload(pngDataUrl, 'pay-fill-qr.png')
  }

  const triggerDownload = (url, filename) => {
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
  }

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(payload)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch (error) {
      console.error('Copy failed', error)
    }
  }

  const sharePayload = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Pay Fill QR',
          text: payload,
        })
      } catch (error) {
        console.error('Share failed', error)
      }
    } else {
      copyPayload()
    }
  }

  const exportStyled = async () => {
    if (!cardRef.current) return
    try {
      setExporting(true)
      const dataUrl = await toPng(cardRef.current)
      triggerDownload(dataUrl, 'pay-fill-qr-styled.png')
    } catch (error) {
      console.error('Export failed', error)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="glass mt-6 grid gap-6 p-6 md:grid-cols-2 md:items-center">
      <div
        ref={cardRef}
        className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-5 shadow-card"
        style={{ '--accent': accentColor }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Payment to</p>
            <p className="text-lg font-semibold text-slate-900">
              {summary.payeeName}
            </p>
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: accentColor }}
          >
            {summary.currency} {summary.amount}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
          <div className="flex-1">
            <p className="font-medium text-slate-800">Payment ID</p>
            <p className="truncate">{summary.payeeId}</p>
          </div>
          {summary.note && (
            <div className="flex-1">
              <p className="font-medium text-slate-800">Note</p>
              <p className="truncate">{summary.note}</p>
            </div>
          )}
        </div>
        <div className="mt-4 grid place-items-center">
          <div
            className="rounded-2xl bg-white p-3 shadow-inner"
            style={{ border: `1px dashed ${accentColor}` }}
            aria-label="Generated QR code"
          >
            <div dangerouslySetInnerHTML={{ __html: svgMarkup }} />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-900">Your QR is ready</h3>
        <p className="muted text-sm">
          Use the quick actions below to download, share, or copy the payment
          payload. Everything stays on your device—no data is uploaded.
        </p>
        <div className="flex flex-wrap gap-3">
          <button onClick={downloadPng} className="btn-primary">
            Download PNG
          </button>
          <button
            onClick={downloadSvg}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Download SVG
          </button>
          <button
            onClick={copyPayload}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          <button
            onClick={sharePayload}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Share
          </button>
          <button
            onClick={exportStyled}
            disabled={exporting}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {exporting ? 'Exporting…' : 'Export Styled PNG'}
          </button>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Encoded payload preview
          </div>
          <code className="block whitespace-pre-wrap break-words">{payload}</code>
        </div>
      </div>
    </div>
  )
}

