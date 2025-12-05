export function createPaymentPayload({
  payeeName,
  payeeId,
  amount,
  currency,
  note,
  expiryHours,
  protocol = 'upi',
}) {
  if (!payeeName || !payeeId || !amount || !currency) {
    throw new Error('Missing required fields for payload generation')
  }

  if (protocol === 'upi') {
    const params = new URLSearchParams({
      pa: payeeId,
      pn: payeeName,
      am: String(amount),
      cu: currency,
    })

    if (note) params.set('tn', note)
    if (expiryHours) params.set('exp', String(expiryHours))

    return `upi://pay?${params.toString()}`
  }

  const lines = [
    `Payee: ${payeeName}`,
    `Payment ID: ${payeeId}`,
    `Amount: ${currency} ${amount}`,
  ]

  if (note) lines.push(`Note: ${note}`)
  if (expiryHours) lines.push(`Expires in: ${expiryHours}h`)

  return lines.join(' | ')
}

