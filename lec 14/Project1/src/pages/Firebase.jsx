// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZbm1Nau9R3Y4d5TUGsw5oVbHKHQdQMgs",
  authDomain: "auth-01-12-2006.firebaseapp.com",
  projectId: "auth-01-12-2006",
  storageBucket: "auth-01-12-2006.firebasestorage.app",
  messagingSenderId: "198855961806",
  appId: "1:198855961806:web:a98869ed379a8e3f59749f",
  measurementId: "G-H0H3P48BP6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;