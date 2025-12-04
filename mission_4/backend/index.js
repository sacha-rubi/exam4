require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

const Account = require('./models/Account');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/bankdb';
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err=> console.error('MongoDB connect error', err));

app.get('/api/accounts', async (req, res) => {
  try {
    const accounts = await Account.find().sort({ accountNumber: 1 });
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/accounts/:accountNumber', async (req, res) => {
  try {
    const acc = await Account.findOne({ accountNumber: req.params.accountNumber });
    if (!acc) return res.status(404).json({ message: 'Account not found' });
    res.json(acc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/accounts', async (req, res) => {
  try {
    const { accountNumber, owner } = req.body;
    if (!accountNumber) return res.status(400).json({ message: 'accountNumber required' });
    const acc = new Account({ accountNumber, owner });
    await acc.save();
    res.status(201).json(acc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/accounts/:accountNumber/operations', async (req, res) => {
  try {
    const { type, amount, note, date } = req.body;
    const acc = await Account.findOne({ accountNumber: req.params.accountNumber });
    if (!acc) return res.status(404).json({ message: 'Account not found' });

    const allowed = ['deposit','withdrawal','loan'];
    if (!allowed.includes(type)) return res.status(400).json({ message: 'Invalid operation type' });
    if (typeof amount !== 'number' || amount <= 0) return res.status(400).json({ message: 'Invalid amount' });

    const op = {
      type,
      amount,
      note: note || '',
      date: date ? new Date(date) : new Date()
    };

    acc.operations.push(op);

    if (type === 'deposit') acc.balance += amount;
    if (type === 'withdrawal') acc.balance -= amount;
    if (type === 'loan') {
      acc.balance += 0;
      acc.loans.push({ amount, date: op.date, note: op.note });
    }

    await acc.save();
    res.status(201).json(op);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/accounts/:accountNumber/operations', async (req, res) => {
  try {
    const acc = await Account.findOne({ accountNumber: req.params.accountNumber });
    if (!acc) return res.status(404).json({ message: 'Account not found' });
    res.json(acc.operations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
