const fs = require('fs')
const path = require('path')

function extractBasicProfile(input) {
  const out = { name: '', role: '', company: '' }
  if (!input) return out
  const text = input.trim()

  const m = text.match(/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)[,\-]?\s*(?:([A-Z][A-Za-z\s/.&+-]{1,40})\s+at\s+([A-Z][A-Za-z0-9 &.-]{1,40}))?/)
  if (m) {
    out.name = m[1] || ''
    out.role = m[2] || ''
    out.company = m[3] || ''
  }

  if (!out.company) {
    const m2 = text.match(/at\s+([A-Z][A-Za-z0-9 &.-]{2,40})/)
    if (m2) out.company = m2[1]
  }

  if (!out.name) {
    const m3 = text.match(/([A-Z][a-z]+\s+[A-Z][a-z]+)/)
    if (m3) out.name = m3[1]
  }

  return out
}

function applyTemplate(template, profile, tone) {
  let result = template
  result = result.replace(/{{name}}/g, profile.name || '')
  result = result.replace(/{{company}}/g, profile.company || '')
  result = result.replace(/{{role}}/g, profile.role || '')
  result = result.replace(/{{tone}}/g, tone || 'friendly')
  return result
}

module.exports = { extractBasicProfile, applyTemplate }
