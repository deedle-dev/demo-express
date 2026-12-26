const User = require('../models/user');

async function everyReader() {
  return User.find().select('name email role').limit(500).lean();
}

async function setRole(id, role) {
  await User.updateOne({ _id: id }, { $set: { role } });
}

module.exports = { everyReader, setRole };
