import React, { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import CheckoutForm from './components/CheckoutForm';

const App = () => {
  const [page, setPage] = useState('products');

  const handleNavigate = (newPage) => {
    setPage(newPage);
  };

  const renderPage = () => {
    switch (page) {
      case 'cart':
        return <Cart onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutForm onNavigate={handleNavigate} />;
      case 'products':
      default:
        return <ProductList />;
    }
  };

  return (
    <div className="app">
      <Header onNavigate={handleNavigate} />
      <main className="container">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;