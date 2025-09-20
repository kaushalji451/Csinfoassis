const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const ProtectedRouter = express.Router();

ProtectedRouter.get('/me', authMiddleware, (req, res) => {
  res.json({ message: 'Protected data', user: req.user });
});

module.exports = ProtectedRouter;
