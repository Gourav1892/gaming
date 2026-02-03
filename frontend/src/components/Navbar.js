import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, Gamepad2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Button } from './ui/button';
import AuthModal from './AuthModal';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/60 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-3 group" data-testid="nav-logo">
              <div className="relative">
                <Gamepad2 className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/40 transition-all" />
              </div>
              <span className="text-xl font-orbitron font-bold tracking-widest bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                CONSOLE<span className="text-white">HUB</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link to="/products" className="font-rajdhani font-semibold text-foreground/80 hover:text-primary transition-colors" data-testid="nav-products">
                PRODUCTS
              </Link>
              <Link to="/products?category=consoles" className="font-rajdhani font-semibold text-foreground/80 hover:text-primary transition-colors" data-testid="nav-consoles">
                CONSOLES
              </Link>
              <Link to="/products?category=games" className="font-rajdhani font-semibold text-foreground/80 hover:text-primary transition-colors" data-testid="nav-games">
                GAMES
              </Link>
              <Link to="/products?category=accessories" className="font-rajdhani font-semibold text-foreground/80 hover:text-primary transition-colors" data-testid="nav-accessories">
                ACCESSORIES
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/cart" className="relative" data-testid="nav-cart">
                <Button variant="ghost" size="icon" className="relative hover:text-primary transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>

              {user ? (
                <div className="hidden md:flex items-center gap-2">
                  <Link to={user.is_admin ? "/admin" : "/profile"} data-testid="nav-profile">
                    <Button variant="ghost" size="icon" className="hover:text-primary transition-colors">
                      <User className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleLogout}
                    className="hover:text-accent transition-colors"
                    data-testid="nav-logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowAuthModal(true)}
                  className="hidden md:flex font-rajdhani font-bold tracking-wider bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.5)]"
                  data-testid="nav-login"
                >
                  LOGIN
                </Button>
              )}

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden"
                data-testid="nav-mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl" data-testid="mobile-menu">
            <div className="px-4 py-4 space-y-3">
              <Link to="/products" className="block font-rajdhani font-semibold text-foreground hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
                PRODUCTS
              </Link>
              <Link to="/products?category=consoles" className="block font-rajdhani font-semibold text-foreground hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
                CONSOLES
              </Link>
              <Link to="/products?category=games" className="block font-rajdhani font-semibold text-foreground hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
                GAMES
              </Link>
              <Link to="/products?category=accessories" className="block font-rajdhani font-semibold text-foreground hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
                ACCESSORIES
              </Link>
              {user ? (
                <>
                  <Link to={user.is_admin ? "/admin" : "/profile"} className="block font-rajdhani font-semibold text-foreground hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
                    PROFILE
                  </Link>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="block w-full text-left font-rajdhani font-semibold text-foreground hover:text-accent transition-colors py-2">
                    LOGOUT
                  </button>
                </>
              ) : (
                <Button
                  onClick={() => { setShowAuthModal(true); setMobileMenuOpen(false); }}
                  className="w-full font-rajdhani font-bold tracking-wider bg-primary hover:bg-primary/80 text-black rounded-sm"
                >
                  LOGIN
                </Button>
              )}
            </div>
          </div>
        )}
      </nav>

      <AuthModal open={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};

export default Navbar;