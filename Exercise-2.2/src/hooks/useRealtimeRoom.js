import { useEffect, useState } from 'react'
import Pusher from 'pusher-js'

export function useRealtimeRoom(roomId, dispatch) {
  const [connectionStatus, setConnectionStatus] =
    useState('connecting')

  useEffect(() => {
    const key = import.meta.env.VITE_PUSHER_KEY
    const cluster = import.meta.env.VITE_PUSHER_CLUSTER

    if (!key || !cluster || !roomId) {
      return
    }

    let active = true

    const pusher = new Pusher(key, {
      cluster,
      forceTLS: true,
    })

    const channelName = `room-${roomId}`
    const channel = pusher.subscribe(channelName)

    function handleMessage(data) {
      if (
        !active ||
        !data ||
        data.roomId !== roomId ||
        typeof data._id !== 'string' ||
        typeof data.text !== 'string'
      ) {
        return
      }

      dispatch({
        type: 'APPEND_MESSAGE',
        payload: data,
      })
    }

    function handleConnectionChange(change) {
      if (active) {
        setConnectionStatus(change.current)
      }
    }

    channel.bind('chat-message', handleMessage)

    pusher.connection.bind(
      'state_change',
      handleConnectionChange
    )

    return () => {
      active = false

      channel.unbind_all()

      pusher.connection.unbind(
        'state_change',
        handleConnectionChange
      )

      pusher.unsubscribe(channelName)
      pusher.disconnect()
    }
  }, [roomId, dispatch])

  return connectionStatus
}
