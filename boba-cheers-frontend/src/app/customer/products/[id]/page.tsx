'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Coffee, ArrowLeft, Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { productApi } from '@/lib/api';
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

interface CustomizationOption {
  id: string;
  label: string;
  type: 'boolean' | 'addon';
  price?: number;
}

// Mock customization options - In production, these would come from the backend
const getCustomizationOptions = (category: string): CustomizationOption[] => {
  const commonOptions: CustomizationOption[] = [
    { id: 'whip_cream', label: 'Add Whip Cream', type: 'boolean', price: 0.50 },
    { id: 'boba', label: 'Add Boba', type: 'boolean', price: 0.75 },
  ];

  const addonOptions: CustomizationOption[] = [
    { id: 'sauce_ketchup', label: 'Ketchup', type: 'addon', price: 0.25 },
    { id: 'sauce_mayo', label: 'Mayo', type: 'addon', price: 0.25 },
    { id: 'sauce_bbq', label: 'BBQ Sauce', type: 'addon', price: 0.30 },
    { id: 'dip_ranch', label: 'Ranch Dip', type: 'addon', price: 0.50 },
    { id: 'dip_cheese', label: 'Cheese Dip', type: 'addon', price: 0.50 },
  ];

  if (category === 'WAFFLES' || category === 'SNACKS') {
    return [...commonOptions, ...addonOptions];
  }

  return commonOptions;
};

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const { outletId, orderType } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [customizations, setCustomizations] = useState<Record<string, any>>({});
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/customer/login');
      return;
    }

    if (!outletId || !orderType) {
      router.push('/customer/select-context');
      return;
    }

    loadProduct();
  }, [productId, isAuthenticated, outletId, orderType, router]);

  const loadProduct = async () => {
    try {
      const response = await productApi.getById(productId);
      if (response.data.success && response.data.data) {
        setProduct(response.data.data);
      } else {
        toast.error('Product not found');
        router.push('/customer/menu');
      }
    } catch (error: any) {
      toast.error('Failed to load product');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const customizationOptions = product ? getCustomizationOptions(product.category) : [];

  const handleBooleanToggle = (optionId: string, price: number) => {
    setCustomizations((prev) => {
      const newCustomizations = { ...prev };
      if (newCustomizations[optionId]) {
        delete newCustomizations[optionId];
      } else {
        newCustomizations[optionId] = { enabled: true, price };
      }
      return newCustomizations;
    });
  };

  const handleAddonToggle = (optionId: string, price: number) => {
    setSelectedAddons((prev) => {
      if (prev.includes(optionId)) {
        return prev.filter((id) => id !== optionId);
      } else {
        return [...prev, optionId];
      }
    });

    setCustomizations((prev) => {
      const newCustomizations = { ...prev };
      if (newCustomizations.addons) {
        const addons = newCustomizations.addons as string[];
        if (addons.includes(optionId)) {
          newCustomizations.addons = addons.filter((id) => id !== optionId);
        } else {
          newCustomizations.addons = [...addons, optionId];
        }
      } else {
        newCustomizations.addons = [optionId];
      }
      return newCustomizations;
    });
  };

  const calculateTotalPrice = () => {
    if (!product) return 0;
    
    let total = parseFloat(product.base_price);
    
    // Add boolean option prices
    Object.values(customizations).forEach((custom) => {
      if (custom && typeof custom === 'object' && custom.enabled && custom.price) {
        total += custom.price;
      }
    });

    // Add addon prices
    customizationOptions.forEach((option) => {
      if (option.type === 'addon' && selectedAddons.includes(option.id) && option.price) {
        total += option.price;
      }
    });

    return total * quantity;
  };

  const handleAddToCart = () => {
    if (!product) return;

    const { addItem } = useCartStore.getState();
    
    addItem({
      productId: product.id,
      productName: product.name,
      basePrice: parseFloat(product.base_price),
      quantity,
      customizations,
      totalPrice: calculateTotalPrice(),
    });

    toast.success('Added to cart!');
    router.push('/customer/menu');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-brand-brown-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-brand-brown-900 mb-4">Product not found</h2>
          <Link href="/customer/menu">
            <Button variant="primary">Back to Menu</Button>
          </Link>
        </div>
      </div>
    );
  }

  const booleanOptions = customizationOptions.filter((opt) => opt.type === 'boolean');
  const addonOptions = customizationOptions.filter((opt) => opt.type === 'addon');

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white">
      {/* Header */}
      <header className="glass border-b border-brand-cream-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/customer/menu" className="inline-flex items-center gap-2 text-brand-brown-600 hover:text-brand-green-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Menu</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full aspect-square bg-gradient-to-br from-brand-cream-100 to-brand-cream-200 rounded-2xl flex items-center justify-center text-9xl overflow-hidden"
              >
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  '🧋'
                )}
              </motion.div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <Badge variant="default" className="mb-3">
                  {product.category_display}
                </Badge>
                <h1 className="text-4xl font-bold text-brand-brown-900 mb-3">
                  {product.name}
                </h1>
                <p className="text-lg text-brand-brown-600 mb-4">
                  {product.description || 'Delicious item from our menu'}
                </p>
                <div className="text-3xl font-bold text-brand-green-600">
                  ${parseFloat(product.base_price).toFixed(2)}
                </div>
              </div>

              {/* Quantity Selector */}
              <Card variant="premium" className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-brand-brown-900">Quantity</span>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="font-bold text-brand-brown-900 w-8 text-center">
                      {quantity}
                    </span>
                    <Button
                      variant="primary"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Type A: Boolean Customizations */}
              {booleanOptions.length > 0 && (
                <Card variant="premium" className="p-6">
                  <h3 className="text-lg font-bold text-brand-brown-900 mb-4">
                    Customize Your Order
                  </h3>
                  <div className="space-y-3">
                    {booleanOptions.map((option) => {
                      const isSelected = customizations[option.id]?.enabled || false;
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleBooleanToggle(option.id, option.price || 0)}
                          className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                            isSelected
                              ? 'border-brand-green-600 bg-brand-green-50'
                              : 'border-brand-cream-200 bg-white hover:border-brand-green-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                                  isSelected
                                    ? 'border-brand-green-600 bg-brand-green-600'
                                    : 'border-brand-cream-300'
                                }`}
                              >
                                {isSelected && <Check className="w-4 h-4 text-white" />}
                              </div>
                              <span className="font-semibold text-brand-brown-900">
                                {option.label}
                              </span>
                            </div>
                            {option.price && option.price > 0 && (
                              <span className="text-brand-green-600 font-semibold">
                                +${option.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Card>
              )}

              {/* Type B: Add-ons */}
              {addonOptions.length > 0 && (
                <Card variant="premium" className="p-6">
                  <h3 className="text-lg font-bold text-brand-brown-900 mb-4">
                    Select Add-ons
                  </h3>
                  <div className="space-y-3">
                    {addonOptions.map((option) => {
                      const isSelected = selectedAddons.includes(option.id);
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleAddonToggle(option.id, option.price || 0)}
                          className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                            isSelected
                              ? 'border-brand-green-600 bg-brand-green-50'
                              : 'border-brand-cream-200 bg-white hover:border-brand-green-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                                  isSelected
                                    ? 'border-brand-green-600 bg-brand-green-600'
                                    : 'border-brand-cream-300'
                                }`}
                              >
                                {isSelected && <Check className="w-4 h-4 text-white" />}
                              </div>
                              <span className="font-semibold text-brand-brown-900">
                                {option.label}
                              </span>
                            </div>
                            {option.price && option.price > 0 && (
                              <span className="text-brand-green-600 font-semibold">
                                +${option.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Card>
              )}

              {/* Total Price */}
              <Card variant="premium" className="p-6 bg-brand-green-50">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-brand-brown-900">Total</span>
                  <span className="text-3xl font-bold text-brand-green-600">
                    ${calculateTotalPrice().toFixed(2)}
                  </span>
                </div>
              </Card>

              {/* Add to Cart Button */}
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

