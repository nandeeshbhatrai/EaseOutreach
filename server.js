const path = require('path')
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// Mount API routers
const generateRouter = require('./api/generate')
const templatesRouter = require('./api/templates')
const checkoutRouter = require('./api/checkout')
const hfRouter = require('./api/hf_inference')
app.use('/api', generateRouter)
app.use('/api/templates', templatesRouter)
app.use('/api/checkout', checkoutRouter)
app.use('/api/hf', hfRouter)

// Health check
app.get('/health', (req, res) => res.json({ ok: true, time: Date.now() }))

// Serve static frontend
const publicPath = path.join(__dirname, 'public')
app.use(express.static(publicPath))

const PORT = process.env.PORT || 3000
// Bind to 0.0.0.0 to accept IPv4 and IPv6 localhost connections consistently
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
