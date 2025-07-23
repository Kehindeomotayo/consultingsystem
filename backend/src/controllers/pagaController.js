const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const axios = require('axios');
const qs = require('qs');
const User = require('../models/user');

exports.initializePayment = async (req, res) => {
  const { ref } = req.query;

  if (!ref) return res.status(400).json({ message: 'Missing subscription reference' });

  try {
    const subscription = await Subscription.findOne({
      where: { reference: ref },
      include: [
        {
          model: User,
          as: 'subscriber',
          attributes: ['firstName', 'lastName', 'email'],
        },
      ],
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    const name = `${subscription.subscriber?.firstName || 'User'} ${subscription.subscriber?.lastName || ''}`.trim();
    const email = subscription.subscriber?.email || 'placeholder@example.com';

    const [payment, created] = await Payment.findOrCreate({
      where: { reference: ref },
      defaults: {
        subscriptionId: subscription.id,
        amount: subscription.amount,
        status: 'pending',
        gateway: 'paga',
      },
    });

    const pagaPayload = {
      merchantUserId: process.env.PAGA_MERCHANT_USER_ID,
      referenceNumber: ref,
      amount: subscription.amount,
      currency: 'NGN',
      callbackUrl: `${process.env.BASE_URL}/payment/paga/verify?ref=${ref}`,
      redirectUrl: `${process.env.CLIENT_URL}/payment/success?ref=${ref}`,
      description: `Payment for ${subscription.planName}`,
      customerName: name,
      customerEmail: email,
    };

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

exports.verifyPagaPayment = async (req, res, paymentRecord = null) => {
  const ref = req.query.ref || (paymentRecord && paymentRecord.reference);

  try {
    const payment = paymentRecord || await Payment.findOne({ where: { reference: ref } });
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!payment || !subscription) {
      return res.status(404).json({ message: 'Record not found' });
    }

    const verifyPayload = {
      referenceNumber: ref,
      merchantUserId: process.env.PAGA_MERCHANT_USER_ID,
    };

    const response = await axios.post(
      'https://mypaga.com/paga-webservices/business-rest/secure/getPaymentStatus',
      qs.stringify(verifyPayload),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Bearer ${process.env.PAGA_API_KEY}`,
        },
      }
    );

    const { responseCode, paymentStatus } = response.data;

    if (responseCode === '00' && paymentStatus === 'SUCCESS') {
      await payment.update({ status: 'successful' });
      await subscription.update({ status: 'active' });

      return res.status(200).json({ message: 'Paga payment verified', status: paymentStatus });
    } else {
      await payment.update({ status: 'failed' });
      return res.status(400).json({ message: 'Paga payment not successful', status: paymentStatus });
    }
  } catch (err) {
    console.error('Paga Verify Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Paga verification failed' });
  }
};
