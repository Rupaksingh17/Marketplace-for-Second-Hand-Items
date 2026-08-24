const Message = require("../models/Message");

const getMyConversations = async (req, res) => {
  try {
    const userId = req.user._id;
    const messages = await Message.find({
      $or: [{ sender: userId }, { receiver: userId }],
    })
      .populate("sender", "name")
      .populate("receiver", "name")
      .sort({ createdAt: -1 });

    const seen = new Map();
    messages.forEach((m) => {
      const otherUser = m.sender._id.toString() === userId.toString() ? m.receiver : m.sender;
      const key = otherUser._id.toString();
      if (!seen.has(key)) {
        seen.set(key, {
          userId: otherUser._id,
          name: otherUser.name,
          lastMessage: m.text,
          lastAt: m.createdAt,
        });
      }
    });

    res.json(Array.from(seen.values()));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getConversation = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: req.params.userId },
        { sender: req.params.userId, receiver: req.user._id },
      ],
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { receiver, text, item, type, offerAmount } = req.body;
    const message = await Message.create({
      sender: req.user._id, receiver, text, item, type: type || "text", offerAmount,
    });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMyConversations, getConversation, sendMessage };