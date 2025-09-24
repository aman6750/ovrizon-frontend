const router = require('express').Router();
const Joi = require('joi');
const Lead = require('../models/Lead');

const leadSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().allow('', null),
  message: Joi.string().allow('', null),
  source: Joi.string().allow('', null)
});

router.post('/', async (req, res) => {
  const { error, value } = leadSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const lead = await Lead.create(value);
  res.status(201).json(lead);
});

router.get('/', async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 }).limit(100);
  res.json(leads);
});

module.exports = router;






