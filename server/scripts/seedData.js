const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

// Dummy user data
// Demo credentials: Use any of the emails below with password 'password123'
const dummyUsers = [
  {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    password: 'password123',
    location: 'San Francisco, CA',
    skillsOffered: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    skillsWanted: ['Photography', 'Spanish'],
    availability: 'weekdays',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'Maria Garcia',
    email: 'maria.garcia@example.com',
    password: 'password123',
    location: 'New York, NY',
    skillsOffered: ['Photography', 'Adobe Photoshop', 'Lightroom'],
    skillsWanted: ['Web Development', 'UI/UX Design'],
    availability: 'evenings',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'David Chen',
    email: 'david.chen@example.com',
    password: 'password123',
    location: 'Seattle, WA',
    skillsOffered: ['Python', 'Data Science', 'Machine Learning'],
    skillsWanted: ['Cooking', 'Guitar'],
    availability: 'weekends',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'Sarah Williams',
    email: 'sarah.williams@example.com',
    password: 'password123',
    location: 'Austin, TX',
    skillsOffered: ['Cooking', 'Baking', 'Nutrition'],
    skillsWanted: ['Yoga', 'Meditation'],
    availability: 'anytime',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    password: 'password123',
    location: 'Chicago, IL',
    skillsOffered: ['Guitar', 'Piano', 'Music Theory'],
    skillsWanted: ['Fitness Training', 'Nutrition'],
    availability: 'evenings',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'Emma Thompson',
    email: 'emma.thompson@example.com',
    password: 'password123',
    location: 'Boston, MA',
    skillsOffered: ['Fitness Training', 'Yoga', 'Pilates'],
    skillsWanted: ['Data Science', 'Python'],
    availability: 'weekdays',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'Michael Brown',
    email: 'michael.brown@example.com',
    password: 'password123',
    location: 'Denver, CO',
    skillsOffered: ['UI/UX Design', 'Figma', 'Adobe XD'],
    skillsWanted: ['Digital Marketing', 'SEO'],
    availability: 'anytime',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'Olivia Davis',
    email: 'olivia.davis@example.com',
    password: 'password123',
    location: 'Portland, OR',
    skillsOffered: ['Digital Marketing', 'SEO', 'Content Writing'],
    skillsWanted: ['UI/UX Design', 'Figma'],
    availability: 'weekends',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'William Taylor',
    email: 'william.taylor@example.com',
    password: 'password123',
    location: 'Miami, FL',
    skillsOffered: ['Spanish', 'French', 'Language Teaching'],
    skillsWanted: ['Web Development', 'JavaScript'],
    availability: 'evenings',
    isPublic: true,
    profilePhoto: ''
  },
  {
    name: 'Sophia Martinez',
    email: 'sophia.martinez@example.com',
    password: 'password123',
    location: 'Los Angeles, CA',
    skillsOffered: ['Videography', 'Video Editing', 'Drone Operation'],
    skillsWanted: ['Photography', 'Lightroom'],
    availability: 'anytime',
    isPublic: true,
    profilePhoto: ''
  }
];

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/skillswap');
    console.log('Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Insert dummy users
    for (const userData of dummyUsers) {
      const user = new User(userData);
      await user.save();
    }

    console.log('Dummy users added successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();