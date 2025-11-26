
const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const MockEvent = require('../models/MockEvent');
const mongoose = require('mongoose');

const getModel = () => {
    return mongoose.connection.readyState === 1 ? Event : MockEvent;
};

// Get next pending event
router.get('/events/next', async (req, res) => {
    try {
        const CurrentEvent = getModel();
        // Get a random pending event
        const count = await CurrentEvent.countDocuments({ status: 'pending' });
        if (count === 0) {
            return res.status(404).json({ message: 'No pending events found' });
        }
        const random = Math.floor(Math.random() * count);
        // Note: MockEvent.findOne returns an object with .skip(), consistent with Mongoose
        const event = await CurrentEvent.findOne({ status: 'pending' }).skip(random);
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Submit decision
router.post('/events/:id/decision', async (req, res) => {
    try {
        const CurrentEvent = getModel();
        const { status, rejectionReason, annotatedBy } = req.body;
        const event = await CurrentEvent.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        event.status = status;
        if (rejectionReason) event.rejectionReason = rejectionReason;
        event.annotatedBy = annotatedBy || 'anonymous';
        event.annotatedAt = new Date();

        await event.save();
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Mock DMV Lookup
router.post('/dmv/lookup', (req, res) => {
    const { plateNumber } = req.body;

    // Mock data generation based on plate number
    // In a real app, this would query a DMV database
    const makes = ['Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan'];
    const models = ['Camry', 'Civic', 'F-150', 'Malibu', 'Altima'];
    const colors = ['Silver', 'Black', 'White', 'Blue', 'Red'];

    // Use plate number to deterministically pick details (so it's consistent for the same plate)
    const hash = plateNumber.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const make = makes[hash % makes.length];
    const model = models[hash % models.length];
    const color = colors[hash % colors.length];

    res.json({
        plateNumber,
        make,
        model,
        color
    });
});

// Mock Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Simple mock auth
    if (username === 'admin' && password === 'admin') {
        res.json({ token: 'mock-token', user: { username: 'admin' } });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

module.exports = router;
