export async function executeSupportMessage(input, {
  getUser,
  requestConsent,
  sendMessage,
  signal,
}) {
  const failure = error => ({
    ok: false,
    error,
  })

  if (
    !input ||
    !['telemetry', 'general'].includes(input.roomId) ||
    typeof input.messageContent !== 'string' ||
    !input.messageContent.trim() ||
    input.messageContent.trim().length > 1000
  ) {
    return failure('Invalid room or message content.')
  }

  const roomId = input.roomId
  const text = input.messageContent.trim()

  if (signal?.aborted) {
    return failure('Action canceled.')
  }

  const user = getUser()

  if (
    !user?.uid ||
    typeof user.getIdToken !== 'function'
  ) {
    return failure('Sign in before sending messages.')
  }

  const uid = user.uid

  let approved

  try {
    approved = await requestConsent({
      roomId,
      text,
      signal,
    })
  } catch {
    return failure('Human consent request failed.')
  }

  if (approved !== true || signal?.aborted) {
    return failure('Action canceled by user.')
  }

  function assertAuthorized() {
    if (signal?.aborted) {
      throw new Error('Action canceled.')
    }

    const current = getUser()

    if (current !== user || current?.uid !== uid) {
      throw new Error('Authentication account changed.')
    }
  }

  try {
    assertAuthorized()
  } catch (error) {
    return failure(error.message)
  }

  try {
    const message = await sendMessage({
      user,
      roomId,
      text,
      signal,
      beforeSend: assertAuthorized,
    })

    if (
      typeof message?._id !== 'string' ||
      message.roomId !== roomId ||
      message.text !== text
    ) {
      return failure('Invalid API response.')
    }

    return {
      ok: true,
      message: {
        _id: message._id,
        roomId: message.roomId,
        text: message.text,
      },
    }
  } catch {
    return failure('Unable to send support message.')
  }
}
