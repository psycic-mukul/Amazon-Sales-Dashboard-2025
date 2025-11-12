"use client";

import { useState } from "react";

interface CarType {
  name: string;
  ratePerKm: number;
  driverCharge: number;
  description: string;
}

const carTypes: CarType[] = [
  { name: "Sedan (Swift Dzire, Etios)", ratePerKm: 12, driverCharge: 500, description: "Comfortable 4-seater" },
  { name: "SUV (Innova, Ertiga)", ratePerKm: 16, driverCharge: 600, description: "Spacious 6-7 seater" },
  { name: "Luxury Sedan (Honda City, Verna)", ratePerKm: 15, driverCharge: 600, description: "Premium comfort" },
  { name: "Tempo Traveller", ratePerKm: 22, driverCharge: 800, description: "12-17 seater" },
];

export default function BookingCalculator() {
  const [selectedCar, setSelectedCar] = useState<CarType>(carTypes[0]);
  const [distance, setDistance] = useState<string>("");
  const [days, setDays] = useState<string>("1");
  const [tollTax, setTollTax] = useState<string>("");
  const [showResult, setShowResult] = useState(false);

  const calculateTotal = () => {
    const distanceNum = parseFloat(distance) || 0;
    const daysNum = parseInt(days) || 1;
    const tollNum = parseFloat(tollTax) || 0;

    const kmCharges = distanceNum * selectedCar.ratePerKm;
    const driverCharges = daysNum * selectedCar.driverCharge;
    const total = kmCharges + driverCharges + tollNum;

    return {
      kmCharges,
      driverCharges,
      tollNum,
      total,
    };
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResult(true);
  };

  const result = calculateTotal();

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Calculate Your Trip Cost</h2>

      <form onSubmit={handleCalculate} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Car Type</label>
          <select
            value={selectedCar.name}
            onChange={(e) => {
              const car = carTypes.find((c) => c.name === e.target.value);
              if (car) setSelectedCar(car);
              setShowResult(false);
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {carTypes.map((car) => (
              <option key={car.name} value={car.name}>
                {car.name} - ₹{car.ratePerKm}/km ({car.description})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Distance (km)</label>
            <input
              type="number"
              value={distance}
              onChange={(e) => {
                setDistance(e.target.value);
                setShowResult(false);
              }}
              placeholder="Enter distance"
              min="0"
              step="0.1"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Number of Days</label>
            <input
              type="number"
              value={days}
              onChange={(e) => {
                setDays(e.target.value);
                setShowResult(false);
              }}
              placeholder="Enter days"
              min="1"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Toll Tax (₹)</label>
          <input
            type="number"
            value={tollTax}
            onChange={(e) => {
              setTollTax(e.target.value);
              setShowResult(false);
            }}
            placeholder="Enter toll tax amount (if any)"
            min="0"
            step="0.01"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Calculate Total Cost
        </button>
      </form>

      {showResult && distance && (
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Distance Charges ({distance} km × ₹{selectedCar.ratePerKm}):</span>
              <span className="font-semibold text-gray-900">₹{result.kmCharges.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Driver Charges ({days} day(s) × ₹{selectedCar.driverCharge}):</span>
              <span className="font-semibold text-gray-900">₹{result.driverCharges.toFixed(2)}</span>
            </div>
            {result.tollNum > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Toll Tax:</span>
                <span className="font-semibold text-gray-900">₹{result.tollNum.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t-2 border-blue-300 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Cost:</span>
                <span className="text-2xl font-bold text-blue-600">₹{result.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600 text-center">
            * Prices are indicative. Final charges may vary based on actual route and conditions.
          </p>
        </div>
      )}
    </div>
  );
}
