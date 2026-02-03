import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, removeFromCart, fetchCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchCartProducts();
  }, [cart]);

  const fetchCartProducts = async () => {
    if (!cart?.items || cart.items.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      const productPromises = cart.items.map(item =>
        axios.get(`${API}/products/${item.product_id}`)
      );
      const responses = await Promise.all(productPromises);
      const productsData = responses.map((res, idx) => ({
        ...res.data,
        quantity: cart.items[idx].quantity
      }));
      setProducts(productsData);
    } catch (error) {
      console.error('Failed to fetch cart products', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      toast.success('Removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const total = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-orbitron font-bold text-4xl sm:text-5xl mb-8" data-testid="cart-title">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            SHOPPING CART
          </span>
        </h1>

        {products.length === 0 ? (
          <div className="text-center py-20" data-testid="empty-cart">
            <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-rajdhani text-2xl text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground font-exo mb-6">Add some awesome games and gear!</p>
            <Link to="/products">
              <Button className="font-rajdhani font-bold bg-primary hover:bg-primary/80 text-black rounded-sm">
                START SHOPPING
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-4 flex gap-4"
                  data-testid={`cart-item-${product.id}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-sm"
                  />
                  <div className="flex-1">
                    <Link to={`/products/${product.id}`}>
                      <h3 className="font-rajdhani font-bold text-lg text-foreground hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    {product.platform && (
                      <p className="text-sm text-muted-foreground font-exo">{product.platform}</p>
                    )}
                    <div className="mt-2">
                      <span className="text-xl font-orbitron font-bold text-primary">
                        ₹{product.price}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <Button
                      onClick={() => handleRemove(product.id)}
                      variant="ghost"
                      size="icon"
                      className="text-accent hover:text-accent/80"
                      data-testid={`remove-item-${product.id}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                    <div className="flex items-center gap-2 bg-input rounded-sm">
                      <span className="px-4 py-1 font-rajdhani font-bold text-foreground">
                        Qty: {product.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6 sticky top-24" data-testid="cart-summary">
                <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">ORDER SUMMARY</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="font-exo text-muted-foreground">Subtotal</span>
                    <span className="font-rajdhani font-bold text-foreground">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-exo text-muted-foreground">Shipping</span>
                    <span className="font-rajdhani font-bold text-green-500">FREE</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between">
                    <span className="font-rajdhani font-bold text-lg text-white">Total</span>
                    <span className="font-orbitron font-bold text-2xl text-primary" data-testid="cart-total">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/checkout')}
                  className="w-full font-rajdhani font-bold text-lg py-6 bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.5)]"
                  data-testid="checkout-button"
                >
                  PROCEED TO CHECKOUT
                </Button>

                <Link to="/products" className="block mt-4">
                  <Button
                    variant="outline"
                    className="w-full font-rajdhani font-bold border-primary text-primary hover:bg-primary/10 rounded-sm"
                  >
                    CONTINUE SHOPPING
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;