// src/pages/Signup.jsx
import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Email signup
  const handleEmailSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  // Google signup/login
  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-[#0B0F1A] to-[#1B1F2E] p-4">
      <div className="max-w-md w-full bg-[#121826] p-8 rounded-2xl shadow-xl text-white">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#00FFE0]">
          Sign Up
        </h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}

        {/* Email Signup */}
        <form onSubmit={handleEmailSignup} className="mb-6">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-3 rounded bg-[#1B1F33] focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-4 rounded bg-[#1B1F33] focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-[#00FFE0] py-3 rounded font-semibold text-[#0B0F1A] hover:bg-[#00CCAA] transition"
          >
            Sign Up
          </button>
        </form>

        <hr className="border-[#1B1F33] mb-6" />

        {/* Google Signup */}
        <button
          onClick={handleGoogleSignup}
          className="w-full bg-red-500 py-3 rounded font-semibold hover:bg-red-600 transition"
        >
          Sign up with Google
        </button>
      </div>
    </div>
  );
};

export default Signup;
