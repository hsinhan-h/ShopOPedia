// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCn20mOXRWfZI9m7vhIUOv_3ycmpdx8O90',
  authDomain: 'shopopedia-de612.firebaseapp.com',
  projectId: 'shopopedia-de612',
  storageBucket: 'shopopedia-de612.firebasestorage.app',
  messagingSenderId: '225511498579',
  appId: '1:225511498579:web:42da83075131257d24f7a6',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const auth = getAuth(app)

export { app as firebaseApp, db, auth }
