import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';
import SplashScreen from './pages/SplashScreen';
import { products } from './data/products';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [wishlist, setWishlist] = useState([]);
  const [showSplash, setShowSplash] = useState(true);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Hide splash screen after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleWishlist = (product) => {
    setWishlist(prevWishlist => {
      const isInWishlist = prevWishlist.some(item => item.id === product.id);
      if (isInWishlist) {
        return prevWishlist.filter(item => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
    return !wishlist.some(item => item.id === product.id);
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        wishlistCount={wishlist.length}
      />

      {currentPage === 'home' && (
        <HomePage
          onNavigate={setCurrentPage}
          onToggleWishlist={handleToggleWishlist}
          isInWishlist={isInWishlist}
        />
      )}

      {currentPage === 'products' && (
        <ProductsPage
          onToggleWishlist={handleToggleWishlist}
          isInWishlist={isInWishlist}
        />
      )}

      {currentPage === 'wishlist' && (
        <WishlistPage
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage wishlist={wishlist} />
      )}
    </div>
  );
}

export default App;