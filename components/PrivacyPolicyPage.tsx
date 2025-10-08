
import React from 'react';

interface PrivacyPolicyPageProps {
    onBack: () => void;
}

const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
    return (
        <main className="bg-white min-h-screen animate-fade-in">
            <div className="container mx-auto px-6 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-wellness-charcoal">Privacy Policy</h1>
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
                        <p>Welcome to SlimPath. Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>

                        <h2 className="text-wellness-charcoal">Information We Collect</h2>
                        <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
                        <ul>
                            <li><strong>Log and Usage Data:</strong> Our servers automatically collect standard log information when you access the Site, such as your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the Site.</li>
                            <li><strong>AI Health Assistant:</strong> When you interact with our AI Health Assistant, we process the questions you ask to provide a response. We do not store personally identifiable information from these conversations. Please do not share sensitive personal health information with the AI assistant.</li>
                        </ul>

                        <h2 className="text-wellness-charcoal">How We Use Your Information</h2>
                        <p>Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
                        <ul>
                            <li>Improve our website and offerings.</li>
                            <li>Operate and maintain the AI Health Assistant.</li>
                            <li>Monitor and analyze usage and trends to improve your experience with the Site.</li>
                        </ul>

                        <h2 className="text-wellness-charcoal">Affiliate Disclosure</h2>
                        <p>SlimPath is an affiliate marketing website. We may earn a commission if you click on a link or make a purchase using the links provided on this site. This comes at no additional cost to you. These affiliate partners may have their own privacy policies, and we encourage you to review them.</p>

                        <h2 className="text-wellness-charcoal">Third-Party Services</h2>
                        <p>Our AI Health Assistant is powered by third-party services (such as Google's Gemini API). Your interactions with these features are governed by the privacy policy of the company providing it. We do not control and are not responsible for the content or privacy practices of these third parties.</p>

                        <h2 className="text-wellness-charcoal">Security of Your Information</h2>
                        <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>

                        <h2 className="text-wellness-charcoal">Children's Privacy</h2>
                        <p>Our website is not intended for children under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If we become aware that we have collected personal information from a child under age 13 without verification of parental consent, we will take steps to remove that information from our servers.</p>
                        
                        <h2 className="text-wellness-charcoal">Changes to This Privacy Policy</h2>
                        <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>

                        <h2 className="text-wellness-charcoal">Contact Us</h2>
                        <p>If you have questions or comments about this Privacy Policy, please contact us at: <a href="mailto:contact@slimpath.com" className="text-wellness-green hover:underline">contact@slimpath.com</a></p>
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

export default PrivacyPolicyPage;
