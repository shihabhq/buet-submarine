import React from 'react';

const ShipMarquee = ({ backgroundColor = 'bg-blue-100' }: { backgroundColor?: string }) => {
  // 8 ship emojis/symbols repeated for continuous scrolling
  const ships = ['🚢', '🛳️', '⛴️', '🚤', '⛵', '🛥️'];

  return (
    <div className={`${backgroundColor} py-6 pb-0 overflow-hidden`}>
      <div className="relative flex">
        {/* First set of ships */}
        <div className="flex animate-marquee whitespace-nowrap">
          {ships.map((ship, index) => (
            <span
              key={`ship-1-${index}`}
              className="mx-12 text-6xl opacity-80"
              style={{ color: '#60A5FA' }} // Same blue color for all
            >
              {ship}
            </span>
          ))}
        </div>
        
        {/* Duplicate set for seamless loop */}
        <div className="flex animate-marquee whitespace-nowrap" aria-hidden="true">
          {ships.map((ship, index) => (
            <span
              key={`ship-2-${index}`}
              className="mx-12 text-6xl opacity-80"
              style={{ color: '#60A5FA' }} // Same blue color for all
            >
              {ship}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ShipMarquee;