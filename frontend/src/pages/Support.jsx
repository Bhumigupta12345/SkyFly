import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Send } from 'lucide-react';

const faqs = [
  {
    question: "What is your baggage policy?",
    answer: "Every passenger is allowed one carry-on bag and one personal item for free. Checked baggage fees vary depending on the route and fare class. Platinum members receive two free checked bags."
  },
  {
    question: "How do I cancel or change my flight?",
    answer: "You can modify your booking by navigating to the Dashboard and entering your email. Depending on your ticket type, cancellation fees may apply. Changes made within 24 hours of booking are free of charge."
  },
  {
    question: "How early should I arrive at the airport?",
    answer: "We recommend arriving at least 2 hours before domestic flights and 3 hours before international flights to ensure enough time for security and check-in."
  },
  {
    question: "Are pets allowed in the cabin?",
    answer: "Small dogs and cats can travel in the cabin with you for a fee, provided they fit in a carrier under the seat in front of you. Larger pets must travel in the cargo hold."
  }
];

function Support() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    if (openFaq === index) setOpenFaq(null);
    else setOpenFaq(index);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container mt-8"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Support Center</h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          How can we help you today? Search our FAQs or reach out to our customer service team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* FAQs */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-panel p-4 overflow-hidden">
                <button 
                  className="w-full flex justify-between items-center text-left font-bold text-lg"
                  onClick={() => toggleFaq(idx)}
                >
                  {faq.question}
                  <ChevronDown 
                    className={`transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-primary' : 'text-muted'}`} 
                  />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 text-muted border-t border-glass pt-4"
                      style={{ borderColor: 'rgba(255,255,255,0.05)' }}
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
          <form className="glass-panel p-6" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group mb-4">
              <label className="input-label">Your Name</label>
              <input type="text" className="input-field" placeholder="John Doe" required />
            </div>
            
            <div className="input-group mb-4">
              <label className="input-label">Email Address</label>
              <input type="email" className="input-field" placeholder="john@example.com" required />
            </div>
            
            <div className="input-group mb-4">
              <label className="input-label">Subject</label>
              <select className="input-field bg-black/50" required>
                <option value="">Select a topic...</option>
                <option value="booking">Existing Booking Inquiry</option>
                <option value="baggage">Baggage Question</option>
                <option value="feedback">Feedback / Complaint</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="input-group mb-6">
              <label className="input-label">Message</label>
              <textarea className="input-field" rows="4" placeholder="How can we assist you?" required></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary w-full flex items-center justify-center gap-2">
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>

      </div>
    </motion.div>
  );
}

export default Support;
