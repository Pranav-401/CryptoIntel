import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider, setUpRecaptcha } from "../firebase";
import { useNavigate } from "react-router-dom";
import { signInWithPhoneNumber } from "firebase/auth";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const navigate = useNavigate();

  // Email signup
  const handleEmailSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  // Phone signup
  const handleSendOTP = async () => {
    try {
      const recaptchaVerifier = setUpRecaptcha("recaptcha-container");
      const result = await signInWithPhoneNumber(
        auth,
        phone,
        recaptchaVerifier
      );
      setConfirmationResult(result);
      alert("OTP sent!");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleVerifyOTP = async () => {
    try {
      await confirmationResult.confirm(otp);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  // Google signup/login
  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Sign Up with Email</h2>
      <form onSubmit={handleEmailSignup}>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-2 border"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-2 border"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 w-full"
        >
          Sign Up
        </button>
      </form>

      <div className="my-4 border-t"></div>

      <h2 className="text-xl font-bold mb-2">Sign Up with Phone</h2>
      <input
        type="text"
        placeholder="+91xxxxxxxxxx"
        className="w-full p-2 mb-2 border"
        onChange={(e) => setPhone(e.target.value)}
      />
      <button
        onClick={handleSendOTP}
        className="bg-green-600 text-white px-4 py-2 w-full mb-2"
      >
        Send OTP
      </button>

      {confirmationResult && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            className="w-full p-2 mb-2 border"
            onChange={(e) => setOtp(e.target.value)}
          />
          <button
            onClick={handleVerifyOTP}
            className="bg-green-500 text-white px-4 py-2 w-full"
          >
            Verify OTP
          </button>
        </>
      )}

      <div className="my-4 border-t"></div>

      <h2 className="text-xl font-bold mb-2">Or sign up with Google</h2>
      <button
        onClick={handleGoogleSignup}
        className="bg-red-500 text-white px-4 py-2 w-full rounded hover:bg-red-600"
      >
        Sign up with Google
      </button>

      <div id="recaptcha-container"></div>
    </div>
  );
};

export default Signup;
