// const express = require('express');
// const cors = require('cors');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // for demo, store users in memory (later use DB)
// const users = [];

// // secret for JWT
// const SECRET_KEY = 'your_jwt_secret';

// // Signup
// app.post('/signup', async (req, res) => {
//   const { name, email, password } = req.body;

//   // check if user exists
//   if (users.find(u => u.email === email)) {
//     return res.status(400).json({ message: 'Email already registered' });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);
//   users.push({ name, email, password: hashedPassword });

//   res.json({ message: 'Signup successful' });
// });

// // Login
// app.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   const user = users.find(u => u.email === email);

//   if (!user) return res.status(400).json({ message: 'User not found' });

//   const validPassword = await bcrypt.compare(password, user.password);
//   if (!validPassword) return res.status(400).json({ message: 'Invalid password' });

//   const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });
//   res.json({ token, name: user.name });
// });

// app.listen(5000, () => console.log('Server running on port 5000'));



const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
const paymentRoutes = require('./routes/payment');
const quotesRoutes = require('./routes/quotes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes

app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/quotes', quotesRoutes);

app.listen(5000, () => console.log('Backend running on port 5000'));
