const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../model/User');
const dotenv = require('dotenv');

dotenv.config();

const AuthRouter = express.Router();

/**
 * POST /api/auth/signup
 * body: { name, email, password, role }
 */
AuthRouter.post('/signup', async (req, res) => {
    
        console.log(req.body);
    try {
        const { username, email, password, role } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
        // check existing user
        const existing = await User.findOne({ email });
        if (existing) return res.status(409).json({ message: 'User already exists' });

        // hash password
        const saltRounds = 10;
        const hashed = await bcrypt.hash(password, saltRounds);

        const user = new User({ username, email, password: hashed, role: role || 'admin' });
        await user.save();

        // optionally return token immediately after signup
        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
        );

        return res.status(201).json({
            message: 'User created',
            user: { id: user._id, email: user.email, name: user.name, role: user.role },
            token
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
});

/**
 * POST /api/auth/login
 * body: { email, password }
 */
AuthRouter.post('/login', async (req, res) => {
    console.log(req.body);
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
        );

        return res.json({
            message: 'Login successful',
            user: { id: user._id, email: user.email, name: user.name, role: user.role },
            token
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
});

module.exports = AuthRouter;
