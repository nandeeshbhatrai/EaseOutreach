async function loadTemplates() {
  const res = await fetch('/api/templates')
  const data = await res.json()
  const listEl = document.getElementById('list')
  listEl.innerHTML = ''
  data.templates.forEach((t, idx) => {
    const el = document.createElement('div')
    el.className = 'card'
    el.innerHTML = `
      <label>ID</label>
      <input data-idx="${idx}" class="tid" value="${escapeHtml(t.id || '')}" />
      <label>Subject</label>
      <input data-idx="${idx}" class="tsub" value="${escapeHtml(t.subject || '')}" />
      <label>Body</label>
      <textarea data-idx="${idx}" class="tbody">${escapeHtml(t.body || '')}</textarea>
      <button class="remove">Remove</button>
    `
    listEl.appendChild(el)
    el.querySelector('.remove').addEventListener('click', () => el.remove())
  })
}

function escapeHtml(s){ if(!s) return ''; return s.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]) }

document.getElementById('add').addEventListener('click', () => {
  const listEl = document.getElementById('list')
  const idx = listEl.children.length
  const el = document.createElement('div')
  el.className = 'card'
  el.innerHTML = `
    <label>ID</label>
    <input data-idx="${idx}" class="tid" value="t_new_${idx}" />
    <label>Subject</label>
    <input data-idx="${idx}" class="tsub" value="New subject" />
    <label>Body</label>
    <textarea data-idx="${idx}" class="tbody">New body</textarea>
    <button class="remove">Remove</button>
  `
  listEl.appendChild(el)
  el.querySelector('.remove').addEventListener('click', () => el.remove())
})

document.getElementById('save').addEventListener('click', async () => {
  const listEl = document.getElementById('list')
  const cards = Array.from(listEl.children)
  const templates = cards.map(c => ({
    id: c.querySelector('.tid').value,
    subject: c.querySelector('.tsub').value,
    body: c.querySelector('.tbody').value
  }))
  const status = document.getElementById('status')
  status.textContent = 'Saving…'
  const r = await fetch('/api/templates', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ templates }) })
  const j = await r.json()
  status.textContent = j.ok ? 'Saved' : 'Error: ' + (j.error || 'unknown')
})

loadTemplates().catch(e => { document.getElementById('list').innerText = 'Error loading templates'; console.error(e) })
