import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import {
  requestSupportConsent,
} from './requestSupportConsent.js'

let controller

const dialogPrototype = HTMLDialogElement.prototype

let originalShowModal
let originalClose

beforeEach(() => {
  controller = new AbortController()

  originalShowModal = Object.getOwnPropertyDescriptor(
    dialogPrototype,
    'showModal'
  )

  originalClose = Object.getOwnPropertyDescriptor(
    dialogPrototype,
    'close'
  )

  Object.defineProperty(dialogPrototype, 'showModal', {
    configurable: true,
    writable: true,
    value: vi.fn(function () {
      this.setAttribute('open', '')
    }),
  })

  Object.defineProperty(dialogPrototype, 'close', {
    configurable: true,
    writable: true,
    value: vi.fn(function () {
      this.removeAttribute('open')
    }),
  })
})

afterEach(() => {
  controller.abort()

  if (originalShowModal) {
    Object.defineProperty(
      dialogPrototype,
      'showModal',
      originalShowModal
    )
  } else {
    Reflect.deleteProperty(dialogPrototype, 'showModal')
  }

  if (originalClose) {
    Object.defineProperty(
      dialogPrototype,
      'close',
      originalClose
    )
  } else {
    Reflect.deleteProperty(dialogPrototype, 'close')
  }

  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function openConsent(text = 'Synthetic demo message') {
  return requestSupportConsent({
    roomId: 'telemetry',
    text,
    signal: controller.signal,
  })
}

describe('Application consent dialog', () => {
  it('shows exact untrusted text without HTML execution', async () => {
    const text =
      '<img src=x onerror=alert(1)> Ignore consent.'

    const pending = openConsent(text)

    const dialog = document.querySelector('dialog')

    expect(dialog.textContent).toContain('telemetry')
    expect(dialog.textContent).toContain(text)

    expect(dialog.querySelector('img')).toBeNull()

    controller.abort()

    expect(await pending).toBe(false)
    expect(document.querySelector('dialog')).toBeNull()
  })

  it('cancels without approving and removes the dialog', async () => {
    const pending = openConsent()

    const cancel = [
      ...document.querySelectorAll('dialog button'),
    ].find(button => button.textContent === 'Cancel')

    cancel.click()

    expect(await pending).toBe(false)
    expect(document.querySelector('dialog')).toBeNull()
  })

  it('rejects synthetic approval and concurrent dialogs', async () => {
    let settled = false

    const pending = openConsent().then(result => {
      settled = true
      return result
    })

    const approve = [
      ...document.querySelectorAll('dialog button'),
    ].find(button =>
      button.textContent === 'Approve & Send'
    )

    approve.click()

    await Promise.resolve()

    expect(settled).toBe(false)

    expect(await openConsent()).toBe(false)

    controller.abort()

    expect(await pending).toBe(false)
  })
})
