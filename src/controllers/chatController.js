import groqReply from "../services/groqService.js";
import Message from "../models/Message.js";

export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    // VALIDATION
    if (
      !message ||
      typeof message !== "string" ||
      message.trim() === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid message required",
      });
    }

    // LAST 10 MESSAGE
    const oldMessages = await Message.find()
      .sort({ createdAt: 1 })
      .limit(10);

    // FORMAT FOR AI
    const formattedMessages = [];

    oldMessages.forEach((msg) => {
      formattedMessages.push({
        role: "user",
        content: msg.userMessage,
      });

      formattedMessages.push({
        role: "assistant",
        content: msg.aiMessage,
      });
    });

    // CURRENT MESSAGE
    formattedMessages.push({
      role: "user",
      content: message,
    });

    // AI RESPONSE
    const aiResponse = await groqReply(formattedMessages);

    // AI ERROR
    if (!aiResponse.success) {
      return res.status(500).json({
        success: false,
        message: aiResponse.message,
      });
    }

    // SAVE TO DATABASE
    await Message.create({
      userMessage: message,
      aiMessage: aiResponse.message,
    });

    // RESPONSE
    res.json({
      success: true,
      user: message,
      ai: aiResponse.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const deleteMessages = async (req, res) => {
  try {
    await Message.deleteMany();

    res.status(200).json({
      success: true,
      message: "All messages deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};