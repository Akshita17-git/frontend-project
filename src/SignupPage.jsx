import React from "react";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#1f1b2e] flex items-center justify-center p-6">

      <div className="flex bg-[#2a2438] rounded-2xl overflow-hidden shadow-xl max-w-5xl w-full">

        {/* LEFT IMAGE */}
        <div className="w-1/2 hidden md:block relative">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="bg"
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-10 left-10 text-white">
            <h2 className="text-2xl font-semibold">
              Capturing Moments,
              <br />
              Creating Memories
            </h2>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 p-10 text-white">

          <h2 className="text-3xl mb-2">Create an account</h2>
          <p className="text-gray-400 mb-6">
            Already have an account? Log in
          </p>

          {/* NAME */}
          <div className="flex gap-3 mb-4">
            <input
              placeholder="First name"
              className="w-1/2 p-3 bg-[#3b3450] rounded-lg outline-none"
            />
            <input
              placeholder="Last name"
              className="w-1/2 p-3 bg-[#3b3450] rounded-lg outline-none"
            />
          </div>

          {/* EMAIL */}
          <input
            placeholder="Email"
            className="w-full mb-4 p-3 bg-[#3b3450] rounded-lg outline-none"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mb-4 p-3 bg-[#3b3450] rounded-lg outline-none"
          />

          {/* TERMS */}
          <div className="flex items-center gap-2 mb-6 text-sm">
            <input type="checkbox" />
            <p>I agree to the Terms & Conditions</p>
          </div>

          {/* BUTTON */}
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-purple-600 py-3 rounded-lg"
          >
            Create account
          </button>

          {/* OR */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-500"></div>
            <p className="mx-3 text-gray-400">Or register with</p>
            <div className="flex-1 h-px bg-gray-500"></div>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-4">
            <button className="flex-1 border py-2 rounded-lg">
              Google
            </button>
            <button className="flex-1 border py-2 rounded-lg">
              Apple
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}