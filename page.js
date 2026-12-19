const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// Today's prices. If this fails the pills show names only: never an old price.
async function prices() {
  const res = await fetch('https://api.hyperliquid.xyz/info', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{"type":"metaAndAssetCtxs"}',
  })
  if (!res.ok) return
  const [{ universe }, market] = await res.json()
  const now = { USDC: [1, 0], USDT: [1, 0] }
  universe.forEach(({ name }, i) => {
    const price = +market[i].markPx
    now[name] = [price, (price / +market[i].prevDayPx - 1) * 100]
  })
  for (const pill of document.querySelectorAll('[data-coin]')) {
    const [price, change] = now[pill.dataset.coin] ?? []
    if (!Number.isFinite(price) || !Number.isFinite(change)) continue
    const digits = price >= 1000 ? 0 : 2
    const usd = document.createElement('b')
    usd.textContent = '$' + price.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
    const day = document.createElement('small')
    const size = Math.abs(change).toFixed(2)
    const flat = size === '0.00'
    day.textContent = (flat ? '' : change > 0 ? '+' : '\u2212') + size + '%'
    if (!flat) day.className = change > 0 ? 'up' : 'down'
    pill.querySelector('.price').replaceChildren(usd, day)
  }
}

// The coin rows loop by sliding identical copies, enough of them for a very wide screen.
for (const list of document.querySelectorAll('.row ul')) {
  for (let i = 0; i < 3; i++) {
    const copy = list.cloneNode(true)
    copy.setAttribute('aria-hidden', 'true')
    list.after(copy)
  }
}
prices().catch(() => {})

// "Done" lands, and the crossed-out list gets crossed out, when they come into view.
if (!calm) {
  const seen = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue
      target.classList.remove('wait')
      seen.unobserve(target)
    }
  }, { threshold: 0.35 })
  for (const el of document.querySelectorAll('.p-done, .one')) {
    el.classList.add('wait')
    seen.observe(el)
  }
}

// The coins and cards around the phone lean with the pointer.
const hero = document.querySelector('.hero')
if (!calm && matchMedia('(hover: hover)').matches) {
  hero.addEventListener('pointermove', e => {
    const box = hero.getBoundingClientRect()
    hero.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    hero.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  })
}

// No App Store link yet. When there is one, make this button a link and point /download at it in vercel.json.
const soon = document.querySelector('[data-soon]')
soon.addEventListener('click', () => {
  const label = soon.querySelector('span')
  const was = label.textContent
  if (was === soon.dataset.soon) return
  label.textContent = soon.dataset.soon
  setTimeout(() => { label.textContent = was }, 2400)
})
