import Hero from "./components/Hero";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import BookingCalculator from "./components/BookingCalculator";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Fleet />
      <section id="booking" className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingCalculator />
        </div>
      </section>
      <Contact />
    </main>
  );
}
