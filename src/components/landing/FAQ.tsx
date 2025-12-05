import React, { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import { CaretDown } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-medium text-white group-hover:text-white/90 transition-colors">{question}</span>
        <CaretDown 
          size={20} 
          className={`text-white/60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/70 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "How does FocusWise track my energy levels?",
      answer: "FocusWise uses a combination of manual check-ins and behavioral patterns (like typing speed, task completion rates, and time of day) to build your unique Energy Signature over time."
    },
    {
      question: "Does it integrate with Google Calendar?",
      answer: "Yes! FocusWise features two-way sync with Google Calendar, Outlook, and Apple Calendar to ensure your schedule is always up to date."
    },
    {
      question: "Is my data private?",
      answer: "Absolutely. Your data is encrypted locally and in transit. We never sell your personal data to third parties. Our business model is simple: you pay for the product, we keep your data safe."
    },
    {
      question: "Can I use FocusWise for my team?",
      answer: "Yes, our Enterprise plan includes team analytics and shared availability features designed specifically for high-performing teams."
    },
    {
      question: "Is there a mobile app?",
      answer: "Yes, FocusWise is available on iOS and Android. The mobile app is perfect for quick captures and energy check-ins on the go."
    },
    {
      question: "What happens if I miss a scheduled task?",
      answer: "No stress. The AI Chief of Staff automatically reshuffles your remaining tasks based on your priorities and available time slots."
    }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Frequently Asked Questions</h2>
          <p className="text-xl text-white/70">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <GlassCard className="max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </GlassCard>
      </div>
    </section>
  );
};

export default FAQ;
