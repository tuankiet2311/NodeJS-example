const mongoose = require('mongoose');

async function connect() {
  try {
    await mongoose.connect('mongodb://localhost:27017/f8_education_dev');
    console.log('connect my mongodb');
  } catch (error) {
    console.log('connect fail my mongodb');
  }
}

module.exports = { connect };
