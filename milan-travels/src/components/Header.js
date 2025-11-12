import React from 'react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Milan Travels</h1>
            <p className="text-blue-100">Delhi Based Car Booking Across India</p>
          </div>
          <div className="text-right">
            <p className="text-sm">Call: +91-1234567890</p>
            <p className="text-sm">Email: info@milantravels.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;