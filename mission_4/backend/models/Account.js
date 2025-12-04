const mongoose = require('mongoose');

const OperationSchema = new mongoose.Schema({
  type: { type: String, enum: ['deposit','withdrawal','loan'], required: true },
  amount: { type: Number, required: true },
  note: { type: String, default: '' },
  date: { type: Date, default: Date.now }
});

const LoanSchema = new mongoose.Schema({
  amount: Number,
  date: Date,
  note: String
});

const AccountSchema = new mongoose.Schema({
  accountNumber: { type: String, required: true, unique: true },
  owner: { type: String, default: 'Unknown' },
  balance: { type: Number, default: 0 },
  operations: [OperationSchema],
  loans: [LoanSchema]
});

module.exports = mongoose.model('Account', AccountSchema);
