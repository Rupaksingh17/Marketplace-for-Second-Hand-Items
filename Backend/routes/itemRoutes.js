const express = require("express");
const router = express.Router();
const { getItems, getMyItems, getItemById, createItem, updateStatus } = require("../controllers/itemController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getItems);
router.get("/mine", protect, getMyItems);
router.get("/:id", getItemById);
router.post("/", protect, createItem);
router.put("/:id/status/:status", protect, updateStatus);

module.exports = router;