'use client';

import { useState } from 'react';
import { FaUsers, FaLeaf, FaWater, FaAward, FaHandshake } from 'react-icons/fa';

export default function Tokenomics() {
  const [tooltip, setTooltip] = useState('');

  const slices = [
    {
      name: 'Team Base',
      color: '#ff6b6b', // coral
      icon: <FaUsers className="w-6 h-6 text-white" />,
      percent: 15,
      description: 'Tokens reserved for the core team and advisors.',
    },
    {
      name: 'Community Garden',
      color: '#4fd1c5', // teal
      icon: <FaLeaf className="w-6 h-6 text-white" />,
      percent: 60,
      description: 'Tokens for community rewards and engagement.',
    },
    {
      name: 'Liquidity Lake',
      color: '#ffd166', // soft yellow (changed from sand so it’s not white)
      icon: <FaWater className="w-6 h-6 text-white" />,
      percent: 25,
      description: 'Tokens for liquidity and exchange support.',
    },
  ];

  const tokenInfo = [
    { label: 'Name', value: 'NOVA' },
    { label: 'Symbol', value: 'NOVA' },
    { label: 'Total Supply', value: '1,000,000' },
    { label: 'Transaction Tax', value: '2%' },
  ];

  const describeArc = (x, y, radius, startAngle, endAngle) => {
    const polarToCartesian = (cx, cy, r, angle) => {
      const rad = ((angle - 90) * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    };
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${x} ${y} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
  };

  let cumulativePercent = 0;

  return (
    <section className="w-full flex flex-col items-center py-16 px-4 md:px-16 lg:px-32 bg-teal-50">
      <h2 className="text-3xl md:text-4xl font-extrabold text-teal-700 mb-8 text-center">
        Tokenomics
      </h2>

      {/* Token Info Card */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-12 w-full max-w-4xl">
        {tokenInfo.map((info, idx) => (
          <div
            key={idx}
            className="flex-1 bg-white rounded-full shadow-md p-4 flex flex-col items-center justify-center hover:shadow-lg transition"
          >
            <span className="text-gray-500 font-medium mb-1">{info.label}</span>
            <span className="text-teal-700 font-bold text-lg md:text-xl">{info.value}</span>
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      <div className="relative w-64 h-64 mb-12">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {slices.map((slice, idx) => {
            const startAngle = (cumulativePercent / 100) * 360;
            const endAngle = startAngle + (slice.percent / 100) * 360;
            const path = describeArc(100, 100, 80, startAngle, endAngle);
            cumulativePercent += slice.percent;

            return (
              <path
                key={idx}
                d={path}
                fill={slice.color}
                onMouseEnter={() => setTooltip(slice.description)}
                onMouseLeave={() => setTooltip('')}
              />
            );
          })}
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded shadow-lg text-center text-gray-700 max-w-xs">
            {tooltip}
          </div>
        )}
      </div>

      {/* Percentages below chart with icons */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-center mb-12">
        {slices.map((slice, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center bg-white rounded-full shadow-md p-4 w-28 h-28 justify-center"
          >
            {slice.icon}
            <span className="font-semibold text-gray-800 mt-2">{slice.name}</span>
            <span className="text-gray-600">{slice.percent}%</span>
          </div>
        ))}
      </div>

      {/* Animated icons / illustrations */}
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
        <div className="flex flex-col items-center text-teal-700 animate-bounce">
          <FaAward className="w-12 h-12 md:w-16 md:h-16" />
          <span className="mt-2 text-gray-800 font-medium">Rewards</span>
        </div>
        <div className="flex flex-col items-center text-coral-500 animate-bounce delay-150">
          <FaHandshake className="w-12 h-12 md:w-16 md:h-16" />
          <span className="mt-2 text-gray-800 font-medium">Partnerships</span>
        </div>
      </div>
    </section>
  );
}
