import { useState } from "react";
import { motion } from "framer-motion";
import yogaImg from "/images/yoga-hero.jpg"; // add a good yoga image in /src/assets

export default function LandingPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-green-100 flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-green-700">🧘 AI Yoga Assistant</h1>
        <div className="space-x-4">
          <button
            onClick={() => setIsLogin(true)}
            className={`px-4 py-2 rounded-lg font-medium ${
              isLogin ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`px-4 py-2 rounded-lg font-medium ${
              !isLogin ? "bg-green-600 text-white" : "bg-gray-100 text-gray-700"
            }`}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-1 flex-col md:flex-row items-center justify-between px-8 md:px-20 py-10">
        {/* Left Content */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="max-w-lg"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Transform Your Health with <span className="text-green-600">AI-Driven Yoga</span>
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Your personal AI Yoga Assistant helps you practice yoga safely, track wellbeing,
            and stay consistent in your journey toward a healthier life.
          </p>
          <div className="mt-8 flex space-x-4">
            <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:bg-green-700">
              {isLogin ? "Login Now" : "Create Account"}
            </button>
            <button className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl shadow-lg hover:bg-gray-300">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="mt-10 md:mt-0"
        >
          <img
            src={yogaImg}
            alt="Yoga Assistant"
            className="rounded-2xl shadow-xl w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-white text-center py-4 border-t text-gray-500 text-sm">
        © {new Date().getFullYear()} AI Yoga Assistant · Stay Healthy · Stay Mindful 🧘
      </footer>
    </div>
  );
}
