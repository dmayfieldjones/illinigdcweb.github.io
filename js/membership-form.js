/**
 * Wires membership form to FormSubmit when IGDC_MEMBERSHIP_EMAIL is set in site-config.js
 */
;(function () {
  function init() {
    var form = document.getElementById('membership-application')
    if (!form) return

    var email = typeof window.IGDC_MEMBERSHIP_EMAIL === 'string' ? window.IGDC_MEMBERSHIP_EMAIL.trim() : ''
    var notice = document.getElementById('membership-email-notice')
    var submitBtn = form.querySelector('[type="submit"]')

    if (email) {
      form.setAttribute('action', 'https://formsubmit.co/' + encodeURIComponent(email))
      form.setAttribute('method', 'post')
      var nextEl = document.getElementById('membership-next')
      if (nextEl) {
        var u = new URL(window.location.href)
        u.searchParams.set('sent', '1')
        nextEl.setAttribute('value', u.toString())
      }
      if (notice) notice.hidden = true
      if (submitBtn) submitBtn.disabled = false
    } else {
      form.setAttribute('action', '#')
      form.setAttribute('method', 'post')
      if (notice) notice.hidden = false
      if (submitBtn) submitBtn.disabled = true
      form.addEventListener('submit', function (e) {
        e.preventDefault()
      })
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
