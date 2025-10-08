import React from 'react';

interface TermsPageProps {
    onBack: () => void;
}

const TermsPage: React.FC<TermsPageProps> = ({ onBack }) => {
    return (
        <main className="bg-white min-h-screen animate-fade-in">
            <div className="container mx-auto px-6 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-wellness-charcoal">Terms of Service</h1>
                            <p className="text-lg text-gray-500 mt-2">Last updated: {new Date().toLocaleDateString()}</p>
                        </div>
                        <button
                            onClick={onBack}
                            className="bg-slate-100 text-wellness-charcoal font-semibold mt-4 md:mt-0 py-2 px-6 rounded-lg hover:bg-slate-200 transition-colors duration-300 flex items-center space-x-2 self-start md:self-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span>Back to Home</span>
                        </button>
                    </div>

                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                        <p>Welcome to SlimPath. By accessing or using our website, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, you must not use our website.</p>

                        <h2 className="text-wellness-charcoal">Use of Website</h2>
                        <p>This website is intended to provide information related to health, wellness, and weight loss. The content provided is for informational purposes only and is not intended as a substitute for professional medical advice, diagnosis, or treatment.</p>

                        <h2 className="text-wellness-charcoal">Affiliate Disclosure</h2>
                        <p>SlimPath is an affiliate marketing website. We may earn a commission if you click on a product link and make a purchase. This comes at no extra cost to you. Our recommendations are based on our research and belief in the quality and value of the products, not on the commission we receive.</p>
                        
                        <h2 className="text-wellness-charcoal">AI Health Assistant</h2>
                        <p>Our AI Health Assistant is designed to provide general information. It is not a medical professional. You must not rely on the information provided by the AI assistant as an alternative to medical advice from your doctor or other professional healthcare provider. Always seek the advice of a qualified health provider with any questions you may have regarding a medical condition.</p>
                        
                        <h2 className="text-wellness-charcoal">Intellectual Property</h2>
                        <p>All content on this website, including articles, graphics, logos, and text, is the property of SlimPath and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or transmit any of the content without our prior written permission.</p>

                        <h2 className="text-wellness-charcoal">Disclaimer of Warranties</h2>
                        <p>The website is provided on an "as is" and "as available" basis. SlimPath makes no warranties, expressed or implied, regarding the operation of the site or the information, content, or materials included on the site. You expressly agree that your use of the site is at your sole risk.</p>
                        
                        <h2 className="text-wellness-charcoal">Limitation of Liability</h2>
                        <p>In no event shall SlimPath, nor its directors, employees, or partners, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the website.</p>

                        <h2 className="text-wellness-charcoal">Changes to These Terms</h2>
                        <p>We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new Terms of Service on this page. Your continued use of the website after any such changes constitutes your acceptance of the new terms.</p>

                        <h2 className="text-wellness-charcoal">Contact Us</h2>
                        <p>If you have any questions about these Terms, please contact us at: <a href="mailto:contact@slimpath.com" className="text-wellness-green hover:underline">contact@slimpath.com</a></p>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes fade-in {
                  from { opacity: 0; transform: translateY(10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                  animation: fade-in 0.5s ease-out forwards;
                }
                .prose h2 {
                  margin-top: 2em;
                  margin-bottom: 1em;
                }
            `}</style>
        </main>
    );
};

export default TermsPage;