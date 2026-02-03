import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Star, Package, Truck, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Failed to fetch product', error);
      toast.error('Product not found');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}/reviews`);
      setReviews(response.data);
    } catch (error) {
      console.error('Failed to fetch reviews', error);
    }
  };

  const handleAddToCart = async () => {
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

  const handleBuyNow = async () => {
    if (!user) {
      toast.error('Please login to purchase');
      return;
    }
    try {
      await addToCart(product.id);
      navigate('/cart');
    } catch (error) {
      toast.error('Failed to proceed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) return null;

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div className="relative aspect-square bg-black/40 backdrop-blur-md border border-white/10 rounded-sm overflow-hidden" data-testid="product-image">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.is_preowned && (
              <div className="absolute top-4 left-4 bg-secondary/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                <span className="text-sm font-rajdhani font-bold text-white">PRE-OWNED</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="font-orbitron font-bold text-3xl sm:text-4xl text-white mb-2" data-testid="product-name">
                {product.name}
              </h1>
              {product.platform && (
                <p className="text-lg font-rajdhani text-primary" data-testid="product-platform">{product.platform}</p>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(avgRating) ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-exo" data-testid="review-count">
                ({reviews.length} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-orbitron font-bold text-primary" data-testid="product-price">
                ₹{product.price}
              </span>
              {product.is_preowned && (
                <span className="text-lg text-muted-foreground font-exo line-through">
                  ₹{(product.price * 1.5).toFixed(2)}
                </span>
              )}
            </div>

            <p className="font-exo text-foreground/80 leading-relaxed" data-testid="product-description">
              {product.description}
            </p>

            {product.genre && (
              <div>
                <span className="text-sm font-rajdhani text-muted-foreground">Genre: </span>
                <span className="text-sm font-exo text-foreground" data-testid="product-genre">{product.genre}</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Package className={`w-5 h-5 ${product.stock > 0 ? 'text-green-500' : 'text-accent'}`} />
              <span className={`font-rajdhani font-bold ${product.stock > 0 ? 'text-green-500' : 'text-accent'}`} data-testid="product-stock">
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 font-rajdhani font-bold text-lg py-6 bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] disabled:opacity-50"
                data-testid="add-to-cart-button"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                ADD TO CART
              </Button>
              <Button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 font-rajdhani font-bold text-lg py-6 bg-secondary hover:bg-secondary/80 text-white rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(112,0,223,0.5)] disabled:opacity-50"
                data-testid="buy-now-button"
              >
                BUY NOW
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div className="text-center">
                <Truck className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-xs font-rajdhani text-muted-foreground">Fast Delivery</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 text-secondary mx-auto mb-2" />
                <p className="text-xs font-rajdhani text-muted-foreground">100% Authentic</p>
              </div>
              <div className="text-center">
                <Package className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-xs font-rajdhani text-muted-foreground">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="reviews-section">
          <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">CUSTOMER REVIEWS</h2>
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-white/10 pb-4 last:border-0" data-testid={`review-${review.id}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
                      />
                    ))}
                  </div>
                  <p className="font-exo text-foreground/80">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground font-exo">No reviews yet. Be the first to review this product!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;