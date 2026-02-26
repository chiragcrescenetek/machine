const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// GET all items (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { companyName, type } = req.query;
    let query = db.collection('items');

    if (companyName) {
      query = query.where('companyName', '==', companyName);
    }
    if (type) {
      query = query.where('type', '==', type);
    }

    const snapshot = await query.get();
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single item
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('items').doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE item
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data.companyName || !data.type) {
      return res.status(400).json({ error: 'Company Name and Type are required' });
    }

    const newItem = {
      ...data,
      createdAt: new Date().toISOString()
    };

    const docRef = await db.collection('items').add(newItem);
    res.status(201).json({ id: docRef.id, ...newItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE item
router.put('/:id', async (req, res) => {
  try {
    const data = req.body;
    const updateData = {
      ...data,
      updatedAt: new Date().toISOString()
    };

    await db.collection('items').doc(req.params.id).update(updateData);
    res.json({ id: req.params.id, ...updateData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
