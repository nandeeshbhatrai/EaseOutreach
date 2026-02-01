const express = require('express')
const router = express.Router()

// Simple checkout stub — returns a mock session id.
router.post('/create-session', (req, res) => {
  // In production, create a Stripe Checkout Session here.
  const mockSession = {
    id: 'cs_test_mock_12345',
    url: 'https://checkout.mock/session/cs_test_mock_12345'
  }
  res.json({ ok: true, session: mockSession })
})

module.exports = router
