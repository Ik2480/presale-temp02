'use client';

import { useState, useEffect } from 'react';
import { FaSeedling, FaCoins, FaRocket } from 'react-icons/fa';

export default function Hero() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [amount, setAmount] = useState('');
  const [soldPercent, setSoldPercent] = useState(45); // example progress
  const tokenPrice = 0.01; // USDT per token

  // Countdown timer (example target date)
  useEffect(() => {
    const targetDate = new Date().getTime() + 5 * 24 * 60 * 60 * 1000; // 5 days later
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-sand-100 to-teal-100 flex flex-col md:flex-row justify-center items-center px-4 md:px-16 lg:px-32 gap-12">
      
      {/* Left Side - Text */}
      <div className="flex-[1.5] text-center md:text-left">
        <h1 className="text-3xl md:text-5xl lg:text-4xl font-extrabold text-teal-700 mb-4 leading-snug">
          Join NOVA — be an early architect of X.
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          Don’t miss your chance to be part of the foundation.
        </p>

        {/* Stages */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          {/* Seed */}
          <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-4 w-28">
            <div className="w-12 h-12 bg-coral rounded-full mb-2 flex items-center justify-center text-white text-xl">
              <FaSeedling />
            </div>
            <span className="font-semibold text-gray-800 text-sm">Seed</span>
            <div className="mt-2 px-2 py-1 rounded-md bg-gray-200 text-xs text-gray-600">
              Completed
            </div>
          </div>

          {/* Presale */}
          <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-4 w-28">
            <div className="w-12 h-12 bg-teal-500 rounded-full mb-2 flex items-center justify-center text-white text-xl">
              <FaCoins />
            </div>
            <span className="font-semibold text-gray-800 text-sm">Presale</span>
            <div className="mt-2 px-2 py-1 rounded-md bg-teal-100 text-xs text-teal-700 font-medium">
              Active
            </div>
          </div>

          {/* Launch */}
          <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-4 w-28">
            <div className="w-12 h-12 bg-sand-300 rounded-full mb-2 flex items-center justify-center text-teal-700 text-xl">
              <FaRocket />
            </div>
            <span className="font-semibold text-gray-800 text-sm">Launch</span>
            <div className="mt-2 px-2 py-1 rounded-md bg-gray-200 text-xs text-gray-600">
              Scheduled
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button className="bg-teal-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-teal-600 transition">
            Reserve My Spot
          </button>

          <button
            className="text-teal-700 underline hover:text-teal-500 transition"
            onClick={() => setLightboxOpen(true)}
          >
            How this works
          </button>
        </div>
      </div>

      {/* Right Side - Presale Widget */}
      <div className="flex-[0.8] w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 text-center">
        <h3 className="text-xl font-bold text-teal-700 mb-4">Presale is Live</h3>

        {/* Countdown */}
        <div className="flex justify-center gap-4 mb-6">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center">
              <span className="text-2xl font-bold text-gray-800">{value}</span>
              <span className="text-xs uppercase text-gray-500">{unit}</span>
            </div>
          ))}
        </div>

        {/* Price per token */}
        <p className="text-sm text-gray-600 mb-2">
          Price per NOVA: <span className="font-semibold text-teal-700">{tokenPrice} USDT</span>
        </p>

        {/* Input */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount in USDT"
          className="w-full mb-2 px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />

        {/* Conversion */}
        {amount && (
          <p className="text-sm text-gray-700 mb-4">
            You will get <span className="font-semibold text-teal-600">{(amount / tokenPrice).toFixed(2)}</span> NOVA
          </p>
        )}

        {/* Buy button */}
        <button className="w-full bg-teal-500 text-white font-semibold py-2 rounded-md hover:bg-teal-600 transition">
          Buy Tokens
        </button>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-teal-500 h-2 rounded-full"
              style={{ width: `${soldPercent}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 mt-2">{soldPercent}% Sold</p>
        </div>

        {/* Micro animation placeholder */}
        <div className="mt-6 text-xs text-gray-400">🎉 Confetti animation on success (placeholder)</div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-lg w-full relative shadow-lg">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl"
              onClick={() => setLightboxOpen(false)}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-teal-700 mb-4">How it works</h2>
            <p className="text-gray-700">
              Step-by-step story of joining NOVA presale. Placeholder for illustration/Lottie animation.
            </p>
          </div>
        </div>
      )}

      {/* Illustration placeholders */}
      <div className="absolute bottom-4 left-4 w-20 h-20 bg-sand-200 rounded-lg shadow-md animate-bounce md:w-28 md:h-28"></div>
      <div className="absolute bottom-4 right-4 w-20 h-20 bg-coral-200 rounded-lg shadow-md animate-bounce md:w-28 md:h-28"></div>
    </section>
  );
}
