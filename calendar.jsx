import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Twitter, Instagram, Linkedin } from 'lucide-react';
import Header from './Header.jsx';
import { createPageUrl } from '@/lib/utils';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-ornmo-bg text-white flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow animate-fadeIn">
        {children}
      </main>

      <footer className="bg-ornmo-bg border-t border-white/10 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <Link to={createPageUrl('/')} className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-ornmo-gold" />
                <span className="text-xl font-bold text-white tracking-wide">ORNMO</span>
              </Link>
              <p className="text-ornmo-sage max-w-sm">
                Sanctuary in the Heart of the City. Professional-grade shared massage chairs for urban spaces.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('/how-it-works')} className="text-ornmo-sage hover:text-ornmo-gold transition-colors">How It Works</Link></li>
                <li><Link to={createPageUrl('/our-story')} className="text-ornmo-sage hover:text-ornmo-gold transition-colors">Our Story</Link></li>
                <li><Link to={createPageUrl('/partner')} className="text-ornmo-sage hover:text-ornmo-gold transition-colors">Partner With Us</Link></li>
                <li><Link to={createPageUrl('/contact')} className="text-ornmo-sage hover:text-ornmo-gold transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-ornmo-sage hover:text-ornmo-gold transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-ornmo-sage hover:text-ornmo-gold transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-ornmo-sage hover:text-ornmo-gold transition-colors"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ornmo-sage">
            <p>&copy; {new Date().getFullYear()} ORNMO. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to={createPageUrl('/privacy')} className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to={createPageUrl('/terms')} className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;