/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const {
  getStats,
  getUsers,
  getContent,
  createContent,
  updateContent,
  deleteContent,
} = require('../controllers/adminController');

// All routes require admin access
router.use(protect, adminOnly);

// Routes
router.get('/stats', getStats);
router.get('/users', getUsers);

router.route('/content')
  .get(getContent)
  .post(createContent);

router.route('/content/:id')
  .put(updateContent)
  .delete(deleteContent);

module.exports = router;
