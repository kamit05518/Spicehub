const express = require('express');
const router = express.Router();
const {
  authMiddleware,
  getAllOrders,
  updateOrderStep
} = require('../../controller/tracklocation');


router.get('/orders',authMiddleware, getAllOrders);
router.post('/orders/update-step',authMiddleware, updateOrderStep);

module.exports = router;
