import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API}/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(response.data);
    } catch (error) {
      console.error('Failed to fetch order', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground font-exo">Order not found</p>
      </div>
    );
  }

  const statusSteps = [
    { id: 'pending', label: 'Order Placed', icon: Package },
    { id: 'processing', label: 'Processing', icon: Clock },
    { id: 'shipped', label: 'Shipped', icon: Truck },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle }
  ];

  const currentStepIndex = statusSteps.findIndex(step => step.id === order.status);

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="font-orbitron font-bold text-3xl sm:text-4xl mb-2" data-testid="order-title">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ORDER #{order.id.slice(0, 8).toUpperCase()}
            </span>
          </h1>
          <p className="text-muted-foreground font-exo">
            Placed on {format(new Date(order.created_at), 'MMMM dd, yyyy')}
          </p>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6 mb-8" data-testid="order-status">
          <h2 className="font-rajdhani font-bold text-xl text-white mb-6">ORDER STATUS</h2>
          <div className="flex justify-between items-center">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= currentStepIndex;
              return (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-colors ${
                    isActive ? 'bg-primary text-black' : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className={`text-xs font-rajdhani font-bold text-center ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {step.label}
                  </p>
                  {index < statusSteps.length - 1 && (
                    <div className={`h-1 w-full mt-6 absolute left-1/2 -translate-x-1/2 -z-10 ${
                      index < currentStepIndex ? 'bg-primary' : 'bg-muted'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="shipping-info">
            <h2 className="font-rajdhani font-bold text-xl text-white mb-4">SHIPPING ADDRESS</h2>
            <div className="space-y-2 text-sm font-exo text-foreground">
              <p>{order.shipping_address.name}</p>
              <p>{order.shipping_address.phone}</p>
              <p>{order.shipping_address.address}</p>
              <p>{order.shipping_address.city}, {order.shipping_address.state} - {order.shipping_address.pincode}</p>
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="payment-info">
            <h2 className="font-rajdhani font-bold text-xl text-white mb-4">PAYMENT METHOD</h2>
            <p className="text-sm font-exo text-foreground capitalize">{order.payment_method.replace('_', ' ')}</p>
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="order-items">
          <h2 className="font-rajdhani font-bold text-xl text-white mb-6">ORDER ITEMS</h2>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex gap-4 border-b border-white/10 pb-4 last:border-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-sm"
                />
                <div className="flex-1">
                  <h3 className="font-rajdhani font-bold text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground font-exo">Quantity: {item.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-orbitron font-bold text-primary">₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
            <div className="flex justify-between">
              <span className="font-exo text-muted-foreground">Subtotal</span>
              <span className="font-rajdhani font-bold text-foreground">₹{order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-exo text-muted-foreground">Shipping</span>
              <span className="font-rajdhani font-bold text-green-500">FREE</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10">
              <span className="font-rajdhani font-bold text-lg text-white">Total</span>
              <span className="font-orbitron font-bold text-2xl text-primary" data-testid="order-total">
                ₹{order.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;