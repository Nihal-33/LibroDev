'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <div
          key={item.question}
          className="bg-[#FAFDFB] border border-emerald-100 rounded-xl overflow-hidden transition-all duration-300"
        >
          <button
            type="button"
            onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
            className="w-full px-5 sm:px-6 py-4 sm:py-5 flex justify-between items-center text-left font-semibold text-text hover:text-[#086959] transition-colors focus:outline-none cursor-pointer"
          >
            <span className="font-heading text-sm sm:text-base">{item.question}</span>
            <ChevronDown
              className={`h-5 w-5 text-muted shrink-0 ml-4 transition-transform duration-300 ${
                activeFaq === idx ? 'transform rotate-180 text-[#086959]' : ''
              }`}
            />
          </button>
          <div
            className={`transition-all duration-300 ease-in-out ${
              activeFaq === idx
                ? 'max-h-60 opacity-100 border-t border-emerald-100'
                : 'max-h-0 opacity-0 pointer-events-none'
            }`}
          >
            <p className="px-5 sm:px-6 py-4 sm:py-5 text-sm text-muted leading-relaxed">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
