export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-blue-400 mb-4">Milan Travels</h3>
            <p className="text-gray-400">
              Your trusted partner for car rentals across India. Based in Delhi, serving the entire nation.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#fleet" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Our Fleet
                </a>
              </li>
              <li>
                <a href="#booking" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Book Now
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Delhi, India</li>
              <li>Phone: +91 98765 43210</li>
              <li>Email: info@milantravels.com</li>
              <li>24/7 Customer Support</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Milan Travels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
