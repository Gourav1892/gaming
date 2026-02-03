import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    try {
      await addToCart(product.id);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <Link to={`/products/${product.id}`} data-testid={`product-card-${product.id}`}>
      <div className="group relative bg-black/40 backdrop-blur-md border border-white/10 hover:border-primary/50 transition-all duration-300 rounded-sm overflow-hidden h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {product.is_preowned && (
            <div className="absolute top-2 left-2 bg-secondary/90 backdrop-blur-sm px-3 py-1 rounded-sm">
              <span className="text-xs font-rajdhani font-bold text-white">PRE-OWNED</span>
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-accent font-orbitron font-bold text-lg">OUT OF STOCK</span>
            </div>
          )}
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-rajdhani font-bold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            {product.platform && (
              <p className="text-sm text-muted-foreground font-exo">{product.platform}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-orbitron font-bold text-primary">₹{product.price}</span>
            </div>
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              size="icon"
              className="bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] disabled:opacity-50"
              data-testid={`add-to-cart-${product.id}`}
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;