import React, { useState } from 'react';
import './App.css';
import UserProfile from './components/UserProfile';
import ProductCard from "./components/ProductCard";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const userData = {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "/vite.svg",
    joinDate: "2023-01-15",
  };

  return (
    <div className="App">
      <h1>Demo JSX dan Rendering</h1>

      {/* Toggle login state */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>

      {/* Component dengan conditional rendering */}
      <UserProfile user={userData} isLoggedIn={isLoggedIn} />

      {/* Dynamic styling */}
      <div 
        style={{
          padding: '20px',
          margin: '10px 0',
          backgroundColor: isLoggedIn ? '#d4edda' : '#f8d7da',
          border: isLoggedIn ? '2px solid #28a745' : '2px solid #f5c6cb',
          borderRadius: '5px',
        }}
      >
        Status: {isLoggedIn ? '✅ Berhasil login' : '❌ Belum login'}
      </div>
      {/* Daftar produk */}
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>Daftar Produk</h2>
      <ProductCard name="Laptop Asus ROG" price={15000000} isAvailable={true} />
      <ProductCard name="iPhone 15 Pro" price={22000000} isAvailable={false} />
      <ProductCard name="Headset Razer" price={1250000} isAvailable={true} />
    </div>
  );
}

export default App;
