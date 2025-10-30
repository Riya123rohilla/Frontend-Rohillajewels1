import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Hello! Welcome to Rohilla Jewels ✨ How can I help you today?', isBot: true }
  ]);
  const [input, setInput] = useState('');

  const responses = {
    'hi': 'Hello! How can I assist you with our jewelry collection?',
    'hello': 'Hi there! Welcome to Rohilla Jewels! What are you looking for?',
    'price': 'Our jewelry ranges from ₹20,000 to ₹150,000. What type of jewelry interests you?',
    'shipping': 'We offer free shipping on orders above ₹50,000! Standard delivery takes 3-5 business days.',
    'return': 'We have a 30-day return policy for all unworn jewelry. Would you like to know more?',
    'gold': 'We have stunning gold jewelry in 18K and 22K. Would you like to see our gold collection?',
    'diamond': 'Our diamond collection features certified stones. Check out our diamond rings and necklaces!',
    'help': 'I can help you with product info, shipping, returns, pricing, and recommendations!',
    'default': 'I\'m here to help! You can ask about our products, shipping, returns, or get recommendations. 💎'
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);

    // Simple bot response logic
    const lowercaseInput = input.toLowerCase();
    let botResponse = responses.default;

    for (const [key, value] of Object.entries(responses)) {
      if (lowercaseInput.includes(key)) {
        botResponse = value;
        break;
      }
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 500);

    setInput('');
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-rose-gold rounded-full shadow-2xl flex items-center justify-center text-white text-2xl hover:bg-dark-gold transition-colors"
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-40 w-96 h-[500px] card-luxury flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="bg-rose-gold text-white p-4 rounded-t-xl">
              <h3 className="font-playfair font-bold text-xl">Rohilla Jewels Assistant</h3>
              <p className="text-sm opacity-90">Always here to help ✨</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      msg.isBot
                        ? 'bg-rose-gold/10 text-gray-800'
                        : 'bg-rose-gold text-white'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-rose-gold/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold"
                />
                <button
                  onClick={handleSend}
                  className="p-2 bg-rose-gold text-white rounded-lg hover:bg-dark-gold transition-colors"
                >
                  <FiSend className="text-xl" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
