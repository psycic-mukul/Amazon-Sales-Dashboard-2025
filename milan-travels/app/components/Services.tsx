export default function Services() {
  const services = [
    {
      title: "All India Coverage",
      description: "Travel anywhere across India with our extensive network and experienced drivers.",
    },
    {
      title: "Transparent Pricing",
      description: "Clear pricing based on distance, with no hidden charges. Know your costs upfront.",
    },
    {
      title: "Professional Drivers",
      description: "Experienced, licensed drivers who know the routes and ensure your safety.",
    },
    {
      title: "24/7 Support",
      description: "Round-the-clock customer support for bookings, queries, and assistance.",
    },
    {
      title: "Well-Maintained Fleet",
      description: "Regular maintenance and cleaning ensure comfortable and safe journeys.",
    },
    {
      title: "Flexible Booking",
      description: "Book for hours, days, or weeks. We adapt to your travel schedule.",
    },
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive car rental solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
