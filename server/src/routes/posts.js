const router = require('express').Router();
const Joi = require('joi');
const Post = require('../models/Post');

const postSchema = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  slug: Joi.string().regex(/^[a-z0-9-]+$/).required(),
  excerpt: Joi.string().allow('', null),
  content: Joi.string().required(),
  author: Joi.string().allow('', null),
  published: Joi.boolean().default(true),
  tags: Joi.array().items(Joi.string())
});

// Public: list published posts
router.get('/', async (req, res) => {
  const posts = await Post.find({ published: true }).sort({ createdAt: -1 });
  res.json(posts);
});

router.get('/:slug', async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, published: true });
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
});

// Basic CRUD (no auth for simplicity)
router.post('/', async (req, res) => {
  const { error, value } = postSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const created = await Post.create(value);
  res.status(201).json(created);
});

router.put('/:id', async (req, res) => {
  const { error, value } = postSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const updated = await Post.findByIdAndUpdate(req.params.id, value, { new: true });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;






