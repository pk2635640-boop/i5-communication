const express = require('express');
const Razorpay = require('razorpay');
const router = express.Router();

const razorpay = new Razorpay({
  key_id: 'YOUR_KEY_ID',
  key_secret: 'YOUR_KEY_SECRET'
});

router.post('/create-order', async (req, res) => {
  const { amount } = req.body; // in paise

  try {
    const options = {
      amount: amount,
      currency: 'INR',
      receipt: `receipt_order_${Math.floor(Math.random() * 10000)}`
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

module.exports = router;
