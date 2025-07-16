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
    const name = `${subscription.subscriber?.firstName || 'User'} ${subscription.subscriber?.lastName || ''}`.trim();

    const [payment, created] = await Payment.findOrCreate({
      where: { reference: ref },
      defaults: {
        subscriptionId: subscription.id,
        amount: subscription.amount,
        status: 'pending',
        gateway: 'flutterwave',
      },
    });

    const response = await axios.post(
      'https://api.flutterwave.com/v3/payments',
      {
        tx_ref: ref,
        amount: subscription.amount,
        currency: 'NGN',
        redirect_url: `${process.env.CLIENT_URL}/payment/success?ref=${ref}`,
        customer: {
          email,
          name,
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

    if (!link) {
      throw new Error('Flutterwave did not return a payment link.');
    }

    return res.redirect(link);
  } catch (error) {
    console.error('Flutterwave Init Error:', error.response?.data || error.message);
    return res.status(500).json({ message: 'Flutterwave payment failed' });
  }
};

exports.verifyFlutterwavePayment = async (req, res, paymentRecord = null) => {
  const ref = req.query.ref || (paymentRecord && paymentRecord.reference);

  try {
    const verifyResponse = await axios.get(
      `https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${ref}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
        },
      }
    );

    const data = verifyResponse.data.data;

    const payment = paymentRecord || await Payment.findOne({ where: { reference: ref } });
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!payment || !subscription) {
      return res.status(404).json({ message: 'Record not found' });
    }

    if (data.status === 'successful') {
      await payment.update({ status: 'successful' });
      await subscription.update({ status: 'active' });

      return res.status(200).json({ message: 'Payment verified', status: data.status });
    } else {
      await payment.update({ status: 'failed' });
      return res.status(400).json({ message: 'Payment not successful', status: data.status });
    }
  } catch (error) {
    console.error('Flutterwave Verify Error:', error.response?.data || error.message);
    return res.status(500).json({ message: 'Flutterwave verification failed' });
  }
};
