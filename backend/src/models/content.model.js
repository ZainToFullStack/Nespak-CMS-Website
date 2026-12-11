const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, trim: true, index: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true, default: {} },
}, { timestamps: true });

module.exports = mongoose.model('Content', contentSchema);
