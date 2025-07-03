const ForumPost = require('../models/ForumPost');
const ForumResponse = require('../models/ForumResponse');
const User = require('../models/user');
const {sendNotification} = require('./notificationController');

// GET /api/forum/posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await ForumPost.findAll({
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'firstName','last_name', 'role']
        },
        
        {
          model: ForumResponse,
          as: 'responses',
          include: {
            model: User,
            as: 'author',
            attributes: ['id', 'firstName','last_name', 'role']
          },
          order: [['createdAt', 'ASC']]
        }
      ]
    });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch forum posts' });
  }
};

// POST /api/forum/posts
exports.createPost = async (req, res) => {
  try {
    const { content, tags } = req.body;
    const createdBy = req.user.id;

    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const post = await ForumPost.create({
      content: content.trim(),
      tags: Array.isArray(tags) ? tags : [], // <-- SAVE TAGS HERE
      createdBy
    });

    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create forum post' });
  }
};

// POST /api/forum/posts/:postId/responses
exports.addResponse = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;
    const createdBy = req.user.id;

    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Response content is required' });
    }

    const post = await ForumPost.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: 'Forum post not found' });
    }

    const response = await ForumResponse.create({
      content: content.trim(),
      postId,
      createdBy
    });

    // Send notification to the post author
    await sendNotification(post.createdBy, {
      type: 'message',
      title: 'New Response to Your Post',
      message: `Your post has received a new response from ${req.user.firstName}.`,
    });
    // Send notification to the user who added the response
    await sendNotification(createdBy, {
      type: 'message',
      title: 'Response Added',
      message: `Your response has been added to the post successfully.`,
    });
    // Send notification to all users who have interacted with the post
    const postResponses = await ForumResponse.findAll({
      where: { postId },
      attributes: ['createdBy']
    });
    const userIds = postResponses.map(response => response.createdBy);
    userIds.push(post.createdBy); 
    const uniqueUserIds = [...new Set(userIds)]; 
    for (const userId of uniqueUserIds) {
      if (userId !== createdBy) { 
        await sendNotification(userId, {
          type: 'message',
          title: 'New Response to Post You Interacted With',
          message: `A new response has been added to a post you interacted with.`,
        });
      }
    }

    res.status(201).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add response' });
  }
};
