const { extractBasicProfile, applyTemplate } = require('./utils/profile')
const fs = require('fs')

const templates = JSON.parse(fs.readFileSync('./templates/templates.json', 'utf8'))

function runTest(input) {
  console.log('----')
  console.log('Input:', input)
  const profile = extractBasicProfile(input)
  console.log('Parsed profile:', profile)

  const first = templates[0]
  const subject = applyTemplate(first.subject, profile, 'friendly')
  const body = applyTemplate(first.body, profile, 'friendly')
  console.log('Subject:', subject)
  console.log('Body:', body)
}

runTest('John Doe, CEO at ExampleCorp')
runTest('Samantha Lee - Head of Growth at BrightApps')
runTest('Michael')
