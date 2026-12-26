const express = require('express');
const mongoose = require('mongoose');
const Stripe = require('stripe');
const User = require('../models/user');
const { requireLogin, asyncHandler } = require('../middleware/auth');

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post('/webhook', express.raw({ type: 'application/json' }), asyncHandler(async (req, res) => {
  const event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET);
  if (event.type === 'checkout.session.completed') {
    await User.updateOne({ email: String(event.data.object.customer_email) }, { role: 'member' });
  }
  res.json({ received: true });
}));

router.post('/cancel', express.json(), requireLogin, asyncHandler(async (req, res) => {
  const session = await mongoose.startSession();
  await session.withTransaction(async () => {
    await User.updateOne({ _id: req.user.id }, { role: 'member' }, { session });

    await stripe.subscriptions.cancel(String(req.body.subscription));
  });
  await session.endSession();
  res.sendStatus(204);
}));

module.exports = router;
