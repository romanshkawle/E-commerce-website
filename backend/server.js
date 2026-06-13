const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const app = express();

// Middleware: CORS ko sabse pehle rakhein
app.use(cors()); 

app.use(express.json());

// Database
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected!'))
  .catch((err) => console.log(err));

// Route
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.listen(5000, () => console.log('Server running on 5000'));