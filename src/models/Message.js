import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    userMessage: {
      type: String,
      required: true,
    },
    aiMessage: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
const Message = mongoose.model("Message", messageSchema);
export default Message;