const mongoose = require('mongoose');
const Event = require('./models/Event');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/echallan', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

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
        videoId: '/public/videos/Video-2025-11-26-at-17.42.28.mp4',
        plateImageId: '/public/images/uploaded_image_0_1764161991082.jpg',
        plateNumber: 'ABC 123',
        status: 'pending'
    },
    {
        videoId: '/public/videos/Video-2025-11-26-at-17.42.28-2.mp4',
        plateImageId: '/public/images/uploaded_image_1_1764161991082.jpg',
        plateNumber: 'XYZ 987',
        status: 'pending'
    }
];

const seedDB = async () => {
    await Event.deleteMany({});
    await Event.insertMany(seedEvents);
    console.log('Database Seeded!');
    mongoose.connection.close();
};

seedDB();
