import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Sparkles, Zap, Award } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const badgeConfig = {
  new: { icon: Sparkles, text: 'New', bg: 'bg-blue-500', textColor: 'text-white' },
  'best-seller': { icon: Award, text: 'Best Seller', bg: 'bg-amber-500', textColor: 'text-white' },
  'hot-deal': { icon: Zap, text: 'Hot Deal', bg: 'bg-red-500', textColor: 'text-white' },
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const badge = product.badge ? badgeConfig[product.badge] : null;
  const BadgeIcon = badge?.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`}>
        <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-gray-100">
          <div className="relative overflow-hidden">
            <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-6">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {badge && BadgeIcon && (
              <div
                className={`absolute top-4 left-4 ${badge.bg} ${badge.textColor} px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg`}
              >
                <BadgeIcon className="w-3 h-3" />
                {badge.text}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlistToggle}
              className={`absolute top-4 right-4 p-2.5 rounded-full shadow-lg transition-all ${
                inWishlist
                  ? 'bg-red-500 text-white'
                  : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-red-50 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-primary-600"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="p-5">
            <p className="text-xs text-primary-600 font-medium uppercase tracking-wider mb-1">
              {product.category.replace('-', ' ')}
            </p>
            <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
              {product.name}
            </h3>

            <div className="flex items-center gap-1 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
            </div>

            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {product.originalPrice && (
              <div className="mt-2">
                <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                  Save {formatPrice(product.originalPrice - product.price)}
                </span>
              </div>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {product.color && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {product.color}
                </span>
              )}
              {product.storage && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {product.storage}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
