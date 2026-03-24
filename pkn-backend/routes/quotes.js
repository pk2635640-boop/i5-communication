const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'your_jwt_secret';

// Demo quotes
const quotes = [
  { id: 1, text: 'PKN Quote 1' },
  { id: 2, text: 'PKN Quote 2' },
];

// Middleware to check JWT
function authMiddleware(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    jwt.verify(token, SECRET_KEY);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Get quotes
router.get('/', authMiddleware, (req, res) => {
  res.json(quotes);
});

module.exports = router;
