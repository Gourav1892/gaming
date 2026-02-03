import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Zap, Shield, Truck, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import ProductCard from '../components/ProductCard';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setFeaturedProducts(response.data.slice(0, 8));
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1763986365305-109ad3ddbf2b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZ2FtZSUyMGNvbnNvbGUlMjBjb250cm9sbGVyJTIwbmVvbnxlbnwwfHx8fDE3NzAxMzE0NjV8MA&ixlib=rb-4.1.0&q=85"
            alt="Gaming Controller"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="font-orbitron font-black text-5xl sm:text-6xl lg:text-7xl mb-6 animate-glow" data-testid="hero-title">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              NEXT-GEN
            </span>
            <br />
            <span className="text-white">GAMING ZONE</span>
          </h1>
          <p className="font-exo text-lg sm:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Discover the ultimate collection of consoles, games, and accessories. Buy new, trade pre-owned, or rent your favorites.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" data-testid="hero-shop-button">
              <Button className="font-rajdhani font-bold text-lg px-8 py-6 bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:scale-105">
                SHOP NOW
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/products?is_preowned=true" data-testid="hero-preowned-button">
              <Button className="font-rajdhani font-bold text-lg px-8 py-6 bg-secondary hover:bg-secondary/80 text-white rounded-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(112,0,223,0.6)] hover:scale-105">
                PRE-OWNED DEALS
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="py-20 px-4" data-testid="features-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-black/40 backdrop-blur-md border border-white/10 hover:border-primary/50 transition-all duration-300 p-8 rounded-sm group" data-testid="feature-card-fast">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="font-rajdhani font-bold text-xl text-center text-white mb-2">FAST DELIVERY</h3>
              <p className="font-exo text-sm text-center text-muted-foreground">
                Get your games delivered in 24-48 hours across India
              </p>
            </div>

            <div className="bg-black/40 backdrop-blur-md border border-white/10 hover:border-secondary/50 transition-all duration-300 p-8 rounded-sm group" data-testid="feature-card-authentic">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-secondary/10 rounded-sm group-hover:bg-secondary/20 transition-colors">
                  <Shield className="w-8 h-8 text-secondary" />
                </div>
              </div>
              <h3 className="font-rajdhani font-bold text-xl text-center text-white mb-2">100% AUTHENTIC</h3>
              <p className="font-exo text-sm text-center text-muted-foreground">
                All products verified and sourced from official distributors
              </p>
            </div>

            <div className="bg-black/40 backdrop-blur-md border border-white/10 hover:border-accent/50 transition-all duration-300 p-8 rounded-sm group" data-testid="feature-card-returns">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-accent/10 rounded-sm group-hover:bg-accent/20 transition-colors">
                  <Truck className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="font-rajdhani font-bold text-xl text-center text-white mb-2">EASY RETURNS</h3>
              <p className="font-exo text-sm text-center text-muted-foreground">
                7-day return policy with no questions asked
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-primary/5 to-transparent" data-testid="featured-products-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-orbitron font-bold text-4xl sm:text-5xl mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                FEATURED
              </span>
              <span className="text-white"> PRODUCTS</span>
            </h2>
            <p className="font-exo text-muted-foreground">Check out our hottest deals and latest arrivals</p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/products" data-testid="view-all-products">
              <Button className="font-rajdhani font-bold text-lg px-8 py-6 bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white rounded-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]">
                VIEW ALL PRODUCTS
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4" data-testid="categories-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-orbitron font-bold text-4xl sm:text-5xl mb-4 text-white">
              SHOP BY CATEGORY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/products?category=consoles" className="group" data-testid="category-consoles">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 hover:border-primary transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1610561212775-b191f21b6998?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxmdXR1cmlzdGljJTIwZ2FtZSUyMGNvbnNvbGUlMjBjb250cm9sbGVyJTIwbmVvbnxlbnwwfHx8fDE3NzAxMzE0NjV8MA&ixlib=rb-4.1.0&q=85"
                  alt="Consoles"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-orbitron font-bold text-3xl text-white mb-2 group-hover:text-primary transition-colors">CONSOLES</h3>
                  <p className="font-exo text-sm text-foreground/80">PS5, Xbox Series X, Nintendo Switch</p>
                </div>
              </div>
            </Link>

            <Link to="/products?category=games" className="group" data-testid="category-games">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 hover:border-secondary transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1629148769165-069e8a9e8a30?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2ODh8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBnYW1lciUyMHJvb20lMjBuZW9uJTIwc2V0dXB8ZW58MHx8fHwxNzcwMTMxNDU5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Games"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-orbitron font-bold text-3xl text-white mb-2 group-hover:text-secondary transition-colors">GAMES</h3>
                  <p className="font-exo text-sm text-foreground/80">Latest releases and classics</p>
                </div>
              </div>
            </Link>

            <Link to="/products?category=accessories" className="group" data-testid="category-accessories">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 hover:border-accent transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1576990049702-8418081b420e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTN8MHwxfHNlYXJjaHwzfHxlc3BvcnRzJTIwZ2FtZXJzJTIwdG91cm5hbWVudCUyMHN0YWdlfGVufDB8fHx8MTc3MDEzMTQ3MHww&ixlib=rb-4.1.0&q=85"
                  alt="Accessories"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-orbitron font-bold text-3xl text-white mb-2 group-hover:text-accent transition-colors">ACCESSORIES</h3>
                  <p className="font-exo text-sm text-foreground/80">Controllers, headsets, cables & more</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;