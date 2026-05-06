import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { restaurants } from './data/restaurants.js';
import Restaurant from './models/Restaurant.js';
import User from './models/User.js';

dotenv.config();

const seed = async () => {
  await connectDB();
  await Promise.all([Restaurant.deleteMany({}), User.deleteMany({})]);

  await Restaurant.insertMany(restaurants);
  await User.create([
    {
      name: 'Admin User',
      email: 'admin@zomato.local',
      password: 'Admin@123',
      role: 'admin',
      phone: '9999999999',
      address: 'Operations desk'
    },
    {
      name: 'Demo Customer',
      email: 'customer@zomato.local',
      password: 'Customer@123',
      role: 'customer',
      phone: '8888888888',
      address: '221 Food Street, Bengaluru'
    }
  ]);

  console.log('Sample restaurants and demo users seeded');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
