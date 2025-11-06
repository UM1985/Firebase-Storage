import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCzz9kREMNFyH_mHXmy7rD0t_O6vmLly5s",
  authDomain: "products-1fb4b.firebaseapp.com",
  databaseURL: "https://products-1fb4b-default-rtdb.firebaseio.com",
  projectId: "products-1fb4b",
  storageBucket: "products-1fb4b.firebasestorage.app",
  messagingSenderId: "586283564935",
  appId: "1:586283564935:web:80de7cc720642ffca21d22"
};

const app = initializeApp(firebaseConfig);
export const firestoreDB = getFirestore(app);
export const auth = getAuth(app);
