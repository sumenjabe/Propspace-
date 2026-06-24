import express from 'express';
import {
  createProperty,
  getProperties,
  getMyProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} from '../controllers/propertyController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes for feed and single view
router.route('/')
  .get(getProperties)
  .post(protect, createProperty);

// Protected route for author's own listings
router.get('/my-listings', protect, getMyProperties);

// Specific property operations
router.route('/:id')
  .get(getPropertyById)
  .put(protect, updateProperty)
  .delete(protect, deleteProperty);

export default router;
