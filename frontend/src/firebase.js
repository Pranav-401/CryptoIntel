import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, RecaptchaVerifier } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBtDedH6uNGBIeWQzOOTlq8iC--YaqSIM8",
  authDomain: "cryptointel-4b9f8.firebaseapp.com",
  projectId: "cryptointel-4b9f8",
  storageBucket: "cryptointel-4b9f8.firebasestorage.app",
  messagingSenderId: "1047075504045",
  appId: "1:1047075504045:web:0917bb3c157fd4860feb24",
  measurementId: "G-C7WTNLBLF7",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Google provider
export const googleProvider = new GoogleAuthProvider();

// Recaptcha for phone auth
export const setUpRecaptcha = (containerId) => {
  return new RecaptchaVerifier(containerId, { size: "invisible" }, auth);
};
