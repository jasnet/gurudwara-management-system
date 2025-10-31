const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const Event = require('./models/Event');
const Contact = require('./models/Contact');
const Admin = require('./models/Admin');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gurudwara_management';

const sampleEvents = [
  {
    title: 'Weekly Kirtan Session',
    description: 'Join us for our weekly kirtan session with beautiful hymns and spiritual songs. Everyone is welcome to participate and find peace through divine music.',
    date: new Date('2024-07-10'),
    time: '7:00 PM',
    location: 'Main Hall, Gurudwara Sahib',
    category: 'Kirtan',
    organizer: 'Giani Harpreet Singh',
    maxParticipants: 200,
    isActive: true
  },
  {
    title: 'Community Langar Service',
    description: 'Help prepare and serve free meals to the community. Volunteers needed for cooking, serving, and cleanup. A great way to practice seva (selfless service).',
    date: new Date('2024-07-12'),
    time: '11:00 AM',
    location: 'Langar Hall',
    category: 'Langar',
    organizer: 'Bibi Manjit Kaur',
    maxParticipants: 50,
    isActive: true
  },
  {
    title: 'Guru Nanak Jayanti Celebration',
    description: 'Celebrate the birth anniversary of Guru Nanak Dev Ji with special prayers, kirtan, and community feast. Join us for this auspicious occasion.',
    date: new Date('2024-11-15'),
    time: '6:00 AM',
    location: 'Gurudwara Complex',
    category: 'Festival',
    organizer: 'Gurudwara Committee',
    maxParticipants: 500,
    isActive: true
  },
  {
    title: 'Punjabi Language Classes',
    description: 'Learn to read, write, and speak Punjabi. Classes for all age groups from beginners to advanced. Help preserve our beautiful language and culture.',
    date: new Date('2024-07-15'),
    time: '10:00 AM',
    location: 'Education Room',
    category: 'Educational',
    organizer: 'Teacher Jasbir Singh',
    maxParticipants: 30,
    isActive: true
  },
  {
    title: 'Youth Group Meeting',
    description: 'Monthly meeting for young sikhs to discuss community service projects, plan events, and strengthen their connection to Sikh values.',
    date: new Date('2024-07-20'),
    time: '2:00 PM',
    location: 'Youth Center',
    category: 'Other',
    organizer: 'Youth Committee',
    maxParticipants: 40,
    isActive: true
  }
];

const sampleContacts = [
  {
    name: 'Rajdeep Singh',
    email: 'rajdeep@example.com',
    phone: '(555) 123-4567',
    subject: 'Wedding Ceremony Booking',
    message: 'Hello, I would like to book the Gurudwara for my wedding ceremony in December. Could you please provide me with the available dates and requirements?',
    isRead: false
  },
  {
    name: 'Simran Kaur',
    email: 'simran.kaur@example.com',
    phone: '(555) 987-6543',
    subject: 'Volunteer Opportunity',
    message: 'I am interested in volunteering for the langar service. Please let me know what days and times you need help, and if there are any training requirements.',
    isRead: false
  },
  {
    name: 'Amritpal Singh',
    email: 'amrit.pal@example.com',
    phone: '(555) 456-7890',
    subject: 'Donation Inquiry',
    message: 'I would like to make a donation to support the Gurudwara activities. Could you please guide me on the different ways I can contribute?',
    isRead: true
  }
];

const sampleAdmin = {
  username: 'admin',
  email: 'admin@gurudwara.org',
  password: 'admin123',
  role: 'admin'
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await Event.deleteMany({});
    await Contact.deleteMany({});
    await Admin.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample events
    await Event.insertMany(sampleEvents);
    console.log('Sample events inserted');

    // Insert sample contacts
    await Contact.insertMany(sampleContacts);
    console.log('Sample contacts inserted');

    // Insert sample admin
    const admin = new Admin(sampleAdmin);
    await admin.save();
    console.log('Sample admin inserted');

    console.log('\\n✅ Database seeded successfully!');
    console.log('\\n📋 Sample Data Inserted:');
    console.log(`   - ${sampleEvents.length} Events`);
    console.log(`   - ${sampleContacts.length} Contact Messages`);
    console.log(`   - 1 Admin User`);
    console.log('\\n🔐 Admin Login Credentials:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('\\n🌐 You can now start the application!');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedDatabase();
