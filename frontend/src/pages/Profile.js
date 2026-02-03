import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Package, User as UserIcon, Mail, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Profile = () => {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-orbitron font-bold text-4xl sm:text-5xl mb-8" data-testid="profile-title">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            MY PROFILE
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="profile-info">
            <div className="flex items-center justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <UserIcon className="w-12 h-12 text-black" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="font-rajdhani font-bold text-2xl text-center text-white mb-6" data-testid="profile-name">
                  {user.name}
                </h2>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-exo text-foreground" data-testid="profile-email">{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="font-exo text-foreground" data-testid="profile-phone">{user.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="orders-section">
              <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">ORDER HISTORY</h2>

              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
              ) : orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <Link
                      key={order.id}
                      to={`/orders/${order.id}`}
                      className="block border border-white/10 hover:border-primary/50 transition-all rounded-sm p-4"
                      data-testid={`order-${order.id}`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-rajdhani font-bold text-foreground">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                          <p className="text-sm text-muted-foreground font-exo">
                            {format(new Date(order.created_at), 'MMM dd, yyyy')}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-sm text-xs font-rajdhani font-bold ${
                          order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                          order.status === 'delivered' ? 'bg-green-500/20 text-green-500' :
                          'bg-blue-500/20 text-blue-500'
                        }`}>
                          {order.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground font-exo">
                          {order.items.length} item{order.items.length > 1 ? 's' : ''}
                        </p>
                        <p className="font-orbitron font-bold text-lg text-primary">
                          ₹{order.total.toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12" data-testid="no-orders">
                  <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground font-exo mb-4">No orders yet</p>
                  <Link to="/products">
                    <Button className="font-rajdhani font-bold bg-primary hover:bg-primary/80 text-black rounded-sm">
                      START SHOPPING
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;