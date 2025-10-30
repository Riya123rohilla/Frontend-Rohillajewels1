import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const SpinWheel = ({ isOpen, onClose }) => {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const prizes = [
    { label: '10% OFF', value: 10, color: '#d4a574' },
    { label: '5% OFF', value: 5, color: '#f7e7ce' },
    { label: '15% OFF', value: 15, color: '#d4a574' },
    { label: 'Free Shipping', value: 0, color: '#f7e7ce' },
    { label: '20% OFF', value: 20, color: '#d4a574' },
    { label: 'Better Luck', value: 0, color: '#f7e7ce' }
  ];

  const spinWheel = () => {
    if (spinning) return;

    setSpinning(true);
    setResult(null);

    const randomIndex = Math.floor(Math.random() * prizes.length);
    const baseRotation = 360 * 5; // 5 full rotations
    const segmentAngle = 360 / prizes.length;
    const targetRotation = baseRotation + (360 - (randomIndex * segmentAngle + segmentAngle / 2));

    setRotation(targetRotation);

    setTimeout(() => {
      setSpinning(false);
      setResult(prizes[randomIndex]);
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="card-luxury p-8 max-w-md w-full relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-rose-gold/10 rounded-full"
          >
            <FiX className="text-2xl" />
          </button>

          <h2 className="text-3xl font-playfair font-bold text-center mb-6 luxury-gradient bg-clip-text text-transparent">
            🎰 Spin & Win!
          </h2>

          <div className="relative w-64 h-64 mx-auto mb-6">
            {/* Wheel */}
            <motion.div
              animate={{ rotate: rotation }}
              transition={{ duration: 4, ease: "easeOut" }}
              className="w-full h-full rounded-full border-8 border-rose-gold shadow-2xl overflow-hidden"
            >
              {prizes.map((prize, index) => (
                <div
                  key={index}
                  style={{
                    transform: `rotate(${(360 / prizes.length) * index}deg)`,
                    transformOrigin: '50% 100%',
                    backgroundColor: prize.color,
                    clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)'
                  }}
                  className="absolute w-full h-1/2 top-0 left-0"
                >
                  <span
                    className="absolute top-4 left-1/2 transform -translate-x-1/2 text-sm font-bold text-luxury-black"
                    style={{ transform: 'translateX(-50%)' }}
                  >
                    {prize.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Center Button */}
            <button
              onClick={spinWheel}
              disabled={spinning}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-rose-gold text-white rounded-full shadow-xl font-bold hover:bg-dark-gold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              SPIN
            </button>

            {/* Pointer */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-16 border-transparent border-b-red-600 z-10" />
          </div>

          {result && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center p-4 bg-rose-gold/20 rounded-lg"
            >
              <h3 className="text-2xl font-playfair font-bold text-rose-gold mb-2">
                🎉 Congratulations!
              </h3>
              <p className="text-lg">You won: {result.label}</p>
              {result.value > 0 && (
                <p className="text-sm text-gray-600 mt-2">
                  Use code: <span className="font-bold">SPIN{result.value}</span>
                </p>
              )}
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SpinWheel;
