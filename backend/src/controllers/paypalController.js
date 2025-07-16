const Subscription = require('../models/Subscription');
const { v4: uuidv4 } = require('uuid');
const paypal = require('@paypal/checkout-server-sdk');
const Payment = require('../models/Payment');

// PayPal environment setup
const environment = new paypal.core.SandboxEnvironment(
  process.env.PAYPAL_CLIENT_ID,
  process.env.PAYPAL_CLIENT_SECRET
);
const client = new paypal.core.PayPalHttpClient(environment);

exports.initializePayment = async (req, res) => {
  const { ref } = req.query;

  try {
    const subscription = await Subscription.findOne({ where: { reference: ref } });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found.' });
    }

    const [payment, created] = await Payment.findOrCreate({
      where: { reference: ref },
      defaults: {
        subscriptionId: subscription.id,
        amount: subscription.amount,
        status: 'pending',
        gateway: 'paypal',
      },
    });


    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: ref,
          amount: {
            currency_code: "USD",
            value: (subscription.amount / 100).toFixed(2),
          },
        },
      ],
      application_context: {
        return_url: `${process.env.CLIENT_URL}/payment/success?ref=${ref}`,
        cancel_url: `${process.env.CLIENT_URL}/payment/cancel?ref=${ref}`,
      },
    });

    const order = await client.execute(request);
    const approvalUrl = order.result.links.find(link => link.rel === 'approve').href;

    res.redirect(approvalUrl);
  } catch (err) {
    console.error('PayPal init error:', err);
    res.status(500).json({ message: 'PayPal payment failed.' });
  }
};

exports.verifyPaypalPayment = async (req, res) => {
  const { ref } = req.query;

  try {
    const subscription = await Subscription.findOne({ where: { reference: ref } });
    const payment = await Payment.findOne({ where: { reference: ref } });

    if (!subscription || !payment) {
      return res.status(404).json({ message: 'Record not found.' });
    }

    const orderDetails = await client.execute(
      new paypal.orders.OrdersCaptureRequest(ref)
    );

    const status = orderDetails.result.status;

    if (status === 'COMPLETED') {
      await subscription.update({ status: 'active' });
      await payment.update({ status: 'successful' });

      return res.status(200).json({ message: 'Payment verified', status });
    } else {
      await payment.update({ status: 'failed' });
      return res.status(400).json({ message: 'Payment not successful', status });
    }
  } catch (err) {
    console.error('Verification error:', err);
    res.status(500).json({ message: 'Verification failed' });
  }
};
