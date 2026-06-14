require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 30000 
})
.then(() => console.log('Database connected successfully, my love! 🎉'))
.catch(err => console.error('Connection error:', err));

// Routes
app.get('/', (req, res) => {
    res.send('Your server is alive, my love!');
});

// Start the server only once!
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});