import React, { useState } from 'react';

const faqData = [
  {
    question: "How do you choose the products you feature?",
    answer: "We meticulously research and select products based on scientific evidence, user reviews, and brand reputation. Our goal is to recommend tools that are not only effective but also safe and supportive of a sustainable, long-term wellness journey."
  },
  {
    question: "Is the advice from the AI Health Assistant a substitute for professional medical advice?",
    answer: "Absolutely not. Our AI assistant provides general health and wellness information for educational purposes only. It is not a medical professional. You should always consult with a qualified healthcare provider for any medical advice, diagnosis, or treatment."
  },
  {
    question: "How does this website make money?",
    answer: "SlimPath is an affiliate marketing website. This means that if you click on a product link and make a purchase, we may earn a small commission at no extra cost to you. This helps us maintain the site and continue creating helpful content."
  },
  {
    question: "I'm new here. Where should I start?",
    answer: "Welcome to SlimPath! We recommend starting by exploring our 'Latest Articles' to gain foundational knowledge. Then, check out our 'Curated Tools' for products that might support your goals. Don't forget to use our AI Health Assistant for any quick questions you might have along the way!"
  }
];

const FAQItem: React.FC<{
  item: { question: string; answer: string };
  isOpen: boolean;
  onClick: () => void;
}> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-200 py-4">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-wellness-charcoal focus:outline-none"
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-wellness-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}
      >
        <p className="text-gray-600 leading-relaxed">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-wellness-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-wellness-charcoal">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600 mt-2">Got questions? We've got answers. Explore our FAQ to learn more about SlimPath, our products, and our approach to wellness.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;