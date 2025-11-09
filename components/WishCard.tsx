
import React from 'react';

interface WishCardProps {
  name: string;
  onReset: () => void;
}

const Balloon: React.FC<{ color: string; position: string; delay: string }> = ({ color, position, delay }) => (
    <div 
        className={`absolute w-16 h-20 md:w-24 md:h-28 rounded-full animate-float ${position} ${color}`} 
        style={{ animationDelay: delay }}
    >
        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-4 h-4 bg-inherit rounded-b-full"></div>
    </div>
);

const Confetti: React.FC<{ color: string; position: string; delay: string; duration: string }> = ({ color, position, delay, duration }) => (
    <div 
        className={`absolute w-2 h-4 ${color} animate-confetti-fall ${position}`}
        style={{ animationDelay: delay, animationDuration: duration }}
    ></div>
);


const WishCard: React.FC<WishCardProps> = ({ name, onReset }) => {
    const balloons = [
        { color: 'bg-red-400', position: 'bottom-[-10rem] left-[10%]', delay: '0s' },
        { color: 'bg-blue-400', position: 'bottom-[-10rem] left-[20%]', delay: '2s' },
        { color: 'bg-green-400', position: 'bottom-[-10rem] left-[60%]', delay: '5s' },
        { color: 'bg-yellow-400', position: 'bottom-[-10rem] left-[80%]', delay: '3s' },
        { color: 'bg-purple-400', position: 'bottom-[-10rem] left-[90%]', delay: '7s' },
    ];
    
    const confettiPieces = Array.from({ length: 50 }).map((_, i) => ({
        color: ['bg-pink-500', 'bg-yellow-400', 'bg-green-400', 'bg-blue-400', 'bg-purple-500'][Math.floor(Math.random() * 5)],
        position: `left-[${Math.random() * 100}%]`,
        delay: `${Math.random() * 5}s`,
        duration: `${3 + Math.random() * 2}s`
    }));


  return (
    <div className="relative w-full h-full flex items-center justify-center">
        {balloons.map((b, i) => <Balloon key={i} {...b} />)}
        {confettiPieces.map((c, i) => <Confetti key={i} {...c} />)}
      
        <div className="relative z-10 text-center p-8 md:p-12 bg-white/25 backdrop-blur-xl rounded-2xl shadow-2xl max-w-lg animate-fadeIn border border-white/30">
        <h2 className="font-dancing-script text-5xl md:text-7xl mb-4 text-gray-800 drop-shadow-lg">Happy Birthday,</h2>
        <h1 className="font-dancing-script text-6xl md:text-8xl mb-6 text-pink-600 drop-shadow-lg">{name}!</h1>
        <p className="text-lg md:text-xl text-gray-700 font-semibold mb-8">
        Wishing you a day filled with joy, laughter, and endless smiles! 🎂💖
        </p>
        <button
            onClick={onReset}
            className="px-8 py-3 bg-purple-500 text-white font-bold rounded-full hover:bg-purple-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
            Make Another Wish
        </button>
        </div>
    </div>
  );
};

export default WishCard;
