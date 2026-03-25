const Chef = require("../models/chefs");
const jwt = require("jsonwebtoken");


exports.authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized, no token provided" });
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET || "your_jwt_secret";

    const decoded = jwt.verify(token, secret);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized, token invalid or expired" });
  }
};


exports.getChefs = async (req, res) => {
  try {
    const chefs = await Chef.find();
    res.json(chefs);
  } catch (err) {
    res.status(500).json({ error: "Failed to get chefs" });
  }
};


exports.addChef = async (req, res) => {
  try {
    const { name, specialty } = req.body;

    if (!req.file) return res.status(400).json({ error: "Image is required" });

    const newChef = new Chef({
      name,
      specialty,
      image: req.file.path,
    });

    await newChef.save();
    res.status(201).json(newChef);
  } catch (err) {
    res.status(500).json({ error: "Failed to add chef" });
  }
};


exports.deleteChef = async (req, res) => {
  try {
    await Chef.findByIdAndDelete(req.params.id);
    res.json({ message: "Chef deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete chef" });
  }
};
