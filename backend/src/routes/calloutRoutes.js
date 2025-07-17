const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const consultationController = require('../controllers/consultationController');

// Send a callout (either doctor or patient)
router.post('/:consultationId/callout', protect, consultationController.sendCallout);

// Get callout details for a consultation
router.get('/:consultationId/callout', protect, consultationController.getCallout);

// Respond to a callout (accept/decline) — only the recipient
router.patch('/:consultationId/callout/status', protect, consultationController.respondToCallout);

// Send a standalone doctor callout request
router.post('/standalone', protect, consultationController.sendStandaloneCallout);

// GET standalone callouts for logged-in user
router.get('/standalone', protect, consultationController.getUserStandaloneCallouts);

// GET standalone callouts pending for doctor to pick
router.get('/standalone/pending', protect, consultationController.getPendingStandaloneCallouts);

// Respond to a standalone callout (accept/reject)
router.patch('/standalone/respond/:calloutId', protect, consultationController.respondToStandaloneCallout);

module.exports = router;
