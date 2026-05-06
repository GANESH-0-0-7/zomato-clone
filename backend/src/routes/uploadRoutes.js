import express from 'express';
import { adminOnly, protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', protect, adminOnly, upload.single('image'), (req, res) => {
  res.status(201).json({ imageUrl: `/uploads/${req.file.filename}` });
});

export default router;
