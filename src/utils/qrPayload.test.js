import { describe, expect, it } from 'vitest'
import { createPaymentPayload } from './qrPayload'

describe('createPaymentPayload', () => {
  it('builds a UPI payload with required params', () => {
    const payload = createPaymentPayload({
      payeeName: 'Rupesh',
      payeeId: 'rupesh@upi',
      amount: 150.25,
      currency: 'INR',
      note: 'Test',
      protocol: 'upi',
    })

    expect(payload).toContain('upi://pay?')
    expect(payload).toContain('pa=rupesh%40upi')
    expect(payload).toContain('pn=Rupesh')
    expect(payload).toContain('am=150.25')
    expect(payload).toContain('cu=INR')
    expect(payload).toContain('tn=Test')
  })

  it('builds a plain text payload when protocol is text', () => {
    const payload = createPaymentPayload({
      payeeName: 'Alice',
      payeeId: 'alice@bank',
      amount: 10,
      currency: 'USD',
      note: '',
      protocol: 'text',
    })

    expect(payload).toContain('Payee: Alice')
    expect(payload).toContain('Payment ID: alice@bank')
    expect(payload).toContain('Amount: USD 10')
  })

  it('throws when required fields are missing', () => {
    expect(() => createPaymentPayload({})).toThrow()
  })
})

