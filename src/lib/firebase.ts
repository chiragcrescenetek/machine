import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace the following with your app's Firebase project configuration
// You can find this in the Firebase Console under Project Settings > General > Your apps > React Native (or Web)
const firebaseConfig = {
   // REPLACE [GCP_API_KEY] with your actual API Key from Firebase Console -> Project Settings -> General -> Your apps
  apiKey: "AIzaSyBElgFK6z9tPg5uc7Dl9nGDj0RkLdnMhv4",
  authDomain: "machine-4d31a.firebaseapp.com",
  projectId: "machine-4d31a",
  storageBucket: "machine-4d31a.firebasestorage.app",
  messagingSenderId: "1001976746230",
  appId: "1:1001976746230:web:1126769605196746112676",
  measurementId: "G-292792034"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
