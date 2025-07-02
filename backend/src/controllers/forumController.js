const ForumPost = require('../models/ForumPost');
const ForumResponse = require('../models/ForumResponse');
const User = require('../models/user');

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

    res.status(201).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add response' });
  }
};
