// const express = require('express');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const router = express.Router();

// const SECRET_KEY = 'your_jwt_secret';

// // For demo, store users in-memory
// const users = [];

// // Signup
// router.post('/signup', async (req, res) => {
//   const { name, email, password } = req.body;

//   if (users.find(u => u.email === email)) {
//     return res.status(400).json({ message: 'Email already registered' });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);
//   users.push({ name, email, password: hashedPassword });
//   res.json({ message: 'Signup successful' });
// });

// // Login
// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   const user = users.find(u => u.email === email);

//   if (!user) return res.status(400).json({ message: 'User not found' });

//   const validPassword = await bcrypt.compare(password, user.password);
//   if (!validPassword) return res.status(400).json({ message: 'Invalid password' });

//   const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });
//   res.json({ token, name: user.name });
// });

// module.exports = router;



const express = require('express');
const bcrypt = require('bcryptjs');   // Using bcryptjs for compatibility
const jwt = require('jsonwebtoken');

const router = express.Router();
const SECRET_KEY = 'Pkn123';

// In-memory user storage (for demo)
const users = [];

// -------------------- SIGNUP --------------------
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    users.push({ name, email, password: hashedPassword });

    res.json({ message: 'Signup successful' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Server error, please try again later' });
  }
});

// -------------------- LOGIN --------------------
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    // Generate JWT
    const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });

    res.json({ token, name: user.name });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error, please try again later' });
  }
});

module.exports = router;
