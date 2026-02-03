import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Package, ShoppingBag, Users, DollarSign, Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Admin = () => {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'games',
    platform: 'PlayStation 5',
    genre: 'Action',
    image: '',
    stock: '10',
    is_preowned: false,
    condition: '',
    trailer_url: ''
  });

  useEffect(() => {
    if (!user || !user.is_admin) {
      navigate('/');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [statsRes, productsRes, ordersRes] = await Promise.all([
        axios.get(`${API}/admin/stats`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API}/products`),
        axios.get(`${API}/orders`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setStats(statsRes.data);
      setProducts(productsRes.data);
      setOrders(ordersRes.data);
    } catch (error) {
      console.error('Failed to fetch admin data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...productForm,
        price: parseFloat(productForm.price),
        stock: parseInt(productForm.stock)
      };

      if (editingProduct) {
        await axios.put(`${API}/products/${editingProduct.id}`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Product updated!');
      } else {
        await axios.post(`${API}/products`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Product created!');
      }

      setShowProductModal(false);
      setEditingProduct(null);
      setProductForm({
        name: '',
        description: '',
        price: '',
        category: 'games',
        platform: 'PlayStation 5',
        genre: 'Action',
        image: '',
        stock: '10',
        is_preowned: false,
        condition: '',
        trailer_url: ''
      });
      fetchData();
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API}/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Product deleted!');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      platform: product.platform || 'PlayStation 5',
      genre: product.genre || 'Action',
      image: product.image,
      stock: product.stock.toString(),
      is_preowned: product.is_preowned,
      condition: product.condition || '',
      trailer_url: product.trailer_url || ''
    });
    setShowProductModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-orbitron font-bold text-4xl sm:text-5xl" data-testid="admin-title">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ADMIN DASHBOARD
            </span>
          </h1>
          <Button
            onClick={() => {
              setEditingProduct(null);
              setShowProductModal(true);
            }}
            className="font-rajdhani font-bold bg-primary hover:bg-primary/80 text-black rounded-sm"
            data-testid="add-product-button"
          >
            <Plus className="w-5 h-5 mr-2" />
            ADD PRODUCT
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12" data-testid="stats-section">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-8 h-8 text-primary" />
              <span className="text-3xl font-orbitron font-bold text-white" data-testid="stat-products">
                {stats.total_products}
              </span>
            </div>
            <p className="text-sm font-rajdhani text-muted-foreground">TOTAL PRODUCTS</p>
          </div>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <ShoppingBag className="w-8 h-8 text-secondary" />
              <span className="text-3xl font-orbitron font-bold text-white" data-testid="stat-orders">
                {stats.total_orders}
              </span>
            </div>
            <p className="text-sm font-rajdhani text-muted-foreground">TOTAL ORDERS</p>
          </div>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-accent" />
              <span className="text-3xl font-orbitron font-bold text-white" data-testid="stat-users">
                {stats.total_users}
              </span>
            </div>
            <p className="text-sm font-rajdhani text-muted-foreground">TOTAL USERS</p>
          </div>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-green-500" />
              <span className="text-3xl font-orbitron font-bold text-white" data-testid="stat-revenue">
                ₹{stats.total_revenue.toFixed(0)}
              </span>
            </div>
            <p className="text-sm font-rajdhani text-muted-foreground">TOTAL REVENUE</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="products-section">
            <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">PRODUCTS</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {products.slice(0, 10).map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 border border-white/10 rounded-sm p-3"
                  data-testid={`admin-product-${product.id}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-sm"
                  />
                  <div className="flex-1">
                    <h3 className="font-rajdhani font-bold text-sm text-foreground">{product.name}</h3>
                    <p className="text-xs text-muted-foreground font-exo">
                      ₹{product.price} | Stock: {product.stock}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEditProduct(product)}
                      variant="ghost"
                      size="icon"
                      className="text-primary hover:text-primary/80"
                      data-testid={`edit-product-${product.id}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDeleteProduct(product.id)}
                      variant="ghost"
                      size="icon"
                      className="text-accent hover:text-accent/80"
                      data-testid={`delete-product-${product.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-6" data-testid="orders-section">
            <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">RECENT ORDERS</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {orders.slice(0, 10).map((order) => (
                <Link
                  key={order.id}
                  to={`/orders/${order.id}`}
                  className="block border border-white/10 hover:border-primary/50 transition-all rounded-sm p-3"
                  data-testid={`admin-order-${order.id}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-rajdhani font-bold text-sm text-foreground">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                      <p className="text-xs text-muted-foreground font-exo">
                        {order.items.length} items
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-sm text-xs font-rajdhani font-bold ${
                      order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                      order.status === 'delivered' ? 'bg-green-500/20 text-green-500' :
                      'bg-blue-500/20 text-blue-500'
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="font-orbitron font-bold text-primary">₹{order.total.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent className="bg-card border-border backdrop-blur-xl max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="product-modal">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-2xl text-center bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {editingProduct ? 'EDIT PRODUCT' : 'ADD PRODUCT'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleProductSubmit} className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Product Name</Label>
                <Input
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  required
                  className="bg-input border-border focus:border-primary rounded-sm"
                  data-testid="product-name-input"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Price (₹)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  required
                  className="bg-input border-border focus:border-primary rounded-sm"
                  data-testid="product-price-input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-rajdhani text-foreground">Description</Label>
              <textarea
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                required
                rows={3}
                className="w-full bg-input border border-border focus:border-primary rounded-sm p-2 text-foreground"
                data-testid="product-description-input"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Category</Label>
                <Select value={productForm.category} onValueChange={(value) => setProductForm({ ...productForm, category: value })}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="product-category-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="consoles">Consoles</SelectItem>
                    <SelectItem value="games">Games</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Platform</Label>
                <Select value={productForm.platform} onValueChange={(value) => setProductForm({ ...productForm, platform: value })}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="product-platform-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="PlayStation 5">PlayStation 5</SelectItem>
                    <SelectItem value="Xbox Series X">Xbox Series X</SelectItem>
                    <SelectItem value="Nintendo Switch">Nintendo Switch</SelectItem>
                    <SelectItem value="PC">PC</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Genre</Label>
                <Select value={productForm.genre} onValueChange={(value) => setProductForm({ ...productForm, genre: value })}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="product-genre-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Action">Action</SelectItem>
                    <SelectItem value="Adventure">Adventure</SelectItem>
                    <SelectItem value="RPG">RPG</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                    <SelectItem value="Racing">Racing</SelectItem>
                    <SelectItem value="Fighting">Fighting</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-rajdhani text-foreground">Image URL</Label>
              <Input
                value={productForm.image}
                onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                required
                placeholder="https://..."
                className="bg-input border-border focus:border-primary rounded-sm"
                data-testid="product-image-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Stock</Label>
                <Input
                  type="number"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  required
                  className="bg-input border-border focus:border-primary rounded-sm"
                  data-testid="product-stock-input"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-rajdhani text-foreground">Condition</Label>
                <Select
                  value={productForm.is_preowned ? 'preowned' : 'new'}
                  onValueChange={(value) => setProductForm({ ...productForm, is_preowned: value === 'preowned' })}
                >
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="product-condition-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="preowned">Pre-Owned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full font-rajdhani font-bold bg-primary hover:bg-primary/80 text-black rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.5)]"
              data-testid="product-submit-button"
            >
              {editingProduct ? 'UPDATE PRODUCT' : 'CREATE PRODUCT'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;