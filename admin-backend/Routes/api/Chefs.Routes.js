const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../../cloudinary"); 
const upload = multer({ storage });

const {
   authMiddleware,
  getChefs,
  addChef,
  deleteChef,
} = require("../../controller/chefs");

//Routes
router.get("/", authMiddleware, getChefs);
router.post("/", upload.single("image"), authMiddleware, addChef);
router.delete("/:id", authMiddleware, deleteChef);

module.exports = router;
