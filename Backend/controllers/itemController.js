const Item = require("../models/Item");

const getItems = async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = {};
    if (category && category !== "all") filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };

    const items = await Item.find(filter).populate("seller", "name rating verified location").sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ seller: req.user._id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("seller", "name rating verified location");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, seller: req.user._id });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only update your own listings" });
    }

    item.status = req.params.status === "sold" ? "sold" : "available";
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getItems, getMyItems, getItemById, createItem, updateStatus };