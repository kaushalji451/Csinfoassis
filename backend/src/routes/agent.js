const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const Agent = require('../model/Agent');
const {authMiddleware} = require('../middleware/auth'); // optional JWT protection


const AgentRouter = express.Router();

// POST /agents → Add a new agent
AgentRouter.post('/', authMiddleware, async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        // Check if agent already exists
        const existingAgent = await Agent.findOne({ email });
        if (existingAgent) {
            return res.status(400).json({ message: 'Agent already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new agent
        const newAgent = new Agent({
            name,
            email,
            phone,
            password: hashedPassword
        });

        await newAgent.save();

        res.status(201).json({ message: 'Agent created successfully', agent: newAgent });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /agents → List all agents
AgentRouter.get('/', authMiddleware, async (req, res) => {
    try {
        const agents = await Agent.find().select('-password'); // exclude passwords
        res.status(200).json(agents);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = AgentRouter;
