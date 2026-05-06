import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  const { items, deliveryAddress, phone, paymentMethod = 'cod' } = req.body;

  if (!items?.length) return res.status(400).json({ message: 'Order must include at least one item' });
  if (!deliveryAddress || !phone) return res.status(400).json({ message: 'Delivery address and phone are required' });

  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const deliveryFee = subtotal > 499 ? 0 : 39;

  const order = await Order.create({
    user: req.user._id,
    items,
    deliveryAddress,
    phone,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    paymentMethod
  });

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getAllOrders = async (_req, res) => {
  const orders = await Order.find().populate('user', 'name email phone').sort({ createdAt: -1 });
  res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );

  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};
