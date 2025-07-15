const Subscription = require('../models/subscription');
const axios = require('axios');
const qs = require('qs');

exports.initializePayment = async (req, res) => {
  const { ref } = req.query;

  if (!ref) return res.status(400).json({ message: 'Missing subscription reference' });

  try {
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    // Prepare Paga payment request
    const pagaPayload = {
      merchantUserId: process.env.PAGA_MERCHANT_USER_ID,
      referenceNumber: ref,
      amount: subscription.amount,
      currency: 'NGN',
      callbackUrl: `${process.env.BASE_URL}/payment/paga/verify?ref=${ref}`,
      redirectUrl: `${process.env.BASE_URL}/dashboard/patient/subscription`,
      description: `Payment for ${subscription.planName}`,
    };

    if (subscription.name) pagaPayload.customerName = subscription.name;
    if (subscription.email) pagaPayload.customerEmail = subscription.email;

    const response = await axios.post(
      'https://mypaga.com/paga-webservices/business-rest/secure/initializePayment',
      qs.stringify(pagaPayload),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Bearer ${process.env.PAGA_API_KEY}`,
        },
      }
    );

    if (!response.data || !response.data.redirectUrl) {
      throw new Error('Failed to get Paga payment URL');
    }

    return res.redirect(response.data.redirectUrl);
  } catch (err) {
    console.error('Paga Init Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Paga payment failed' });
  }
};
