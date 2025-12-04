require('dotenv').config();
const mongoose = require('mongoose');
const Account = require('./models/Account');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/bankdb';
mongoose.connect(MONGO).then(()=> seed()).catch(e=> console.error(e));

async function seed() {
  await Account.deleteMany({});
  const accounts = [
    {
      accountNumber: '889273',
      owner: 'Sacha Rubinstein',
      balance: 500,
      operations: [
        { type: 'deposit', amount: 500, note: 'Initial deposit', date: new Date() }
      ]
    },
    {
      accountNumber: '123456',
      owner: 'Chaya Cohen',
      balance: 200,
      operations: [
        { type: 'deposit', amount: 200, note: 'Seed', date: new Date() }
      ]
    }
  ];
  await Account.insertMany(accounts);
  console.log('Seed finished');
  process.exit();
}
