const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, trim: true },
    content: { type: String, required: true },
    author: { type: String, default: 'Ovrizon Team' },
    published: { type: Boolean, default: true },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);






