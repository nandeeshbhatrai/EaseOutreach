const express = require('express')
const router = express.Router()

// Lightweight mock of a rewrite/paraphrase endpoint.
// POST /api/hf/rewrite { text: "..." }
router.post('/rewrite', (req, res) => {
  const { text = '' } = req.body || {}
  if (!text) return res.status(400).json({ ok: false, error: 'text required' })

  // Very simple heuristic paraphrase: replace some phrases and append note
  let out = text.replace(/I noticed/g, 'I saw')
  out = out.replace(/quick idea/g, 'brief suggestion')
  out = out + '\n\n[Rewritten by Outreach MVP — for full LLM paraphrase enable paid inference]'

  res.json({ ok: true, rewritten: out })
})

module.exports = router
