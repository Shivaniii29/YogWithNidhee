import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 23,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 text-teal-900 py-3 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-center gap-4 flex-wrap">
        <Clock className="animate-pulse" size={24} />
        <span className="font-bold text-lg">
          LIMITED TIME OFFER ENDS IN:
        </span>

        <div className="flex gap-3">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div
              key={unit}
              className="bg-teal-900 text-yellow-400 px-3 py-1 rounded-lg min-w-[60px] text-center"
            >
              <div className="font-extrabold text-xl">
                {value.toString().padStart(2, '0')}
              </div>
              <div className="text-xs uppercase">{unit}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
