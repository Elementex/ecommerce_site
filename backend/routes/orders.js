const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createOrder, createPaymentIntent, getOrders } = require('../controllers/orderController');
router.post('/', protect, createOrder);
router.post('/create-payment-intent', protect, createPaymentIntent);
router.get('/', protect, getOrders);
module.exports = router;
