const Content = require('../models/content.model');

const getContentByKey = async (req, res) => {
  try {
    const content = await Content.findOne({ key: req.params.key }).lean();
    return res.status(200).json({ status: 'success', data: content ? content.data : {} });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to fetch content' });
  }
};

const updateContent = async (req, res) => {
  try {
    if (!req.body || typeof req.body.data !== 'object' || req.body.data === null || Array.isArray(req.body.data)) {
      return res.status(400).json({ status: 'error', message: 'Request body must include an object in data' });
    }
    const content = await Content.findOneAndUpdate(
      { key: req.params.key },
      { $set: { data: req.body.data } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();
    return res.status(200).json({ status: 'success', data: content.data });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to update content' });
  }
};

module.exports = { getContentByKey, updateContent };
