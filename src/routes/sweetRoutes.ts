import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorizeAdmin } from '../middleware/auth';
import { handleValidationErrors } from '../middleware/validation';
import {
  createSweet,
  getAllSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} from '../controllers/sweetController';

const router = Router();

// All routes require authentication
router.use(authenticate);

// CRUD operations
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('quantity').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  ],
  handleValidationErrors,
  createSweet
);

router.get('/', getAllSweets);
router.get('/search', searchSweets);

router.put(
  '/:id',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('category').optional().notEmpty().withMessage('Category cannot be empty'),
    body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('quantity').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  ],
  handleValidationErrors,
  updateSweet
);

router.delete('/:id', authorizeAdmin, deleteSweet);

// Inventory operations
router.post(
  '/:id/purchase',
  [body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')],
  handleValidationErrors,
  purchaseSweet
);

router.post(
  '/:id/restock',
  authorizeAdmin,
  [body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')],
  handleValidationErrors,
  restockSweet
);

export default router;

