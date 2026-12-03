import { Router } from 'express';
import { 
  getCatalog, 
  addFavorite, 
  getMyFavorites, 
  removeFavorite,
  createHero, 
  updateHero, 
  deleteHero 
} from '../controllers/hero.controller';
import { verifyToken } from '../middlewares/auth.middleware';

const router = Router();

// Rutas públicas
router.get('/catalog', getCatalog);

// Rutas protegidas
router.get('/favorites', verifyToken, getMyFavorites);
router.post('/favorites', verifyToken, addFavorite);
router.delete('/favorites/:id', verifyToken, removeFavorite);

// CRUD de superhéroes
router.post('/', verifyToken, createHero);
router.put('/:id', verifyToken, updateHero);
router.delete('/:id', verifyToken, deleteHero);

export default router;