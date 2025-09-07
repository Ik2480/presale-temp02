'use client';

import { useState } from 'react';
import { FaWallet, FaCoins, FaCheckCircle } from 'react-icons/fa';

export default function HowToBuy() {
  const [modalOpen, setModalOpen] = useState(false);

  // Mock whitelist data
  const totalSlots = 1000;
  const claimedSlots = 625;
  const remainingSlots = totalSlots - claimedSlots;
  const progressPercent = (claimedSlots / totalSlots) * 100;

  return (
    <section className="w-full flex flex-col items-center py-16 px-4 md:px-16 lg:px-32 bg-teal-50">
      <h2 className="text-3xl md:text-4xl font-extrabold text-teal-700 mb-8 text-center">
        How to Buy NOVA
      </h2>

      {/* Walkthrough Card */}
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
        <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-6 flex-1">
          <FaWallet className="w-12 h-12 text-teal-500 mb-4 animate-bounce" />
          <span className="font-semibold text-gray-800 text-lg">Connect Wallet</span>
        </div>
        <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-6 flex-1">
          <FaCoins className="w-12 h-12 text-coral-500 mb-4 animate-bounce delay-150" />
          <span className="font-semibold text-gray-800 text-lg">Select Amount</span>
        </div>
        <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-6 flex-1">
          <FaCheckCircle className="w-12 h-12 text-sand-500 mb-4 animate-bounce delay-300" />
          <span className="font-semibold text-gray-800 text-lg">Confirm Purchase</span>
        </div>
      </div>

      {/* Beginner Modal Trigger */}
      <button
        className="mt-8 text-teal-700 underline hover:text-teal-500 transition"
        onClick={() => setModalOpen(true)}
      >
        New to crypto? Click here
      </button>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-lg w-full relative shadow-lg">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl"
              onClick={() => setModalOpen(false)}
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold text-teal-700 mb-4">Step-by-Step Guide</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <FaWallet className="w-8 h-8 text-teal-500" />
                <p>Connect your crypto wallet (MetaMask, Coinbase, etc.)</p>
              </div>
              <div className="flex items-center gap-4">
                <FaCoins className="w-8 h-8 text-coral-500" />
                <p>Choose the amount of NOVA tokens you want to buy</p>
              </div>
              <div className="flex items-center gap-4">
                <FaCheckCircle className="w-8 h-8 text-sand-500" />
                <p>Confirm the transaction and enjoy your tokens!</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Whitelist / KYC Card */}
      <div className="mt-12 bg-white rounded-xl shadow-md p-6 w-full max-w-md flex flex-col items-center">
        <span className="font-semibold text-gray-800 mb-2">Whitelist Progress</span>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div
            className="bg-teal-500 h-4 rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <span className="text-gray-600">{remainingSlots} whitelist slots remaining</span>
      </div>
    </section>
  );
}
