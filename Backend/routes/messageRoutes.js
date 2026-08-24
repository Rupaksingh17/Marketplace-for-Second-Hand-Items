const express = require("express");
const router = express.Router();
const { getMyConversations, getConversation, sendMessage } = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getMyConversations);
router.get("/:userId", protect, getConversation);
router.post("/", protect, sendMessage);

module.exports = router;