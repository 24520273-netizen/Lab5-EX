import Pusher from 'pusher'

let instance

export function getPusher() {
  if (instance) return instance

  const config = {
    appId: process.env.PUSHER_APP_ID,
    key: process.env.PUSHER_KEY,
    secret: process.env.PUSHER_SECRET,
    cluster: process.env.PUSHER_CLUSTER,
    useTLS: true,
  }

  if (
    !config.appId ||
    !config.key ||
    !config.secret ||
    !config.cluster
  ) {
    throw new Error('Missing Pusher server configuration')
  }

  instance = new Pusher(config)

  return instance
}
