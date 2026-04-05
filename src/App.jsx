import { useState, useEffect } from 'react'
import './App.css'

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

function App() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isFocus, setIsFocus] = useState(true);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Switch mode
      const nextIsFocus = !isFocus;
      setIsFocus(nextIsFocus);
      setTimeLeft(nextIsFocus ? FOCUS_TIME : BREAK_TIME);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isFocus]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIsFocus(true);
    setTimeLeft(FOCUS_TIME);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentColorClass = isFocus ? 'text-teal-400' : 'text-violet-400';
  const currentBgClass = isFocus ? 'bg-teal-500 hover:bg-teal-600' : 'bg-violet-500 hover:bg-violet-600';

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] w-[90%] max-w-md mx-auto aspect-[4/5] ring-1 ring-slate-700/50">
      <div className={`text-2xl font-bold tracking-widest uppercase mb-8 transition-colors duration-500 ${currentColorClass}`}>
        {isFocus ? "Focus Session" : "Break Time"}
      </div>
      
      <div className="text-8xl font-mono font-light tracking-tighter mb-16 drop-shadow-md text-white transition-all duration-300">
        {formatTime(timeLeft)}
      </div>

      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className={`w-32 py-4 rounded-full text-white text-lg font-semibold transition-all duration-300 shadow-lg ${currentBgClass} transform hover:-translate-y-1 active:translate-y-0 active:scale-95`}
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className="w-32 py-4 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-200 text-lg font-semibold transition-all duration-300 shadow-lg transform hover:-translate-y-1 active:translate-y-0 active:scale-95 border border-slate-600"
        >
          Reset
        </button>
      </div>
      
      <div className="mt-12 text-sm text-slate-400/80 font-medium tracking-wide">
        {isFocus ? "Stay focused, stay productive." : "Relax and recharge."}
      </div>
    </div>
  )
}

export default App
