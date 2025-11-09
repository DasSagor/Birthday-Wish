import React, { useState, useRef, useCallback, useEffect } from 'react';
import NameInput from './components/NameInput';
import WishCard from './components/WishCard';

const MuteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .89-1.077 1.337-1.707.707L5.586 15z" clipRule="evenodd" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
  </svg>
);

const UnmuteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .89-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

function App() {
  const [name, setName] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.play().catch(error => {
          console.error("Audio play failed:", error);
          // If play fails (e.g., user hasn't interacted), sync state
          setIsPlaying(false);
        });
      } else {
        audio.pause();
      }
    }
  }, [isPlaying]);

  const handleNameSubmit = useCallback((submittedName: string) => {
    setName(submittedName);
    setIsSubmitted(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 13;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch(error => {
          console.error("Audio playback failed directly:", error);
          setIsPlaying(false);
        });
      }
    }
  }, []);

  const handleReset = useCallback(() => {
    setIsSubmitted(false);
    setName('');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-tr from-pink-400 via-purple-500 to-yellow-400 text-white p-4">
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={toggleMusic} 
          className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors"
          aria-label={isPlaying ? "Mute music" : "Unmute music"}
        >
          {isPlaying ? <UnmuteIcon /> : <MuteIcon />}
        </button>
      </div>

      <audio ref={audioRef} loop>
        <source src="https://music.youtube.com/watch?v=5u4xTa3LR2U" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {!isSubmitted ? (
        <NameInput onSubmit={handleNameSubmit} />
      ) : (
        <WishCard name={name} onReset={handleReset} />
      )}
    </div>
  );
}

export default App;
