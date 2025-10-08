import React from 'react';
import Logo from './Logo';

// Simple SVG components for social icons
const FacebookIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
);

const TwitterIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049 1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.795 2.013 10.148 2 12.315 2zm-1.161 1.043c-2.396 0-2.71 0-3.66.05-1.004.045-1.61.196-2.09.373a3.843 3.843 0 00-1.38 1.023 3.843 3.843 0 00-1.023 1.38c-.177.48-.328 1.086-.373 2.09-.05 1.004-.05 1.308-.05 3.702s0 2.698.05 3.702c.045 1.004.196 1.61.373 2.09a3.843 3.843 0 001.023 1.38 3.843 3.843 0 001.38 1.023c.48.177 1.086.328 2.09.373 1.004.05 1.308.05 3.702.05s2.698 0 3.702-.05c1.004-.045 1.61-.196 2.09-.373a3.843 3.843 0 001.38-1.023 3.843 3.843 0 001.023-1.38c.177-.48.328-1.086.373-2.09.05-1.004.05-1.308.05-3.702s0-2.698-.05-3.702c-.045-1.004-.196-1.61-.373-2.09a3.843 3.843 0 00-1.023-1.38 3.843 3.843 0 00-1.38-1.023c-.48-.177-1.086-.328-2.09-.373-.95-.043-1.266-.05-3.66-.05zm2.844 2.893a4.102 4.102 0 100 8.204 4.102 4.102 0 000-8.204zm0 6.162a2.058 2.058 0 110-4.116 2.058 2.058 0 010 4.116zM17.487 5.922a.96.96 0 100 1.92.96.96 0 000-1.92z" clipRule="evenodd" />
    </svg>
);


interface FooterProps {
  onNavigate: (view: 'main') => void;
  onNavigatePrivacy: () => void;
  onNavigateTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, onNavigatePrivacy, onNavigateTerms }) => {

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, action: () => void) => {
    e.preventDefault();
    action();
  };

  return (
    <footer id="contact" className="bg-slate-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Logo className="text-xl mb-4" />
            <p className="text-slate-400">Your trusted partner in health and wellness.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" onClick={(e) => handleClick(e, () => onNavigate('main'))} className="text-slate-400 hover:text-emerald-400">Home</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, onNavigatePrivacy)} className="text-slate-400 hover:text-emerald-400">Privacy Policy</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, onNavigateTerms)} className="text-slate-400 hover:text-emerald-400">Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-emerald-400">Contact</a></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-emerald-400" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400" aria-label="X"><TwitterIcon /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} SlimPath. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;