document.getElementById('buy').addEventListener('click', async () => {
  const msg = document.getElementById('msg')
  msg.textContent = 'Contacting checkout…'
  try {
    const r = await fetch('/api/checkout/create-session', { method: 'POST' })
    const j = await r.json()
    if (j.ok && j.session && j.session.url) {
      msg.innerHTML = `Mock session created — <a href="${j.session.url}" target="_blank">open checkout</a>`
    } else {
      msg.textContent = 'Failed to create session'
    }
  } catch (e) {
    msg.textContent = 'Error contacting checkout'
    console.error(e)
  }
})
