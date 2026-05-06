import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, default: '' },
    category: { type: String, default: 'Main Course' },
    isVeg: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    cuisine: [{ type: String, required: true }],
    location: { type: String, required: true },
    rating: { type: Number, min: 0, max: 5, default: 4 },
    deliveryTime: { type: String, default: '30-40 min' },
    costForTwo: { type: Number, default: 500 },
    image: { type: String, default: '' },
    isOpen: { type: Boolean, default: true },
    foods: [foodSchema]
  },
  { timestamps: true }
);

export default mongoose.model('Restaurant', restaurantSchema);
