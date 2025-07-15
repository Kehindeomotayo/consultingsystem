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
      'https://api.flutterwave.com/v3/payments',
      {
        tx_ref: ref,
        amount: subscription.amount,
        currency: 'NGN',
        redirect_url: `${process.env.CLIENT_URL}/payment/success?ref=${ref}`,
        customer: {
          email: subscription.email || 'placeholder@example.com',
        },
        customizations: {
          title: 'MedBridgeAfrik Subscription',
          description: `Payment for ${subscription.planName} plan`,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const { link } = response.data.data;
    res.redirect(link);
  } catch (error) {
    console.error('Flutterwave Init Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Flutterwave payment failed' });
  }
};
