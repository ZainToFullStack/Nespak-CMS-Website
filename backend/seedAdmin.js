require('./src/config/env');
const mongoose = require('mongoose');
const Admin = require('./src/models/admin.model');
const { env } = require('./src/config/env');

const seedAdmin = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const adminExists = await Admin.findOne({ email: 'admin@nespak.com' });
    
    if (adminExists) {
      console.log('⚠️ Admin already exists. Skipping creation.');
      process.exit(0);
    }

    await Admin.create({
      name: 'NESPAK Administrator',
      email: 'admin@nespak.com',
      password: 'admin123',
    });

    console.log('✅ Admin created successfully!');
    console.log('📧 Email: admin@nespak.com');
    console.log('🔑 Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();