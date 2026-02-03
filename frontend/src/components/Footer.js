import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/80 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="w-6 h-6 text-primary" />
              <span className="font-orbitron font-bold text-lg text-white">CONSOLEHUB</span>
            </div>
            <p className="text-sm text-muted-foreground font-exo">
              Your ultimate destination for console gaming gear, pre-owned deals, and next-gen gaming experience.
            </p>
          </div>

          <div>
            <h3 className="font-rajdhani font-bold text-lg text-white mb-4">SHOP</h3>
            <ul className="space-y-2">
              <li><Link to="/products?category=consoles" className="text-sm text-muted-foreground hover:text-primary transition-colors">Consoles</Link></li>
              <li><Link to="/products?category=games" className="text-sm text-muted-foreground hover:text-primary transition-colors">Games</Link></li>
              <li><Link to="/products?category=accessories" className="text-sm text-muted-foreground hover:text-primary transition-colors">Accessories</Link></li>
              <li><Link to="/products?is_preowned=true" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pre-Owned</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-rajdhani font-bold text-lg text-white mb-4">SUPPORT</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Shipping Info</Link></li>
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Returns</Link></li>
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-rajdhani font-bold text-lg text-white mb-4">CONTACT</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span>support@consolehub.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary mt-1" />
                <span>123 Gaming Street, Tech City, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground font-exo">
            © 2025 ConsoleHub. All rights reserved. Built for gamers, by gamers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;