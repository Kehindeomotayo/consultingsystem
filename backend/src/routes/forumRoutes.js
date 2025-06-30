const express = require('express');
const forumController = require('../controllers/forumController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/posts', forumController.getPosts);
router.post('/posts', protect, forumController.createPost);
router.post('/posts/:postId/responses', protect, forumController.addResponse);

module.exports = router;