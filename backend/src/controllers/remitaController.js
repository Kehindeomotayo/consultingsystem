const axios = require('axios');
const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const User = require('../models/user');

const generateRemitaRef = (ref) => `MB-${ref}`;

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
          attributes: ['firstName', 'lastName', 'email', 'phone'],
        },
      ],
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    const remitaRef = generateRemitaRef(ref);
    const subscriber = subscription.subscriber;

    const payerName = `${subscriber?.firstName || 'User'} ${subscriber?.lastName || ''}`.trim();
    const payerEmail = subscriber?.email || 'test@example.com';
    const payerPhone = subscriber?.phone || '08000000000';

    // 💾 Create or reuse payment record
    const [payment, created] = await Payment.findOrCreate({
      where: { reference: ref },
      defaults: {
        subscriptionId: subscription.id,
        amount: subscription.amount,
        status: 'pending',
        gateway: 'remita',
      },
    });

    const payload = {
      serviceTypeId: process.env.REMITA_SERVICE_TYPE_ID,
      amount: subscription.amount,
      orderId: remitaRef,
      payerName,
      payerEmail,
      payerPhone,
      description: `Payment for ${subscription.planName} subscription`,
    };

    const response = await axios.post(
      'https://remitademo.net/remita/exapp/api/v1/send/api/echannelsvc/merchant/api/paymentinit',
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `remitaConsumerKey=${process.env.REMITA_PUBLIC_KEY},remitaConsumerToken=${process.env.REMITA_HASH}`,
        },
      }
    );

    const { statuscode, status, RRR } = response.data;

    if (statuscode !== '025') throw new Error(status || 'Remita init failed');

    const redirectUrl = `https://remitademo.net/remita/ecomm/finalize.reg?rrr=${RRR}`;
    return res.redirect(redirectUrl);
  } catch (err) {
    console.error('Remita Init Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Remita payment failed' });
  }
};

exports.verifyRemitaPayment = async (req, res, paymentRecord = null) => {
  const ref = req.query.ref || (paymentRecord && paymentRecord.reference);
  const remitaRef = `MB-${ref}`;

  try {
    const payment = paymentRecord || await Payment.findOne({ where: { reference: ref } });
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!payment || !subscription) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    const response = await axios.get(
      `https://remitademo.net/remita/ecomm/${remitaRef}/${process.env.REMITA_MERCHANT_ID}/orderstatus.reg`,
      {
        headers: {
          Authorization: `remitaConsumerKey=${process.env.REMITA_PUBLIC_KEY},remitaConsumerToken=${process.env.REMITA_HASH}`,
        },
      }
    );

    const { status, statuscode } = response.data;

    if (statuscode === '00' || status?.toLowerCase() === 'successful') {
      await payment.update({ status: 'successful' });
      await subscription.update({ status: 'active' });

      return res.status(200).json({ message: 'Remita payment verified', status });
    } else {
      await payment.update({ status: 'failed' });
      return res.status(400).json({ message: 'Remita payment failed or pending', status });
    }
  } catch (err) {
    console.error('Remita Verify Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Remita verification failed' });
  }
};
