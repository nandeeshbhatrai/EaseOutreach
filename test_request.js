const http = require('http')

const data = JSON.stringify({ input: 'John Doe, CEO at ExampleCorp' })

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/generate',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
}

const req = http.request(options, (res) => {
  let body = ''
  res.on('data', chunk => body += chunk)
  res.on('end', () => {
    try {
      console.log('STATUS', res.statusCode)
      console.log(body)
    } catch (e) {
      console.error(e)
    }
  })
})

req.on('error', (e) => {
  console.error('Request error', e)
})

req.write(data)
req.end()
