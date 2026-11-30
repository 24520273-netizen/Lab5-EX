import mongoose from 'mongoose'

export async function connectDatabase(
  uri = process.env.MONGODB_URI,
  expectedDatabase = 'lab5_ex22'
) {
  if (!uri) {
    throw new Error('MongoDB URI is required')
  }

  if (!['lab5_ex22', 'lab5_ex22_test'].includes(expectedDatabase)) {
    throw new Error('Database is not allowed')
  }

  const parsed = new URL(uri)

  if (
    !['mongodb:', 'mongodb+srv:'].includes(parsed.protocol) ||
    parsed.pathname !== `/${expectedDatabase}`
  ) {
    throw new Error('Unexpected MongoDB database configuration')
  }

  await mongoose.connect(uri, {
    dbName: expectedDatabase,
    serverSelectionTimeoutMS: 5000,
  })

  await mongoose.connection.db.admin().command({ ping: 1 })

  console.log(`MongoDB connected: ${mongoose.connection.name}`)

  return mongoose.connection
}

export async function disconnectDatabase() {
  await mongoose.disconnect()
}
