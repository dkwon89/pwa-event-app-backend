require('dotenv').config();
console.log("MongoDB URI:", process.env.MONGODB_URI);

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = 3001;

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Connected to MongoDB Atlas!"))
    .catch(err => console.error("Could not connect to MongoDB Atlas...", err));

// Define the Event schema
const eventSchema = new mongoose.Schema({
    eventId: String,
    participants: [String],
    media: [String]
});

// Create the Event model
const Event = mongoose.model('Event', eventSchema);

// Test route to check the database connection
app.get('/test-connection', async (req, res) => {
    try {
        const newEvent = new Event({
            eventId: 'test-event-1',
            participants: ['test-user'],
            media: ['http://example.com/image.jpg']
        });
        await newEvent.save();
        res.status(200).json({ message: 'Database connection successful and test event saved!' });
    } catch (error) {
        console.error('Database connection test failed:', error);
        res.status(500).json({ message: 'Database connection failed.', error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Backend server listening on port ${port}`);
});