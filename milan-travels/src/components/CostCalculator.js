import React from 'react';

const CostCalculator = ({ formData }) => {
  if (!formData.distance || !formData.days) return null;

  const ratePerKm = 10; // Rs per km
  const tollTax = 500; // Fixed toll tax
  const driverCharge = 1000; // Rs per day

  const distanceCost = ratePerKm * parseFloat(formData.distance);
  const driverCost = driverCharge * parseFloat(formData.days);
  const totalCost = distanceCost + tollTax + driverCost;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Cost Estimate</h2>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Distance ({formData.distance} km) @ Rs {ratePerKm}/km:</span>
          <span className="font-medium">Rs {distanceCost.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Toll Tax:</span>
          <span className="font-medium">Rs {tollTax.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Driver Charge ({formData.days} days) @ Rs {driverCharge}/day:</span>
          <span className="font-medium">Rs {driverCost.toLocaleString()}</span>
        </div>
        <hr className="my-3" />
        <div className="flex justify-between text-lg font-bold">
          <span>Total Estimated Cost:</span>
          <span className="text-blue-600">Rs {totalCost.toLocaleString()}</span>
        </div>
      </div>
      <div className="mt-6 p-4 bg-blue-50 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> This is an estimated cost. Actual charges may vary based on vehicle type, fuel prices, and additional services. Contact us for exact pricing.
        </p>
      </div>
    </div>
  );
};

export default CostCalculator;