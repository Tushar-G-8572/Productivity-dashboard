import { useEffect, useState } from "react";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  const speed = Math.floor(Math.random() * 10) || 3;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          onComplete(); // 🔥 tell App loader is done
          return 100;
        }
        return prev + 1;
      });
    }, speed * 5);

    return () => clearInterval(interval);
  }, [onComplete, speed]);

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-10 w-[90%] max-w-md shadow-2xl">
        
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-2">
          Productivity Dashboard
        </h1>
        <p className="text-center text-gray-300 mb-8 text-sm">
          Loading your daily insights…
        </p>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-100 ease-out shadow-[0_0_15px_rgba(16,185,129,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage */}
        <p className="text-center mt-4 text-emerald-400 font-semibold text-lg tracking-wide">
          {progress}%
        </p>

        {/* Sub text */}
        <p className="text-center text-gray-400 text-xs mt-2 animate-pulse">
          Preparing your workspace…
        </p>
      </div>
    </div>
  );
};

export default Loader;
