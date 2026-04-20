// firebase-config.js
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy, where, serverTimestamp, onSnapshot } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNyNMCMxVywKsqmdGw2zMYfFiMT8xbTLM",
  authDomain: "rakesh-interiordesigner.firebaseapp.com",
  projectId: "rakesh-interiordesigner",
  storageBucket: "rakesh-interiordesigner.firebasestorage.app",
  messagingSenderId: "1007271631707",
  appId: "1:1007271631707:web:2cdc7d50c0509e5cc4587e",
  measurementId: "G-QMQRSZ1GSQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

// Collections
const projectsCollection = collection(db, 'projects');
const subscribersCollection = collection(db, 'subscribers');
const inquiriesCollection = collection(db, 'inquiries');
const statsCollection = collection(db, 'stats');

// Export for use in other files
window.db = db;
window.auth = auth;
window.projectsCollection = projectsCollection;
window.subscribersCollection = subscribersCollection;
window.inquiriesCollection = inquiriesCollection;
window.statsCollection = statsCollection;
window.serverTimestamp = serverTimestamp;
window.signInWithEmailAndPassword = signInWithEmailAndPassword;
window.signOut = signOut;
window.getDocs = getDocs;
window.addDoc = addDoc;
window.deleteDoc = deleteDoc;
window.updateDoc = updateDoc;
window.doc = doc;
window.query = query;
window.orderBy = orderBy;
window.where = where;
window.onSnapshot = onSnapshot;
window.collection = collection;

console.log('Firebase initialized successfully!');