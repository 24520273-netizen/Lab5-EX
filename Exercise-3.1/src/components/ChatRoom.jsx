import { ChatComposer } from './ChatComposer.jsx'
import { useState } from 'react'

import { useRealtimeRoom } from '../hooks/useRealtimeRoom.js'
import { useFirebaseAuth } from '../hooks/useFirebaseAuth.js'

import '../styles/Chat.css'

export function ChatRoom({
  messagesByRoom = {},
  dispatch,
}) {
  const [roomId, setRoomId] = useState('telemetry')

  const connectionStatus = useRealtimeRoom(
    roomId,
    dispatch
  )

  const {
    user,
    error,
    loading,
    login,
    logout,
  } = useFirebaseAuth()

  const messages = messagesByRoom[roomId] ?? []

  return (
    <section
      className="chat-room"
      aria-label="Realtime chat"
    >
      <header className="chat-header">
        <div>
          <h2>Realtime Community Chat</h2>
          <p>#JusticeForHimassTanVuu</p>
        </div>

        <span
          className="chat-connection"
          data-status={connectionStatus}
          role="status"
        >
          Connection: {connectionStatus}
        </span>
      </header>

      <div className="chat-auth">
        {user ? (
          <>
            <div>
              <strong>
                {user.displayName || 'Authenticated user'}
              </strong>

              <p>Signed in with Google</p>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={logout}
            >
              Sign out
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={loading}
            onClick={login}
          >
            {loading ? 'Please wait...' : 'Sign in with Google'}
          </button>
        )}

        {error && (
          <p className="chat-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="chat-room-selector">
        <label htmlFor="chat-room-select">
          Chat room
        </label>

        <select
          id="chat-room-select"
          value={roomId}
          onChange={event => setRoomId(event.target.value)}
        >
          <option value="telemetry">Telemetry</option>
          <option value="general">General</option>
        </select>
      </div>

      <div className="chat-message-heading">
        <h3>Room: {roomId}</h3>
        <span>{messages.length} messages</span>
      </div>

      <div
        className="chat-messages"
        role="log"
        aria-label={`${roomId} messages`}
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.length === 0 && (
          <p className="chat-empty">
            Waiting for realtime messages...
          </p>
        )}

        <ul>
          {messages.map(message => (
            <li
              className="chat-message"
              key={message._id}
            >
              <div className="chat-message-meta">
                <strong>
                  {message.senderName || 'Demo sender'}
                </strong>

                {message.createdAt && (
                  <time dateTime={message.createdAt}>
                    {message.createdAt}
                  </time>
                )}
              </div>

              <p>{message.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <ChatComposer
        key={roomId}
        user={user}
        roomId={roomId}
        dispatch={dispatch}
      />

      <footer className="chat-note">
        Authenticated chat with MongoDB persistence
        and realtime Change Stream broadcasting.
        Public demo channels: synthetic content only.
      </footer>
    </section>
  )
}
