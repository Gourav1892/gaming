import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CreditCard, Wallet, Building2, Banknote } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Checkout = () => {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const { cart, clearCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [shippingInfo, setShippingInfo] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    if (!cart?.items || cart.items.length === 0) {
      navigate('/cart');
      return;
    }
    fetchCartProducts();
  }, []);

  const fetchCartProducts = async () => {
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
    }
  };

  const total = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  const handleInputChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderItems = products.map(p => ({
        product_id: p.id,
        name: p.name,
        price: p.price,
        quantity: p.quantity,
        image: p.image
      }));

      const response = await axios.post(
        `${API}/orders`,
        {
          items: orderItems,
          total: total,
          payment_method: paymentMethod,
          shipping_address: shippingInfo
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${response.data.id}`);
    } catch (error) {
      console.error('Failed to place order', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: Wallet },
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'netbanking', name: 'Net Banking', icon: Building2 },
    { id: 'cod', name: 'Cash on Delivery', icon: Banknote }
  ];

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-orbitron font-bold text-4xl sm:text-5xl mb-8" data-testid="checkout-title">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            CHECKOUT
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="shipping-form">
              <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">SHIPPING INFORMATION</h2>
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="font-rajdhani text-foreground">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={shippingInfo.name}
                      onChange={handleInputChange}
                      required
                      className="bg-input border-border focus:border-primary rounded-sm"
                      data-testid="shipping-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="font-rajdhani text-foreground">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={shippingInfo.phone}
                      onChange={handleInputChange}
                      required
                      className="bg-input border-border focus:border-primary rounded-sm"
                      data-testid="shipping-phone"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address" className="font-rajdhani text-foreground">Address</Label>
                  <Input
                    id="address"
                    name="address"
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    required
                    className="bg-input border-border focus:border-primary rounded-sm"
                    data-testid="shipping-address"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city" className="font-rajdhani text-foreground">City</Label>
                    <Input
                      id="city"
                      name="city"
                      value={shippingInfo.city}
                      onChange={handleInputChange}
                      required
                      className="bg-input border-border focus:border-primary rounded-sm"
                      data-testid="shipping-city"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state" className="font-rajdhani text-foreground">State</Label>
                    <Input
                      id="state"
                      name="state"
                      value={shippingInfo.state}
                      onChange={handleInputChange}
                      required
                      className="bg-input border-border focus:border-primary rounded-sm"
                      data-testid="shipping-state"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pincode" className="font-rajdhani text-foreground">Pincode</Label>
                    <Input
                      id="pincode"
                      name="pincode"
                      value={shippingInfo.pincode}
                      onChange={handleInputChange}
                      required
                      className="bg-input border-border focus:border-primary rounded-sm"
                      data-testid="shipping-pincode"
                    />
                  </div>
                </div>
              </form>
            </div>

            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="payment-methods">
              <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">PAYMENT METHOD</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-4 rounded-sm border-2 transition-all duration-300 ${
                        paymentMethod === method.id
                          ? 'border-primary bg-primary/10'
                          : 'border-white/10 hover:border-white/30'
                      }`}
                      data-testid={`payment-method-${method.id}`}
                    >
                      <Icon className={`w-8 h-8 mx-auto mb-2 ${
                        paymentMethod === method.id ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                      <p className={`font-rajdhani font-bold text-sm ${
                        paymentMethod === method.id ? 'text-primary' : 'text-foreground'
                      }`}>
                        {method.name}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6 sticky top-24" data-testid="order-summary">
              <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">ORDER SUMMARY</h2>
              
              <div className="space-y-3 mb-6">
                {products.map((product) => (
                  <div key={product.id} className="flex justify-between text-sm">
                    <span className="font-exo text-muted-foreground">
                      {product.name} x{product.quantity}
                    </span>
                    <span className="font-rajdhani font-bold text-foreground">
                      ₹{(product.price * product.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-6 pt-4 border-t border-white/10">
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
                  <span className="font-orbitron font-bold text-2xl text-primary" data-testid="order-total">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full font-rajdhani font-bold text-lg py-6 bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.5)]"
                data-testid="place-order-button"
              >
                {loading ? 'PROCESSING...' : 'PLACE ORDER'}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4 font-exo">
                Note: Payment is currently in demo mode. Your order will be placed successfully.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;