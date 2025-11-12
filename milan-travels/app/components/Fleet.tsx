export default function Fleet() {
  const cars = [
    {
      name: "Sedan",
      models: "Swift Dzire, Etios, Amaze",
      capacity: "4 Passengers",
      ratePerKm: "₹12/km",
      driverCharge: "₹500/day",
      features: ["AC", "Comfortable Seating", "Luggage Space", "Music System"],
    },
    {
      name: "Luxury Sedan",
      models: "Honda City, Verna, Ciaz",
      capacity: "4 Passengers",
      ratePerKm: "₹15/km",
      driverCharge: "₹600/day",
      features: ["Premium AC", "Leather Seats", "Extra Legroom", "Premium Sound"],
    },
    {
      name: "SUV",
      models: "Innova, Ertiga, Marazzo",
      capacity: "6-7 Passengers",
      ratePerKm: "₹16/km",
      driverCharge: "₹600/day",
      features: ["Spacious Interior", "AC", "Large Luggage Space", "Family Friendly"],
    },
    {
      name: "Tempo Traveller",
      models: "Force Traveller",
      capacity: "12-17 Passengers",
      ratePerKm: "₹22/km",
      driverCharge: "₹800/day",
      features: ["Group Travel", "AC", "Push Back Seats", "Entertainment System"],
    },
  ];

  return (
    <section id="fleet" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Fleet</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our wide range of well-maintained vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cars.map((car, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 hover:shadow-xl transition-all"
            >
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-40 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl mb-2">🚗</div>
                  <p className="text-sm font-medium">{car.models}</p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{car.name}</h3>
                <p className="text-gray-600 mb-4">{car.capacity}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Rate per km:</span>
                    <span className="font-semibold text-blue-600">{car.ratePerKm}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Driver charge:</span>
                    <span className="font-semibold text-blue-600">{car.driverCharge}</span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Features:</p>
                  <ul className="space-y-1">
                    {car.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Additional Information</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Minimum booking: 250 km per day for outstation trips</li>
            <li>• Toll tax, parking, and state taxes are additional</li>
            <li>• Driver allowance included in daily charges</li>
            <li>• Fuel charges included in per km rate</li>
            <li>• All vehicles are regularly serviced and sanitized</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
