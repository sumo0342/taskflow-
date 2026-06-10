const express = require('express');
const { body } = require('express-validator');
const {
  getTasks, getTask, createTask, updateTask, deleteTask, updateStatus,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');

const router = express.Router();

const taskValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('status').optional().isIn(['todo', 'progress', 'done']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('category').optional().isIn(['Design', 'Engineering', 'Marketing', 'Research', 'Other']),
];

router.use(protect);

router.route('/')
  .get(getTasks)
  .post(taskValidation, createTask);

router.route('/:id')
  .get(getTask)
  .put(taskValidation, updateTask)
  .delete(deleteTask);

router.patch('/:id/status', updateStatus);

module.exports = router;
