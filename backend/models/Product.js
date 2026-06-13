const mongoose = require('mongoose');

// Yeh schema batata hai ki product mein kya-kya details hongi
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  icon: { type: String, required: true }
});

module.exports = mongoose.model('Product', productSchema);