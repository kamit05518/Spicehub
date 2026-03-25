const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../../cloudinary");
const upload = multer({ storage });



const {
  authMiddleware,
  getItems,
  getItemsBySubcategory,
  getItem,
  addItem,
  updateItem,
  deleteItem,
} = require("../../controller/item");


router.get("/",authMiddleware,  getItems);
router.get("/subcategory/:subcategoryId",authMiddleware,  getItemsBySubcategory);
router.get("/:id",authMiddleware, getItem);
router.post("/",  upload.single("image"),authMiddleware, addItem);
router.put("/:id",  upload.single("image"),authMiddleware, updateItem);
router.delete("/:id",authMiddleware,  deleteItem);

module.exports = router;
