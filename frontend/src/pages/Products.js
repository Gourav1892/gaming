import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    platform: searchParams.get('platform') || '',
    genre: searchParams.get('genre') || '',
    is_preowned: searchParams.get('is_preowned') || ''
  });

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.platform) params.append('platform', filters.platform);
      if (filters.genre) params.append('genre', filters.genre);
      if (filters.is_preowned) params.append('is_preowned', filters.is_preowned);
      if (searchTerm) params.append('search', searchTerm);

      const response = await axios.get(`${API}/products?${params.toString()}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const clearFilters = () => {
    setFilters({ category: '', platform: '', genre: '', is_preowned: '' });
    setSearchTerm('');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-orbitron font-bold text-4xl sm:text-5xl mb-4" data-testid="products-title">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ALL PRODUCTS
            </span>
          </h1>
          <p className="font-exo text-muted-foreground">Browse our complete collection of gaming gear</p>
        </div>

        <div className="mb-8 space-y-4">
          <form onSubmit={handleSearch} className="flex gap-2" data-testid="search-form">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for games, consoles, accessories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border focus:border-primary rounded-sm"
                data-testid="search-input"
              />
            </div>
            <Button
              type="submit"
              className="font-rajdhani font-bold bg-primary hover:bg-primary/80 text-black rounded-sm"
              data-testid="search-button"
            >
              SEARCH
            </Button>
          </form>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-sm p-4" data-testid="filters-section">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-5 h-5 text-primary" />
              <h2 className="font-rajdhani font-bold text-lg text-white">FILTERS</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-rajdhani text-foreground mb-2">Category</label>
                <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="filter-category">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value=" ">All Categories</SelectItem>
                    <SelectItem value="consoles">Consoles</SelectItem>
                    <SelectItem value="games">Games</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-rajdhani text-foreground mb-2">Platform</label>
                <Select value={filters.platform} onValueChange={(value) => handleFilterChange('platform', value)}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="filter-platform">
                    <SelectValue placeholder="All Platforms" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value=" ">All Platforms</SelectItem>
                    <SelectItem value="PlayStation 5">PlayStation 5</SelectItem>
                    <SelectItem value="Xbox Series X">Xbox Series X</SelectItem>
                    <SelectItem value="Nintendo Switch">Nintendo Switch</SelectItem>
                    <SelectItem value="PC">PC</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-rajdhani text-foreground mb-2">Genre</label>
                <Select value={filters.genre} onValueChange={(value) => handleFilterChange('genre', value)}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="filter-genre">
                    <SelectValue placeholder="All Genres" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value=" ">All Genres</SelectItem>
                    <SelectItem value="Action">Action</SelectItem>
                    <SelectItem value="Adventure">Adventure</SelectItem>
                    <SelectItem value="RPG">RPG</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                    <SelectItem value="Racing">Racing</SelectItem>
                    <SelectItem value="Fighting">Fighting</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-rajdhani text-foreground mb-2">Condition</label>
                <Select value={filters.is_preowned} onValueChange={(value) => handleFilterChange('is_preowned', value)}>
                  <SelectTrigger className="bg-input border-border rounded-sm" data-testid="filter-condition">
                    <SelectValue placeholder="All Conditions" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value=" ">All Conditions</SelectItem>
                    <SelectItem value="false">New</SelectItem>
                    <SelectItem value="true">Pre-Owned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4">
              <Button
                onClick={clearFilters}
                variant="outline"
                className="font-rajdhani font-bold border-primary text-primary hover:bg-primary/10 rounded-sm"
                data-testid="clear-filters-button"
              >
                CLEAR FILTERS
              </Button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20" data-testid="no-products">
            <p className="text-muted-foreground font-exo text-lg">No products found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;