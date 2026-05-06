import express from 'express';
import {
  addFood,
  createRestaurant,
  deleteFood,
  deleteRestaurant,
  getRestaurant,
  getRestaurants,
  updateFood,
  updateRestaurant
} from '../controllers/restaurantController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getRestaurants);
router.get('/:id', getRestaurant);
router.post('/', protect, adminOnly, createRestaurant);
router.put('/:id', protect, adminOnly, updateRestaurant);
router.delete('/:id', protect, adminOnly, deleteRestaurant);
router.post('/:id/foods', protect, adminOnly, addFood);
router.put('/:id/foods/:foodId', protect, adminOnly, updateFood);
router.delete('/:id/foods/:foodId', protect, adminOnly, deleteFood);

export default router;
