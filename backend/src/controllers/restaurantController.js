import Restaurant from '../models/Restaurant.js';

export const getRestaurants = async (req, res) => {
  const { search = '', cuisine = '' } = req.query;
  const filter = {};

  if (search) filter.name = { $regex: search, $options: 'i' };
  if (cuisine) filter.cuisine = { $regex: cuisine, $options: 'i' };

  const restaurants = await Restaurant.find(filter).sort({ rating: -1, createdAt: -1 });
  res.json(restaurants);
};

export const getRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(restaurant);
};

export const createRestaurant = async (req, res) => {
  const restaurant = await Restaurant.create(req.body);
  res.status(201).json(restaurant);
};

export const updateRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(restaurant);
};

export const deleteRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json({ message: 'Restaurant deleted' });
};

export const addFood = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

  restaurant.foods.push(req.body);
  await restaurant.save();
  res.status(201).json(restaurant);
};

export const updateFood = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

  const food = restaurant.foods.id(req.params.foodId);
  if (!food) return res.status(404).json({ message: 'Food not found' });

  food.set(req.body);
  await restaurant.save();
  res.json(restaurant);
};

export const deleteFood = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });

  const food = restaurant.foods.id(req.params.foodId);
  if (!food) return res.status(404).json({ message: 'Food not found' });

  food.deleteOne();
  await restaurant.save();
  res.json(restaurant);
};
