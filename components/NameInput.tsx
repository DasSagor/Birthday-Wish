
import React, { useState } from 'react';

interface NameInputProps {
  onSubmit: (name: string) => void;
}

const NameInput: React.FC<NameInputProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="text-center p-8 bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl animate-fadeIn">
      <h1 className="text-3xl md:text-5xl font-bold mb-4">A Special Birthday Surprise!</h1>
      <p className="mb-6 text-lg">Enter your name to reveal your wish!</p>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name Here"
          className="w-full max-w-xs px-4 py-3 text-gray-800 bg-white/80 rounded-full border-2 border-transparent focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-300 transition-all"
          required
        />
        <button
          type="submit"
          className="px-8 py-3 bg-pink-500 text-white font-bold rounded-full hover:bg-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg animate-bounce"
        >
          Click to Open Surprise
        </button>
      </form>
    </div>
  );
};

export default NameInput;
