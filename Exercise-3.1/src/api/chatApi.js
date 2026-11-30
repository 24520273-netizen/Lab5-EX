export async function sendChatMessage({
  user,
  roomId,
  text,
}) {
  if (!user || typeof user.getIdToken !== 'function') {
    throw new Error('Sign in before sending messages.')
  }

  if (
    !['telemetry', 'general'].includes(roomId) ||
    typeof text !== 'string' ||
    !text.trim() ||
    text.trim().length > 1000
  ) {
    throw new Error('Invalid message.')
  }

  const token = await user.getIdToken()

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      roomId,
      text: text.trim(),
    }),
  })

  if (response.status === 401) {
    throw new Error('Authentication expired. Sign in again.')
  }

  if (!response.ok) {
    throw new Error('Unable to send message. Please try again.')
  }

  const message = await response.json()

  if (
    typeof message._id !== 'string' ||
    message.roomId !== roomId ||
    typeof message.text !== 'string'
  ) {
    throw new Error('Invalid server response.')
  }

  return message
}
