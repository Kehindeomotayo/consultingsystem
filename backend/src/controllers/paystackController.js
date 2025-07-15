const axios = require('axios');
const Subscription = require('../models/subscription');

exports.initializePayment = async (req, res) => {
  const { ref } = req.query;

  if (!ref) return res.status(400).json({ message: 'Missing reference' });

  try {
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      {
        email: subscription.email || 'placeholder@example.com',
        amount: subscription.amount * 100, // Paystack expects amount in kobo
        reference: ref,
        callback_url: `${process.env.CLIENT_URL}/payment/success?ref=${ref}`
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const { authorization_url } = response.data.data;
    res.redirect(authorization_url);
  } catch (error) {
    console.error('Paystack Init Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Paystack payment failed' });
  }
};
