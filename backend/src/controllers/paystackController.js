const axios = require('axios');
const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const User = require('../models/user');

exports.initializePayment = async (req, res) => {
  const { ref } = req.query;

  if (!ref) return res.status(400).json({ message: 'Missing reference' });

  try {
    const subscription = await Subscription.findOne({
      where: { reference: ref },
      include: [
        {
          model: User,
          as: 'subscriber',
          attributes: ['email', 'firstName', 'lastName'],
        },
      ],
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    const email = subscription.subscriber?.email || 'placeholder@example.com';

    const [payment, created] = await Payment.findOrCreate({
      where: { reference: ref },
      defaults: {
        subscriptionId: subscription.id,
        amount: subscription.amount,
        status: 'pending',
        gateway: 'paystack',
      },
    });

    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      {
        email,
        amount: subscription.amount * 100, // kobo
        reference: ref,
        callback_url: `${process.env.CLIENT_URL}/payment/success?ref=${ref}`,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const { authorization_url } = response.data.data;

    if (!authorization_url) {
      throw new Error('Missing Paystack authorization URL');
    }

    return res.redirect(authorization_url);
  } catch (error) {
    console.error('Paystack Init Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Paystack payment failed' });
  }
};


exports.verifyPaystackPayment = async (req, res, paymentRecord = null) => {
  const ref = req.query.ref || (paymentRecord && paymentRecord.reference);

  try {
    const verifyResponse = await axios.get(
      `https://api.paystack.co/transaction/verify/${ref}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const data = verifyResponse.data.data;

    const payment = paymentRecord || await Payment.findOne({ where: { reference: ref } });
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!payment || !subscription) {
      return res.status(404).json({ message: 'Record not found' });
    }

    if (data.status === 'success') {
      await payment.update({ status: 'successful' });
      await subscription.update({ status: 'active' });

      return res.status(200).json({ message: 'Payment verified', status: data.status });
    } else {
      await payment.update({ status: 'failed' });
      return res.status(400).json({ message: 'Payment not successful', status: data.status });
    }
  } catch (error) {
    console.error('Paystack Verify Error:', error.response?.data || error.message);
    return res.status(500).json({ message: 'Paystack verification failed' });
  }
};
