'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/Card';
import { Input } from '@/components/Input';
import { Badge } from '@/components/Badge';
import { Coffee, Search, ShoppingCart, Plus, Minus, Star, MapPin, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { productApi, outletApi } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

interface Product {
  id: string;
  name: string;
  category: string;
  category_display: string;
  base_price: string;
  image_url: string | null;
  description: string | null;
  global_active: boolean;
}

interface Outlet {
  id: string;
  name: string;
  address: string;
  is_active: boolean;
}

const categories = ['All', 'MOCKTAILS', 'MILKSHAKES', 'REFRESHERS', 'SNACKS', 'WAFFLES'];

export default function MenuPage() {
  const router = useRouter();
  const { outletId, orderType, clearCart } = useCartStore();
  const { logout, isAuthenticated } = useAuthStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [selectedOutlet, setSelectedOutlet] = useState<string>(outletId || '');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { items, addItem, updateQuantity, removeItem, getTotalAmount } = useCartStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/customer/login');
      return;
    }

    if (!outletId || !orderType) {
      router.push('/customer/select-context');
      return;
    }

    loadOutlets();
    loadProducts();
  }, [isAuthenticated, outletId, orderType, router]);

  useEffect(() => {
    if (selectedOutlet) {
      loadProducts();
    }
  }, [selectedCategory, selectedOutlet]);

  const loadOutlets = async () => {
    try {
      const response = await outletApi.getAll();
      if (response.data.success && response.data.data) {
        const activeOutlets = response.data.data.filter((outlet: Outlet) => outlet.is_active);
        setOutlets(activeOutlets);
        if (!selectedOutlet && activeOutlets.length > 0) {
          setSelectedOutlet(activeOutlets[0].id);
        }
      }
    } catch (error: any) {
      toast.error('Failed to load outlets');
      console.error(error);
    }
  };

  const loadProducts = async () => {
    if (!selectedOutlet) return;
    
    setIsLoading(true);
    try {
      const params: any = { outletId: selectedOutlet };
      if (selectedCategory !== 'All') {
        params.category = selectedCategory;
      }
      
      const response = await productApi.getAll(params);
      if (response.data.success && response.data.data) {
        setProducts(response.data.data);
      }
    } catch (error: any) {
      toast.error('Failed to load products');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCartQuantity = (productId: string) => {
    const item = items.find((i) => i.productId === productId);
    return item?.quantity || 0;
  };

  const handleAddToCart = (product: Product) => {
    if (!outletId || !orderType) {
      toast.error('Please select order context first');
      router.push('/customer/select-context');
      return;
    }

    addItem({
      productId: product.id,
      productName: product.name,
      basePrice: parseFloat(product.base_price),
      quantity: 1,
      customizations: {},
      totalPrice: parseFloat(product.base_price),
    });
    toast.success('Added to cart!');
  };

  const handleQuantityChange = (productId: string, change: number) => {
    const currentQuantity = getCartQuantity(productId);
    const newQuantity = currentQuantity + change;

    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = getTotalAmount();

  const handleLogout = () => {
    logout();
    clearCart();
    router.push('/customer/login');
  };

  if (!isAuthenticated || !outletId || !orderType) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-700 bg-gray-800/95 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                Boba Cheers
              </span>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link href="/customer/cart">
                <Button variant="primary" size="md" className="relative bg-orange-500 hover:bg-orange-600">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="hidden sm:inline ml-2">Cart</span>
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {cartItemsCount}
                    </span>
                  )}
                </Button>
              </Link>
              <Button variant="outline" size="md" onClick={handleLogout} className="border-gray-600 text-gray-300">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Browse Menu
          </h1>
          <p className="text-gray-400">
            {orderType === 'DINE_IN' ? 'Dine-In' : 'Takeaway'} • {outlets.find(o => o.id === outletId)?.name || 'Outlet'}
          </p>
        </div>

        {/* Outlet Selector */}
        {outlets.length > 1 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-brand-brown-700 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Select Outlet
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {outlets.map((outlet) => (
                <button
                  key={outlet.id}
                  onClick={() => setSelectedOutlet(outlet.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    selectedOutlet === outlet.id
                      ? 'bg-brand-green-600 text-white shadow-medium'
                      : 'bg-white text-brand-brown-700 border border-brand-cream-200 hover:border-brand-green-300'
                  }`}
                >
                  {outlet.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <Input
            type="text"
            placeholder="Search menu items..."
            icon={<Search className="w-5 h-5" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-gray-800 border-gray-700 text-white"
          />

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-800 text-gray-300 border border-gray-700 hover:border-gray-600'
                }`}
              >
                {category === 'All' ? 'All' : category.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">⏳</div>
            <p className="text-gray-400">Loading menu...</p>
          </div>
        )}

        {/* Menu Grid */}
        {!isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const quantity = getCartQuantity(product.id);
              return (
                <Link key={product.id} href={`/customer/products/${product.id}`}>
                  <Card variant="glass" className="overflow-hidden cursor-pointer bg-gray-800 border-gray-700 hover:border-gray-600">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl flex items-center justify-center text-5xl">
                          {product.image_url ? (
                            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover rounded-2xl" />
                          ) : (
                            '🧋'
                          )}
                        </div>
                        <Badge variant="default" className="bg-gray-700 text-gray-300">
                          {product.category_display}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl text-white">{product.name}</CardTitle>
                      <CardDescription className="text-gray-400">{product.description || 'Delicious item'}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-orange-500">
                          ${parseFloat(product.base_price).toFixed(2)}
                        </div>
                        
                        {quantity > 0 ? (
                          <div className="flex items-center gap-2" onClick={(e) => e.preventDefault()}>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleQuantityChange(product.id, -1);
                              }}
                              className="border-gray-600 text-gray-300"
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-bold text-white w-8 text-center">
                              {quantity}
                            </span>
                            <Button
                              variant="primary"
                              size="icon"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleQuantityChange(product.id, 1);
                              }}
                              className="bg-orange-500 hover:bg-orange-600"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="primary"
                            size="md"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                            className="bg-orange-500 hover:bg-orange-600"
                          >
                            <Plus className="w-4 h-4" />
                            <span className="ml-1">Add</span>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}

        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              No items found
            </h3>
            <p className="text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Floating Cart Summary */}
      {cartItemsCount > 0 && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <Link href="/customer/cart">
            <Card variant="glass" className="p-4 shadow-strong bg-gray-800 border-gray-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  {cartItemsCount}
                </div>
                <div>
                  <div className="text-sm text-gray-400">Cart Total</div>
                  <div className="text-2xl font-bold text-white">
                    ${cartTotal.toFixed(2)}
                  </div>
                </div>
                <Button variant="primary" size="md" className="bg-orange-500 hover:bg-orange-600">
                  Checkout
                </Button>
              </div>
            </Card>
          </Link>
        </div>
      )}
    </div>
  );
}
