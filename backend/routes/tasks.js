const router = require('express').Router();
const { createTask, getAllTasks, updateTask, deleteTask, updateStatus } = require('../controllers/tasks');

router.post('/', createTask);
router.get('/', getAllTasks);
router.patch('/:taskId', updateTask);
router.delete('/:taskId', deleteTask);
router.patch('/:taskId/status', updateStatus);

module.exports = router;