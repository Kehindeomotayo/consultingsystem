const axios = require('axios');
const Subscription = require('../models/Subscription');


const generateRemitaRef = (ref) => `MB-${ref}`;

exports.initializePayment = async (req, res) => {
  const { ref } = req.query;

  if (!ref) return res.status(400).json({ message: 'Missing subscription reference' });

  try {
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    const remitaRef = generateRemitaRef(ref);

    const payload = {
      serviceTypeId: process.env.REMITA_SERVICE_TYPE_ID,
      amount: subscription.amount,
      orderId: remitaRef,
      payerName: subscription.name || 'MedBridgeAfrik User',
      payerEmail: subscription.email || 'test@example.com',
      payerPhone: subscription.phone || '08000000000',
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

    const { statuscode, status, RRr } = response.data;

    if (statuscode !== '025') throw new Error(status);

    const redirectUrl = `https://remitademo.net/remita/ecomm/finalize.reg?rrr=${RRr}`;

    return res.redirect(redirectUrl);
  } catch (err) {
    console.error('Remita Init Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Remita payment failed' });
  }
};
