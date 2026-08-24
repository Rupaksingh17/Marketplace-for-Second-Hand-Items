const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, upload.array("images", 8), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "No files uploaded" });
  }
  const paths = req.files.map((file) => `/uploads/${file.filename}`);
  res.json({ paths });
});

module.exports = router;