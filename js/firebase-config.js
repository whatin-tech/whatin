// =============================================
// 🎯 ALLOWED DOMAIN CONFIGURATION — CHANGE HERE
// =============================================
// To change the allowed email domain later, simply update this value:
const ALLOWED_EMAIL_DOMAIN = '@glbajajgroup.org';
// =============================================

// Firebase Configuration — GL Bajaj Login System Project (Auth)
const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};
const firebaseConfig = {
    apiKey: env.VITE_GLBAJAJ_FIREBASE_API_KEY || "AIzaSyDjlCzUZtfN02a6IyNTKQWlBvw2QCVTANs",
    authDomain: env.VITE_GLBAJAJ_FIREBASE_AUTH_DOMAIN || "gl-bajaj-login-system.firebaseapp.com",
    projectId: env.VITE_GLBAJAJ_FIREBASE_PROJECT_ID || "gl-bajaj-login-system",
    storageBucket: env.VITE_GLBAJAJ_FIREBASE_STORAGE_BUCKET || "gl-bajaj-login-system.firebasestorage.app",
    messagingSenderId: env.VITE_GLBAJAJ_FIREBASE_MESSAGING_SENDER_ID || "948242928018",
    appId: env.VITE_GLBAJAJ_FIREBASE_APP_ID || "1:948242928018:web:31d4f8ad070fc2e5c1b14b",
    measurementId: env.VITE_GLBAJAJ_FIREBASE_MEASUREMENT_ID || "G-DB2EKL3L87"
};

// Firestore Project: whatin-98232 (Active Cloud Firestore for gl_users, resources & broadcasts)
const firestoreConfig = {
    apiKey: env.VITE_ADMIN_FIREBASE_API_KEY || "AIzaSyAI-_MmGMULmM0qsZK5SoQ4fOaSREbJStw",
    authDomain: env.VITE_ADMIN_FIREBASE_AUTH_DOMAIN || "whatin-98232.firebaseapp.com",
    projectId: env.VITE_ADMIN_FIREBASE_PROJECT_ID || "whatin-98232",
    storageBucket: env.VITE_ADMIN_FIREBASE_STORAGE_BUCKET || "whatin-98232.firebasestorage.app",
    messagingSenderId: env.VITE_ADMIN_FIREBASE_MESSAGING_SENDER_ID || "773750592727",
    appId: env.VITE_ADMIN_FIREBASE_APP_ID || "1:773750592727:web:f87f02cc5edad550fccc92"
};

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import {
    getAuth,
    setPersistence,
    browserLocalPersistence,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithPhoneNumber,
    RecaptchaVerifier,
    sendSignInLinkToEmail,
    isSignInWithEmailLink,
    signInWithEmailLink,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    updatePassword,
    sendEmailVerification,
    fetchSignInMethodsForEmail,
    signInAnonymously,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";
import {
    getFirestore,
    collection,
    addDoc,
    setDoc,
    getDoc,
    updateDoc,
    getDocs,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    where,
    limit
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-analytics.js";

const app = getApps().find(a => a.name === '[DEFAULT]') || initializeApp(firebaseConfig);
const auth = getAuth(app);

// Connect Firestore to whatin-98232 (active database for gl_users, resources & broadcasts)
const firestoreApp = getApps().find(a => a.name === 'AdminApp') || 
                     getApps().find(a => a.name === 'FirestoreApp') || 
                     initializeApp(firestoreConfig, 'FirestoreApp');
const db = getFirestore(firestoreApp);

let analytics;
try {
    analytics = getAnalytics(app);
} catch (e) {
    analytics = null;
}

// 🔒 Persistent Login: Session survives browser restarts
setPersistence(auth, browserLocalPersistence).catch((err) => {
    console.error("Failed to set auth persistence:", err);
});

/**
 * Validates that an email ends with the allowed domain.
 * @param {string} email
 * @returns {boolean}
 */
function isAllowedEmailDomain(email) {
    if (!email || typeof email !== 'string') return false;
    return email.trim().toLowerCase().endsWith(ALLOWED_EMAIL_DOMAIN);
}

/**
 * Basic email regex syntax check (RFC-lite).
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmailSyntax(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export {
    app,
    db,
    auth,
    analytics,
    ALLOWED_EMAIL_DOMAIN,
    isAllowedEmailDomain,
    isValidEmailSyntax,
    collection,
    addDoc,
    setDoc,
    getDoc,
    updateDoc,
    getDocs,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    where,
    limit,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithPhoneNumber,
    RecaptchaVerifier,
    sendSignInLinkToEmail,
    isSignInWithEmailLink,
    signInWithEmailLink,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    updatePassword,
    sendEmailVerification,
    fetchSignInMethodsForEmail,
    signInAnonymously,
    onAuthStateChanged,
    signOut
};
