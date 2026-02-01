const fs = require('fs')
const p = './templates/templates.json'

const orig = fs.readFileSync(p, 'utf8')
let arr = JSON.parse(orig)
console.log('Original templates count:', arr.length)

const temp = { id: 't_temp_test', subject: 'Temp subject', body: 'Temp body' }
arr.push(temp)
fs.writeFileSync(p, JSON.stringify(arr, null, 2), 'utf8')
console.log('Wrote temp template, new count:', JSON.parse(fs.readFileSync(p,'utf8')).length)

// restore
fs.writeFileSync(p, orig, 'utf8')
console.log('Restored original templates, count:', JSON.parse(fs.readFileSync(p,'utf8')).length)
