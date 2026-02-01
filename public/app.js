async function generate() {
  const input = document.getElementById('input').value
  const tone = document.getElementById('tone').value
  const resEl = document.getElementById('results')
  resEl.innerHTML = '<p>Generating…</p>'

  try {
    const r = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input, tone, limit: 3 })
    })
    const data = await r.json()
    if (!data.ok) throw new Error('API error')

    resEl.innerHTML = ''
    data.variants.forEach(v => {
      const card = document.createElement('div')
      card.className = 'card'
      card.innerHTML = `
        <h3>Subject</h3>
        <div class="subject">${escapeHtml(v.subject)}</div>
        <h4>Message</h4>
        <pre class="body">${escapeHtml(v.body)}</pre>
        <div class="actions">
          <button class="copy">Copy</button>
        </div>
      `
      const btn = card.querySelector('.copy')
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(v.subject + "\n\n" + v.body)
      })
      resEl.appendChild(card)
    })
  } catch (e) {
    resEl.innerHTML = '<p>Error generating message</p>'
    console.error(e)
  }
}

function escapeHtml(s) {
  if (!s) return ''
  return s.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c])
}

document.getElementById('generate').addEventListener('click', generate)
