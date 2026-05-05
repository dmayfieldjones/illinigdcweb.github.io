/**
 * Load shared header/footer partials and set active nav link.
 * Requires a local HTTP server (see README) — file:// will block fetch().
 */

async function loadPartial(url) {
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error(`Failed to load ${url}: ${res.status}`)
  return res.text()
}

function setFooterYear() {
  const el = document.getElementById('footer-year')
  if (el) el.textContent = String(new Date().getFullYear())
}

/** Stable key for pathname + hash (handles / and /index.html as home). */
function pageKey(url) {
  const parts = url.pathname.split('/').filter(Boolean)
  let f = parts.length ? parts[parts.length - 1] : ''
  if (!f || !f.includes('.')) f = 'index.html'
  return f + (url.hash || '')
}

function patronProgramUrl() {
  const primary =
    typeof window.IGDC_PATRON_PROGRAM_URL === 'string'
      ? window.IGDC_PATRON_PROGRAM_URL.trim()
      : ''
  if (primary) return primary
  const legacy =
    typeof window.IGDC_PATREON_URL === 'string' ? window.IGDC_PATREON_URL.trim() : ''
  return legacy
}

function applyPatronProgramLinks() {
  const url = patronProgramUrl()
  document.querySelectorAll('a.igdc-patron-link').forEach((a) => {
    if (url) {
      a.setAttribute('href', url)
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noopener noreferrer')
      a.removeAttribute('hidden')
    } else {
      a.setAttribute('hidden', '')
      a.removeAttribute('href')
    }
  })
  document.querySelectorAll('.igdc-patron-stub').forEach((el) => {
    el.hidden = !!url
  })
}

function setActiveNav() {
  const links = document.querySelectorAll('.nav-links a[href]')
  if (!links.length) return

  const here = new URL(window.location.href)
  const hereK = pageKey(here)

  links.forEach((a) => {
    a.classList.remove('active')
    let resolved
    try {
      resolved = new URL(a.getAttribute('href'), window.location.href)
    } catch {
      return
    }
    if (pageKey(resolved) === hereK) a.classList.add('active')
  })
}

async function injectPartials() {
  const headerHost = document.getElementById('site-header')
  const footerHost = document.getElementById('site-footer')
  if (!headerHost || !footerHost) return

  const scriptEl = document.querySelector('script[src*="main.js"]')
  const scriptUrl = scriptEl ? new URL(scriptEl.src, window.location.href) : new URL(window.location.href)
  const root = new URL('..', scriptUrl)

  const [navHtml, footerHtml] = await Promise.all([
    loadPartial(new URL('partials/nav.html', root).href),
    loadPartial(new URL('partials/footer.html', root).href),
  ])

  headerHost.innerHTML = navHtml
  footerHost.innerHTML = footerHtml
  setFooterYear()
  setActiveNav()
}

injectPartials()
  .catch((err) => {
    console.error('[IlliniGDC]', err)
    const headerHost = document.getElementById('site-header')
    if (headerHost) {
      headerHost.innerHTML =
        '<p style="padding:1rem;background:#fff3cd;color:#664d03;">Could not load navigation. Serve this site with a local HTTP server (see README), or open the console for details.</p>'
    }
  })
  .finally(() => applyPatronProgramLinks())
