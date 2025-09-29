import { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
} from "firebase/auth";
import { auth, setUpRecaptcha, googleProvider } from "../firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const navigate = useNavigate();

  // Email login
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  // Phone login (send OTP)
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

  // Verify OTP
  const handleVerifyOTP = async () => {
    try {
      await confirmationResult.confirm(otp);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Login with Email</h2>
      <form onSubmit={handleEmailLogin}>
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
          Login
        </button>
      </form>

      <div className="my-4 border-t"></div>

      <h2 className="text-xl font-bold mb-2">Login with Phone</h2>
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

      <h2 className="text-xl font-bold mb-2">Or sign in with Google</h2>
      <button
        onClick={handleGoogleLogin}
        className="bg-red-500 text-white px-4 py-2 w-full rounded hover:bg-red-600"
      >
        Sign in with Google
      </button>

      <div id="recaptcha-container"></div>
    </div>
  );
};

export default Login;
