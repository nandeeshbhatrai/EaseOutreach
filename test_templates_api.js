const http = require('http')

const options = {
  hostname: '127.0.0.1',
  port: 3000,
  path: '/api/templates',
  method: 'GET'
}

const req = http.request(options, (res) => {
  let body = ''
  res.on('data', chunk => body += chunk)
  res.on('end', () => {
    console.log('STATUS', res.statusCode)
    try {
      console.log(JSON.stringify(JSON.parse(body), null, 2))
    } catch (e) {
      console.log('RAW', body)
    }
  })
})

req.on('error', (e) => {
  console.error('Request error', e)
})

req.end()
