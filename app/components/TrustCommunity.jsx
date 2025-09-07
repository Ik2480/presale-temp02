'use client';

import Image from 'next/image';
import { FaTelegramPlane, FaDiscord } from 'react-icons/fa';

export default function TrustCommunity() {
  const testimonials = [
    { name: 'Umar', text: 'NOVA community is amazing!\nI learned so much.' },
    { name: 'Absar', text: 'Joining the presale was easy.\nVery transparent process.' },
    { name: 'Waleed', text: 'Great support.\nFriendly members all around.' },
    { name: 'Eshal', text: 'Excited to be here!\nThe NOVA journey looks bright.' },
  ];

  const roadmap = [
    { phase: 'Phase I', title: 'Build Foundation', description: 'Establish core team and project goals.' },
    { phase: 'Phase II', title: 'Community Growth', description: 'Engage early adopters and whitelist members.' },
    { phase: 'Phase III', title: 'Launch', description: 'Token launch and exchange listings.' },
    { phase: 'Phase IV', title: 'Expansion', description: 'Add features and strategic partnerships.' },
  ];

  return (
    <section className="w-full flex flex-col items-center py-16 px-4 md:px-16 lg:px-32 bg-sand-50">
      <h2 className="text-3xl md:text-4xl font-extrabold text-teal-700 mb-12 text-center">
        Our Community
      </h2>

      {/* Testimonials simplified, no background */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12 w-full max-w-4xl">
        {testimonials.map((t, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <div className="w-14 h-14 relative rounded-full overflow-hidden shadow-md flex-shrink-0">
              <Image
                src={`/team/image${idx + 1}.webp`}
                alt={t.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-semibold text-teal-700 text-sm mb-1">
                {t.name}
              </span>
              <p className="text-gray-700 text-sm leading-snug whitespace-pre-line">
                {t.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Optional Video Snippet */}
      <div className="w-full max-w-2xl mb-12">
        <div className="w-full h-56 md:h-72 bg-gray-200 flex items-center justify-center text-gray-500 font-semibold rounded-lg">
          Video Snippet Placeholder
        </div>
      </div>

      {/* Telegram/Discord Preview */}
      <div className="w-full flex flex-col md:flex-row gap-8 mb-12">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <FaTelegramPlane className="text-teal-500 w-5 h-5" />
            <span className="font-semibold text-gray-800">Telegram Preview</span>
          </div>
          <ul className="flex flex-col gap-1 text-gray-700 text-sm">
            <li>- Welcome to the NOVA community!</li>
            <li>- Remember to complete your whitelist registration.</li>
            <li>- AMA session tomorrow at 5 PM.</li>
          </ul>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <FaDiscord className="text-coral-500 w-5 h-5" />
            <span className="font-semibold text-gray-800">Discord Preview</span>
          </div>
          <ul className="flex flex-col gap-1 text-gray-700 text-sm">
            <li>- @moderator: Welcome everyone!</li>
            <li>- New partnerships announced today.</li>
            <li>- Voting for community features is open.</li>
          </ul>
        </div>
      </div>

      {/* Roadmap timeline simplified */}
      <div className="w-full flex flex-col md:flex-row justify-center gap-8">
        {roadmap.map((phase, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center text-center">
            <span className="text-teal-700 font-bold mb-1">{phase.phase}</span>
            <h3 className="font-semibold text-gray-800 mb-1">{phase.title}</h3>
            <p className="text-gray-600 text-sm">{phase.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
