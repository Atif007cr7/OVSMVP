
import React from 'react';
import { FOOTER_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-gray text-brand-light-gray py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-brand-white font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-brand-white transition-colors text-sm">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
             <h3 className="text-brand-white font-semibold mb-4">Products</h3>
              <ul className="space-y-2 mb-6">
                {['OVSX', 'For Travel Agents', 'Security', 'Transparency', 'Visa Pre Approval', 'Enterprise'].map((link) => (
                    <li key={link}><a href="#" className="hover:text-brand-white transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
              <div className="flex space-x-2">
                <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png" alt="App Store" className="h-10" /></a>
                <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/2560px-Google_Play_Store_badge_EN.svg.png" alt="Google Play" className="h-10" /></a>
              </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} OVS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
