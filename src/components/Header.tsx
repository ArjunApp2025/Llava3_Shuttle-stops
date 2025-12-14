import React from 'react';

// Simple hook to get current time
function useNow() {
  const [now, setNow] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

interface HeaderProps {
  lastUpdated: string;
}

const Header: React.FC<HeaderProps> = ({ lastUpdated }) => {
  const now = useNow();
  const lastUpdatedDate = new Date(lastUpdated);
  const secondsAgo = Math.floor((now.getTime() - lastUpdatedDate.getTime()) / 1000);

  return (
    <header className="bg-[#1a2332] border-b-2 border-[#3b82f6] shadow-lg px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Shuttle Stops · LAX</h1>
          <p className="text-sm text-slate-300">Real-time shuttle occupancy & accessibility</p>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-right">
            <div className="text-xl font-mono font-bold text-[#60a5fa]">
              {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="text-sm text-slate-400">Last updated: {secondsAgo}s ago</div>
          </div>
          <div className="px-4 py-2 bg-[#1e293b] rounded-lg text-sm font-medium text-slate-200 border border-slate-600">
            LAX · Terminals 1–8 / Economy Parking
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
