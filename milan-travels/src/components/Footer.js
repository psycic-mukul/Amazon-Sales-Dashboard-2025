import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Milan Travels</h3>
            <p className="text-gray-300">
              Your trusted partner for car bookings across India. Based in Delhi, serving nationwide.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="text-gray-300 space-y-2">
              <li>Car Rentals</li>
              <li>Outstation Trips</li>
              <li>Airport Transfers</li>
              <li>Corporate Travel</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="text-gray-300 space-y-2">
              <li>Phone: +91-1234567890</li>
              <li>Email: info@milantravels.com</li>
              <li>Address: Delhi, India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">&copy; 2025 Milan Travels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;