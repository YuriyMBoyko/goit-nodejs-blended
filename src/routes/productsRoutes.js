import { Router } from 'express';
//import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import { getAllProducts, getProductById, createProduct, deleteProduct, updateProduct } from '../controllers/productsController.js';
//import { getAllProductsSchema, productIdSchema, createProductSchema, updateProductSchema } from '../validations/notesValidation.js';

const router = Router();
router.use('/products', authenticate);

router.get('/products', getAllProducts);

router.get('/products/:productId', getProductById);

router.post('/products', createProduct);

router.delete('/products/:productId', deleteProduct);

router.patch('/products/:productId', updateProduct);

export default router;
