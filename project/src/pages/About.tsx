import React, { useState } from 'react';
import { motion } from 'framer-motion';
// Removed unused icons to satisfy linter

const About: React.FC = () => {

  const emailAddress = 'admin@bluewavezone.co.za';
  const [copied, setCopied] = useState(false);
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  // Define FAQ type
  type FAQ = {
    question: string;
    answer: string;
    isOpen?: boolean;
  };

  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      question: "What makes our research unique?",
      answer: "Our research focuses on extracting beneficial bacteria from pristine soil environments, using cutting-edge biotechnology to develop sustainable solutions.",
      isOpen: false
    },
    {
      question: "How do we ensure quality?",
      answer: "We maintain the highest standards of scientific rigor and environmental responsibility in all our research and development processes.",
      isOpen: false
    },
    {
      question: "What industries do we serve?",
      answer: "Our research has applications across agriculture, industrial biotechnology, environmental remediation, and human health sectors.",
      isOpen: false
    },
    {
      question: "How can I get involved?",
      answer: "We welcome collaborations with researchers, industry partners, and institutions. Contact us to discuss potential partnerships.",
      isOpen: false
    }
  ]);

  return (
    <div className="pt-32 px-4">
      {/* First Section - Two Columns */}
      <section className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Animated Heading and Image */}
          <div>
            <motion.h1 
              className="text-5xl font-bold mb-8 text-[var(--color-brown)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: {
                  duration: 0.8,
                  ease: [0.6, -0.05, 0.01, 0.99]
                }
              }}
            >
              About Us
            </motion.h1>
            <div className="mt-8 rounded-xl overflow-hidden shadow-lg">
              <img 
                src="/images/soil-research-analysis.jpg" 
                alt="Soil research and analysis" 
                className="w-full h-auto max-h-[300px] object-cover" 
              />
            </div>
          </div>
          
          {/* Right Column - FAQ Section */}
          <div>
            <motion.h2 
              className="text-3xl font-bold mb-4 text-[var(--color-brown)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: {
                  duration: 0.8,
                  delay: 0.2
                }
              }}
            >
              Our Purpose
            </motion.h2>
            <p className="text-lg text-gray-700 mb-6">
              Blue Wave Zone is committed to extract beneficial bacteria from the rhizosphere of pure soil to foster innovative practices in agriculture, drive sustainability in industry, and facilitate breakthroughs in medical sciences.
            </p>
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md">
                  <button 
                    className="flex justify-between items-center w-full text-left p-4 focus:outline-none"
                    onClick={() => {
                      const updatedFaqs = [...faqs];
                      updatedFaqs[index] = { ...faq, isOpen: !faq.isOpen };
                      setFaqs(updatedFaqs);
                    }}
                    aria-expanded={faq.isOpen}
                  >
                    <span className="font-medium text-gray-800">{faq.question}</span>
                    <span className={`transform transition-transform duration-300 text-teal-600 ${faq.isOpen ? 'rotate-180' : ''}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 9L12 16L5 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${faq.isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    style={{
                      transitionProperty: 'max-height, opacity',
                      willChange: 'max-height, opacity'
                    }}
                  >
                    <div className="px-4 pb-4 pt-1 text-gray-600">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Card Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[var(--color-brown)] mb-2">Contact Us</h2>
              <p className="text-gray-600">Send us your inquiries or document requests</p>
            </div>
            <div className="w-full flex flex-col items-center gap-3">
              <p className="text-gray-700 text-center">
                If you wish to contact us with a query or request use the following email address:
              </p>
              <div className="flex items-center gap-2">
                <a href={`mailto:${emailAddress}`} className="text-teal-700 font-medium">
                  {emailAddress}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                  aria-label="Copy email address"
                  title={copied ? 'Copied!' : 'Copy email address'}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                  <span className="ml-2">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-gray-700 text-center mt-2">
                Provide us with your personal and contact details, the name of your company or business plus the reason for your communication.
              </p>
              <p className="text-gray-700 text-center">
                We will get back to you as soon as possible.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;