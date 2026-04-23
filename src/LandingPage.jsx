import React from "react";
import { useNavigate } from "react-router-dom";
import { FiMonitor } from "react-icons/fi";
import { FaPercent, FaTruck } from "react-icons/fa";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#2f2a5a] text-white overflow-hidden">

      {/* Navbar */}
      <div className="flex justify-between items-center px-6 md:px-16 py-6">
        <h1 className="text-xl font-semibold">Picksell</h1>

        <div className="hidden md:flex gap-10 text-gray-300">
          <p>Catalogue</p>
          <p className="border-b-2 border-teal-400 pb-1">Business</p>
          <p>Shopping</p>
        </div>

        <div className="hidden md:flex gap-4">
          <button className="border px-5 py-2 rounded-lg">
            Sign in
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-yellow-400 text-black px-5 py-2 rounded-lg"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col md:flex-row items-center px-6 md:px-16 py-10">

        {/* Left */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold">
            The hassle-free platform
            <br />
            to sell globally for less
          </h1>

          <p className="mt-6 text-gray-300">
            Connect your bank account and start selling today!
          </p>

          <button
            onClick={() => navigate("/signup")}
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg mt-6"
          >
            Get Started
          </button>
        </div>

        {/* Right Cards */}
        <div className="flex-1 relative mt-12 md:mt-0 h-[300px]">

          <div className="absolute w-56 h-56 bg-red-400 rounded-3xl rotate-12 left-10"></div>

          <div className="absolute w-64 h-64 bg-teal-400 rounded-3xl rotate-12 left-20 top-8"></div>

          {/* Yellow Card with eyes */}
          <div className="absolute w-64 h-64 bg-yellow-400 rounded-3xl rotate-12 left-28 top-4 flex items-center justify-center">
            <div className="flex gap-6">
              <div className="w-6 h-12 bg-black rounded-full"></div>
              <div className="w-6 h-12 bg-black rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved line */}
      <div className="absolute bottom-32 w-full">
        <svg viewBox="0 0 1440 320" className="w-full">
          <path
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="4"
            d="M0,160 C200,100 400,250 600,200 C800,150 1000,250 1200,180 C1300,150 1400,180 1440,160"
          />
        </svg>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-16 py-20">

        <div className="flex gap-4">
          <div className="bg-white text-black p-4 rounded-xl">
            <FiMonitor />
          </div>
          <div>
            <h3>Instant Web & App</h3>
            <p className="text-gray-300">Start selling today</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-white text-black p-4 rounded-xl">
            <FaPercent />
          </div>
          <div>
            <h3>Payments</h3>
            <p className="text-gray-300">&lt;1% fees</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-white text-black p-4 rounded-xl">
            <FaTruck />
          </div>
          <div>
            <h3>Delivery</h3>
            <p className="text-gray-300">Global shipping</p>
          </div>
        </div>

      </div>

    </div>
  );
}