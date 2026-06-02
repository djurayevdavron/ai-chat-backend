import express from "express";
import {sendMessage,getMessages,deleteMessages,} from "../controllers/chatController.js";
const router = express.Router();
// SEND MESSAGE
router.post("/", sendMessage);

// GET HISTORY
router.get("/history", getMessages);

// DELETE HISTORY
router.delete("/history", deleteMessages);
export default router;