const express = require('express')
const router = express.Router()

const fs = require('fs')
const path = require('path')
const { extractBasicProfile, applyTemplate } = require('../utils/profile')

const templatesPath = path.join(__dirname, '..', 'templates', 'templates.json')
let templates = []
try {
  templates = JSON.parse(fs.readFileSync(templatesPath, 'utf8'))
} catch (e) {
  templates = []
}

router.post('/generate', (req, res) => {
  const { input = '', tone = 'friendly', limit = 3 } = req.body || {}
  const profile = extractBasicProfile(input)

  const picks = templates.slice(0, 20)
  const variants = picks.slice(0, limit).map(t => ({
    template_id: t.id,
    subject: applyTemplate(t.subject || '', profile, tone),
    body: applyTemplate(t.body || '', profile, tone)
  }))

  res.json({ ok: true, profile, variants })
})

module.exports = router
