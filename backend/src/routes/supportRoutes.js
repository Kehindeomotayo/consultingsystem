const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const SupportTicket = require('../models/supportTicket');
const Message = require('../models/message');
const Consultation = require('../models/consultation');
const { user } = require('@heroui/react');

router.get('/my-tickets', protect, async (req, res) => {
    try {
        const tickets = await SupportTicket.findAll({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(tickets);
    } catch (error) {
        console.error('Error fetching support tickets:', error);
        res.status(500).json({ error: 'Failed to fetch support tickets' });
    }
})

router.get('/tickets', protect, async (req, res) => {
    try {
        const tickets = await SupportTicket.findAll({
            include: [
                {
                    association: 'user',
                    attributes: ['id', 'firstName', 'email']
                },
                {
                    association: 'agent',
                    attributes: ['id', 'firstName', 'email']
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(tickets);
    } catch (error) {
        console.error('Error fetching support tickets:', error);
        res.status(500).json({ error: 'Failed to fetch support tickets' });
    }
});

router.get('/tickets/:id', protect, async (req, res) => {
    try {

        const ticket = await SupportTicket.findOne({
            where: { id: req.params.id }
        });
        if (!ticket) {
            return res.status(404).json({ error: 'Ticket not found' });
        }
        res.json(ticket);
    } catch (error) {
        console.error('Error fetching support ticket:', error);
        res.status(500).json({ error: 'Failed to fetch support ticket' });
    }
});

router.post('/tickets/:id/accept', protect, async (req, res) => {
    console.log('Accepting support ticket');
    console.log('Request body:', req.body);
    const { id } = req.params;
    const { agentId } = await req.body;
    try {
        const ticket = await SupportTicket.findByPk(id);
        if (!ticket) {
            return res.status(404).json({ error: 'Ticket not found' });
        }

        // Check if the ticket is already accepted
        if (ticket.status === 'assigned') {
            return res.status(400).json({ error: 'Ticket already accepted' });
        }

        const updatedTicket = await ticket.update({
            agentId,
            status: 'assigned',
            assignedAt: new Date()
        });

        res.status(200).json(updatedTicket);
    } catch (error) {
        console.error('Error accepting support ticket:', error);
        res.status(500).json({ error: 'Failed to accept support ticket' });
    }
});

router.get('/tickets/:id/messages', protect, async (req, res) => {
    const { id } = req.params;
    try {
        const ticket = await SupportTicket.findByPk(id);

        const messages = await Message.findAll({
            where: { consultationId: ticket.consultationId },
            order: [['createdAt', 'ASC']]
        });

        // if (!messages.length) {
        //     return res.status(200).json({ message: 'No messages found for this ticket' });
        // }

        res.json(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
});

router.post('/tickets/:id/messages', protect, async (req, res) => {
    const { id } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
        return res.status(400).json({ error: 'Message content is required' });
    }

    try {
        const consultation = await Consultation.findOne({
            where: { supportTicketId: id }
        });

        // Create new message
        const newMessage = {
            content,
            senderId: req.user.id,
            consultationId: consultation ? consultation.id : null,
            createdAt: new Date()
        };

        const message = await Message.create(newMessage);
        res.status(201).json(message);
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

module.exports = router;