// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth"
import {getFirestore} from "redux-firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLPHGS0ryHfe4ltCy2G_0fIsRPjJID2y4",
  authDomain: "valued-throne-350421.firebaseapp.com",
  databaseURL:  "valued-throne-350421",
  projectId:  "valued-throne-350421",
  storageBucket:  "valued-throne-350421.appspot.com",
  messagingSenderId:  "956284977203",
  appId:  "1:956284977203:web:45927d9d8368aa2c0ee346",
  measurementId:  "G-65F3ME8JMX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
export const auth = getAuth(app)
