import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema({
  roomId: {
    type: String,
    required: true,
    trim: true,
    enum: ['telemetry', 'general'],
  },
  senderUid: {
    type: String,
    required: true,
    trim: true,
  },
  senderName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
  },
  role: {
    type: String,
    required: true,
    enum: ['member', 'moderator', 'admin'],
    default: 'member',
  },
  text: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 1000,
  },
}, {
  timestamps: true,
})

messageSchema.index({
  roomId: 1,
  createdAt: -1,
})

export const Message = mongoose.model(
  'Message',
  messageSchema
)
