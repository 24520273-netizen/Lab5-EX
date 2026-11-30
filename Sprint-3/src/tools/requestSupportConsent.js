import styles from '../styles/ConsentDialog.module.css'

let activeDialog = null

export function requestSupportConsent({
  roomId,
  text,
  signal,
}) {
  if (activeDialog || signal?.aborted) {
    return Promise.resolve(false)
  }

  return new Promise(resolve => {
    const previousFocus = document.activeElement

    const dialog = document.createElement('dialog')
    dialog.className = styles.dialog
    dialog.setAttribute('aria-labelledby', 'agent-consent-title')
    dialog.setAttribute('aria-describedby', 'agent-consent-description')

    const title = document.createElement('h2')
    title.id = 'agent-consent-title'
    title.className = styles.title
    title.textContent = 'Confirm public chat message'

    const description = document.createElement('p')
    description.id = 'agent-consent-description'
    description.textContent =
      `Post the following message to the public room "${roomId}"?`

    const message = document.createElement('p')
    message.className = styles.message
    message.textContent = text
    message.dir = 'auto'

    const warning = document.createElement('p')
    warning.textContent =
      'This action sends a public message using your signed-in account.'

    const actions = document.createElement('div')
    actions.className = styles.actions

    const cancel = document.createElement('button')
    cancel.type = 'button'
    cancel.className = styles.cancel
    cancel.textContent = 'Cancel'
    cancel.autofocus = true

    const approve = document.createElement('button')
    approve.type = 'button'
    approve.className = styles.approve
    approve.textContent = 'Approve & Send'

    actions.append(cancel, approve)

    dialog.append(
      title,
      description,
      message,
      warning,
      actions
    )

    let settled = false

    function finish(confirmed) {
      if (settled) return

      settled = true

      signal?.removeEventListener('abort', onAbort)

      if (dialog.open) dialog.close()

      dialog.remove()

      if (activeDialog === dialog) {
        activeDialog = null
      }

      if (previousFocus?.isConnected) {
        previousFocus.focus()
      }

      resolve(confirmed === true)
    }

    function onAbort() {
      finish(false)
    }

    cancel.addEventListener('click', () => finish(false))

    approve.addEventListener('click', event => {
      if (!event.isTrusted) return

      finish(!signal?.aborted)
    })

    dialog.addEventListener('cancel', event => {
      event.preventDefault()
      finish(false)
    })

    dialog.addEventListener('close', () => finish(false))

    activeDialog = dialog

    signal?.addEventListener('abort', onAbort, {
      once: true,
    })

    try {
      document.body.append(dialog)

      if (signal?.aborted) {
        finish(false)
        return
      }

      dialog.showModal()
      cancel.focus()
    } catch {
      finish(false)
    }
  })
}
