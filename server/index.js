require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/public', express.static('public')); // Serve static files

// Connect to MongoDB
const MockEvent = require('./models/MockEvent');
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/echallan', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000 // Timeout after 5s instead of 30s
})
    .then(() => console.log('MongoDB Connected'))
    .catch(err => {
        console.log('MongoDB Connection Failed. Switching to In-Memory Database.');
        // Seed Mock Data
        const seedEvents = [
            {
                videoId: '/public/videos/Video-2025-11-26-at-17.42.28.mp4',
                plateImageId: '/public/images/uploaded_image_0_1764161991082.jpg',
                plateNumber: '777777',
                status: 'pending'
            },
            {
                videoId: '/public/videos/Video-2025-11-26-at-17.42.28-2.mp4',
                plateImageId: '/public/images/uploaded_image_1_1764161991082.jpg',
                plateNumber: 'GGG GGG',
                status: 'pending'
            },
            {
                videoId: '/public/videos/Video-2025-11-26-at-17.42.28-3.mp4',
                plateImageId: '/public/images/uploaded_image_2_1764161991082.jpg',
                plateNumber: '3A 73 69',
                status: 'pending'
            },
            {
                videoId: '/public/videos/Video-2025-11-26-at-17.42.28-3.mp4',
                plateImageId: '/public/images/uploaded_image_0_1764161991082.jpg',
                plateNumber: 'ABC 123',
                status: 'pending'
            },
            {
                videoId: '/public/videos/Video-2025-11-26-at-17.42.28.mp4',
                plateImageId: '/public/images/uploaded_image_1_1764161991082.jpg',
                plateNumber: 'XYZ 987',
                status: 'pending'
            }
        ];
        MockEvent.insertMany(seedEvents);
    });

// Routes
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
    res.send('Traffic Annotation Tool API');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
