import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ShoppingCart,
  Heart,
  Search,
  Phone,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { categories } from '../data/products';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="bg-gray-900 text-white text-xs py-2 px-4 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                <span>072 402 8885</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>Battaramulla - Pannipitiya Rd</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Open 24 Hours</span>
            </div>
          </div>
        </div>

        <nav
          className={`transition-all duration-300 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-lg shadow-lg'
              : 'bg-white/80 backdrop-blur-md'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 md:h-20">
              <Link to="/" className="flex items-center gap-2">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">iP</span>
                  </div>
                  <div className="hidden sm:block">
                    <p className="font-bold text-gray-900 text-lg leading-none">
                      iPhone Paradise
                    </p>
                    <p className="text-xs text-gray-500">Premium Apple Store</p>
                  </div>
                </motion.div>
              </Link>

              <div className="hidden lg:flex items-center gap-6">
                <Link
                  to="/"
                  className={`font-medium transition-colors ${
                    location.pathname === '/'
                      ? 'text-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Home
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-1 font-medium text-gray-700 hover:text-primary-600 transition-colors">
                    Products <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 min-w-[200px]">
                      {categories.slice(0, 6).map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products?category=${cat.id}`}
                          className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                        >
                          {cat.name}
                        </Link>
                      ))}
                      <Link
                        to="/products"
                        className="block px-3 py-2 rounded-lg text-primary-600 font-medium hover:bg-primary-50 transition-colors"
                      >
                        View All Products
                      </Link>
                    </div>
                  </div>
                </div>
                <Link
                  to="/products"
                  className={`font-medium transition-colors ${
                    location.pathname === '/products'
                      ? 'text-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Shop
                </Link>
                <Link
                  to="/wishlist"
                  className={`font-medium transition-colors ${
                    location.pathname === '/wishlist'
                      ? 'text-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Wishlist
                </Link>
                <Link
                  to="/admin"
                  className={`font-medium transition-colors ${
                    location.pathname === '/admin'
                      ? 'text-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Admin
                </Link>
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Search className="w-5 h-5 text-gray-700" />
                </motion.button>

                <Link to="/wishlist">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
                  >
                    <Heart className="w-5 h-5 text-gray-700" />
                  </motion.div>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsCartOpen(true)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-700" />
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center font-medium"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </motion.button>

                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-5 h-5 text-gray-700" />
                  ) : (
                    <Menu className="w-5 h-5 text-gray-700" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 p-4"
            >
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    autoFocus
                    className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween' }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">iP</span>
                    </div>
                    <p className="font-bold text-gray-900">Menu</p>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-full hover:bg-gray-100"
                  >
                    <X className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                <div className="space-y-2">
                  <Link
                    to="/"
                    className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium text-gray-700"
                  >
                    Home
                  </Link>
                  <Link
                    to="/products"
                    className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium text-gray-700"
                  >
                    All Products
                  </Link>
                  <Link
                    to="/wishlist"
                    className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium text-gray-700"
                  >
                    Wishlist
                  </Link>
                  <Link
                    to="/admin"
                    className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium text-gray-700"
                  >
                    Admin Panel
                  </Link>
                </div>

                <div className="mt-8">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-4">
                    Categories
                  </p>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/products?category=${cat.id}`}
                        className="block px-4 py-2 rounded-xl hover:bg-gray-50 text-gray-600"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gray-50">
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>072 402 8885</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>Battaramulla - Pannipitiya Rd</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
