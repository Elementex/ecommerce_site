const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
exports.createOrder = asyncHandler(async (req, res) => {
  const { orderItems, totalPrice } = req.body;
  const order = await Order.create({ user: req.user._id, orderItems, totalPrice });
  res.status(201).json(order);
});
exports.createPaymentIntent = asyncHandler(async (req, res) => {
  const { totalPrice, currency = 'usd' } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(totalPrice * 100),
    currency,
    metadata: { integration_check: 'accept_a_payment' }
  });
  res.json({ clientSecret: paymentIntent.client_secret });
});
exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('orderItems.product');
  res.json(orders);
});
