const express = require('express');
const auth = require('../middleware/auth');
const Note = require('../models/Note');
const Bookmark = require('../models/Bookmark');
const router = express.Router();

// Notes CRUD
router.get('/notes', auth, async (req, res) => {
  const { search, tags } = req.query;
  const query = { user: req.user._id };

  if (search) query.title = { $regex: search, $options: 'i' };
  if (tags) query.tags = { $in: tags.split(',') };

  const notes = await Note.find(query);
  res.json(notes);
});

router.post('/notes', auth, async (req, res) => {
  const note = await Note.create({ ...req.body, user: req.user._id });
  res.status(201).json(note);
});

router.put('/notes/:id', auth, async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  res.json(note);
});

router.delete('/notes/:id', auth, async (req, res) => {
  await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ message: 'Note deleted' });
});

// Bookmarks CRUD (similar)
router.get('/bookmarks', auth, async (req, res) => {
  const { search, tags } = req.query;
  const query = { user: req.user._id };

  if (search) query.title = { $regex: search, $options: 'i' };
  if (tags) query.tags = { $in: tags.split(',') };

  const bookmarks = await Bookmark.find(query);
  res.json(bookmarks);
});

router.post('/bookmarks', auth, async (req, res) => {
  const bookmark = await Bookmark.create({ ...req.body, user: req.user._id });
  res.status(201).json(bookmark);
});

router.put('/bookmarks/:id', auth, async (req, res) => {
  const bookmark = await Bookmark.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  res.json(bookmark);
});

router.delete('/bookmarks/:id', auth, async (req, res) => {
  await Bookmark.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ message: 'Bookmark deleted' });
});

module.exports = router;
