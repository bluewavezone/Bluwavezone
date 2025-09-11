import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
// Removed unused icons to satisfy linter

const About: React.FC = () => {

  const emailAddress = 'admin@bluewavezone.co.za';
  const mailtoHref = `mailto:${emailAddress}?subject=${encodeURIComponent('Blue Wave Zone enquiry')}`;
  const [copied, setCopied] = useState(false);
  const [canLottieEl, setCanLottieEl] = useState(false);
  const [canLordEl, setCanLordEl] = useState(false);
  const [lottieAssetOk, setLottieAssetOk] = useState(false);

  useEffect(() => {
    // Check for custom elements after scripts load
    try {
      // @ts-ignore
      const hasLottie = typeof customElements !== 'undefined' && !!customElements.get('lottie-player');
      // @ts-ignore
      const hasLord = typeof customElements !== 'undefined' && !!customElements.get('lord-icon');
      setCanLottieEl(hasLottie);
      setCanLordEl(hasLord);
    } catch (_) {
      setCanLottieEl(false);
      setCanLordEl(false);
    }
    // Also verify the lottie JSON is reachable (prevents warning icon fallback in prod)
    fetch('/images/wired-outline-177-envelope-send-in-assembly.json', { method: 'GET' })
      .then((res) => setLottieAssetOk(res.ok))
      .catch(() => setLottieAssetOk(false));
  }, []);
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
      <section className="bg-gradient-to-b from-gray-50 via-white to-gray-50 py-20">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="animated-border-brown rounded-2xl"
          >
            <div className="animated-border-inner bg-white/95 p-8 md:p-10 rounded-2xl shadow-lg ring-1 ring-gray-100">
              <div className="text-center mb-8">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 overflow-hidden">
                {canLottieEl && lottieAssetOk ? (
                  // Lottie local JSON animation
                  <lottie-player
                    src="/images/wired-outline-177-envelope-send-in-assembly.json"
                    background="transparent"
                    speed="1"
                    loop
                    autoplay
                    style={{ width: '40px', height: '40px' }}
                    aria-label="Animated mail icon"
                  />
                ) : canLordEl ? (
                  // Lordicon CDN fallback
                  <lord-icon
                    src="https://cdn.lordicon.com/mrdiiocb.json"
                    trigger="loop"
                    colors="primary:#7a4e2b,secondary:#b07b55"
                    style={{ width: '28px', height: '28px' }}
                    aria-label="Animated mail icon"
                  />
                ) : (
                  // Static SVG fallback
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-teal-600">
                    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                )}
              </div>
              <h2 className="text-3xl font-bold text-[var(--color-brown)] mb-2">Contact Us</h2>
              <p className="text-gray-600">Send us your inquiries or document requests</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 px-3 py-1 text-xs font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                  </svg>
                  Response: &lt; 24h
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1 text-xs font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M3 5h18M3 12h18M3 19h18"/>
                  </svg>
                  Mon–Fri
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1 text-xs font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  South Africa
                </span>
              </div>
            </div>
            <div className="w-full flex flex-col items-center gap-5">
              <p className="text-gray-700 text-center">
                If you wish to contact us with a query or request use the following email address:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <a href={mailtoHref} className="font-mono text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-md hover:bg-teal-100 transition-colors" title="Email us">
                  {emailAddress}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 active:scale-[0.99] transition"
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
                {copied && (
                  <span className="text-teal-700 text-sm font-medium">Copied!</span>
                )}
                <span className="sr-only" aria-live="polite">{copied ? 'Email copied to clipboard' : ''}</span>
              </div>

              <p className="text-gray-700 text-center mt-2">
                Provide us with your personal and contact details, the name of your company or business plus the reason for your communication.
              </p>
              <p className="text-gray-700 text-center">
                We will get back to you as soon as possible.
              </p>

              
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;