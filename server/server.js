// Placeholder Node server (sample). Configure Razorpay or CRM as needed.
const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => res.send('AK BUSINESS GROW Server'));
app.listen(process.env.PORT || 5000, ()=> console.log('Server running'));