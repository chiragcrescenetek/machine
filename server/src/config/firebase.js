const admin = require('firebase-admin');
const path = require('path');

// Initialize Firebase Admin SDK
// Point to the service account key in the config directory
const serviceAccount = require('../../config/serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

console.log('Firebase Admin Initialized');

module.exports = { admin, db };
