import { useRef, useState } from 'react'
import { sendChatMessage } from '../api/chatApi.js'

export function ChatComposer({
  user,
  roomId,
  dispatch,
}) {
  const [text, setText] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const pendingRef = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (!user || pendingRef.current || !text.trim()) {
      return
    }

    pendingRef.current = true
    setPending(true)
    setError('')

    try {
      const message = await sendChatMessage({
        user,
        roomId,
        text,
      })

      dispatch({
        type: 'APPEND_MESSAGE',
        payload: message,
      })

      setText('')
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Unable to send message.'
      )
    } finally {
      pendingRef.current = false
      setPending(false)
    }
  }

  return (
    <form
      className="chat-composer"
      aria-label="Send chat message"
      onSubmit={handleSubmit}
    >
      <label htmlFor="chat-message-input">
        Message
      </label>

      <div className="chat-composer-controls">
        <input
          id="chat-message-input"
          type="text"
          value={text}
          maxLength={1000}
          disabled={!user || pending}
          placeholder={
            user
              ? 'Write a synthetic demo message...'
              : 'Sign in with Google to send messages'
          }
          onChange={event => setText(event.target.value)}
        />

        <button
          type="submit"
          disabled={!user || pending || !text.trim()}
        >
          {pending ? 'Sending...' : 'Send'}
        </button>
      </div>

      <small>{text.length}/1000 characters</small>

      {error && (
        <p role="alert" className="chat-error">
          {error}
        </p>
      )}
    </form>
  )
}
