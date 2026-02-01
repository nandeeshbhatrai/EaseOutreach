const express = require('express')
const router = express.Router()
const fs = require('fs')
const path = require('path')

const templatesFile = path.join(__dirname, '..', 'templates', 'templates.json')

function readTemplates() {
  try {
    const raw = fs.readFileSync(templatesFile, 'utf8')
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

function writeTemplates(arr) {
  fs.writeFileSync(templatesFile, JSON.stringify(arr, null, 2), 'utf8')
}

// GET /api/templates
router.get('/', (req, res) => {
  const t = readTemplates()
  res.json({ ok: true, templates: t })
})

// POST /api/templates -> { templates: [...] }
router.post('/', (req, res) => {
  const { templates } = req.body || {}
  if (!Array.isArray(templates)) return res.status(400).json({ ok: false, error: 'templates must be array' })
  try {
    writeTemplates(templates)
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message })
  }
})

module.exports = router
