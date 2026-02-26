const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// GET all companies
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('companies').get();
    const companies = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single company
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('companies').doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Company not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE company
router.post('/', async (req, res) => {
  try {
    const { name, address, contact } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    
    const newCompany = {
      name,
      address: address || '',
      contact: contact || '',
      createdAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('companies').add(newCompany);
    res.status(201).json({ id: docRef.id, ...newCompany });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE company
router.put('/:id', async (req, res) => {
  try {
    const { name, address, contact } = req.body;
    const updateData = {
      ...(name && { name }),
      ...(address && { address }),
      ...(contact && { contact }),
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('companies').doc(req.params.id).update(updateData);
    res.json({ id: req.params.id, ...updateData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
