import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Job Portal</h2>
          <p className="text-sm">
            Connecting talent with opportunities. Find your dream job or the perfect candidate today.
          </p>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/Home" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/Jobs" className="hover:text-white transition-colors">Jobs</Link></li>
            <li><Link to="/Browse" className="hover:text-white transition-colors">Browse</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
             <li><Link to="/PrivacyPolicy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
             <li><Link to="/TermsofService" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
        <p>© 2024 Unipixer. All rights reserved.</p>
        <p className="mt-2">
          Powered by <a href="https://github.com/abidazamkhan-26" className="text-[#6A38C2] hover:underline" target="_blank" rel="noopener noreferrer">Abid Khan Azam</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
