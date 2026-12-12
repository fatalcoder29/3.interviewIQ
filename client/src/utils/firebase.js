import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-611de.firebaseapp.com",
  projectId: "interview-611de",
  storageBucket: "interview-611de.firebasestorage.app",
  messagingSenderId: "328250017688",
  appId: "1:328250017688:web:b31084b566ba5f918f8ded"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };
