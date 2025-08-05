const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const productsRoute = require('./routes/product');

const app = express();
const PORT = 5100;

const MONGO_URI = 'mongodb://localhost:27017/productsDB';

app.use(cors());
app.use(express.json());
app.use('/api/products', productsRoute);

// Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error(err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));