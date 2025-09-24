const router = require('express').Router();
const Joi = require('joi');
const Job = require('../models/Job');

const jobSchema = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  location: Joi.string().allow('', null),
  type: Joi.string().valid('Full-time', 'Part-time', 'Internship', 'Contract').default('Full-time'),
  description: Joi.string().allow('', null),
  active: Joi.boolean().default(true)
});

// Public: list active jobs
router.get('/', async (req, res) => {
  const jobs = await Job.find({ active: true }).sort({ createdAt: -1 });
  res.json(jobs);
});

// Basic CRUD (no auth for simplicity)
router.post('/', async (req, res) => {
  const { error, value } = jobSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const job = await Job.create(value);
  res.status(201).json(job);
});

router.put('/:id', async (req, res) => {
  const { error, value } = jobSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const job = await Job.findByIdAndUpdate(req.params.id, value, { new: true });
  res.json(job);
});

router.delete('/:id', async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;






