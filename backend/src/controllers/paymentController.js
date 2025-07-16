const Payment = require('../models/Payment');
const { verifyPaypalPayment } = require('./paypalController');
const { verifyPaystackPayment } = require('./paystackController');
const { verifyFlutterwavePayment } = require('./flutterwaveController');
const { verifyRemitaPayment } = require('./remitaController');
const { verifyPagaPayment } = require('./pagaController');

exports.verifyPayment = async (req, res) => {
  const { ref } = req.query;

  try {
    const payment = await Payment.findOne({ where: { reference: ref } });

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found.' });
    }

    switch (payment.gateway) {
      case 'paypal':
        return verifyPaypalPayment(req, res, payment);
      case 'paystack':
        return verifyPaystackPayment(req, res, payment);
      case 'flutterwave':
        return verifyFlutterwavePayment(req, res, payment);
      case 'remita':
        return verifyRemitaPayment(req, res, payment);
      case 'paga':
        return verifyPagaPayment(req, res, payment);
      default:
        return res.status(400).json({ message: 'Unsupported payment gateway.' });
    }
  } catch (err) {
    console.error('Verification error:', err);
    return res.status(500).json({ message: 'Internal server error during verification.' });
  }
};
