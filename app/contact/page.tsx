import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-900 to-green-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Get in Touch
            </h1>

            <p className="max-w-2xl mx-auto text-lg text-green-100">
              We'd love to hear from you. Reach out with questions,
              feedback, or inquiries about our products and services.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-md">
              <h2 className="text-3xl font-bold text-green-900 mb-6">
                Send Us a Message
              </h2>

              <form className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">
                      Name
                    </label>

                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium">
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="aburofeeqstore@gmail.com"
                      className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Subject
                  </label>

                  <select className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-700">
                    <option>Order Inquiry</option>
                    <option>General Question</option>
                    <option>Delivery Issue</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Message
                  </label>

                  <textarea
                    rows={6}
                    placeholder="How can we help you today?"
                    className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-green-900 text-white px-8 py-3 rounded-full hover:bg-green-800 transition"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-5">

              <div className="bg-white p-6 rounded-3xl shadow-md">
                <Phone className="text-green-800 mb-3" size={28} />

                <h3 className="font-bold text-lg mb-2">
                  Phone Support
                </h3>

                <p className="font-semibold">
                  +234 913 072 9033
                </p>

                <p className="text-gray-500 text-sm">
                  Mon - Sun, 8:00 AM - 8:00 PM
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md">
                <Mail className="text-green-800 mb-3" size={28} />

                <h3 className="font-bold text-lg mb-2">
                  Email Address
                </h3>

                <p className="font-semibold">
                  aburofeeqstore@gmail.com
                </p>

                <p className="text-gray-500 text-sm">
                  We reply within 24 hours
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md">
                <MapPin className="text-green-800 mb-3" size={28} />

                <h3 className="font-bold text-lg mb-2">
                  Store Location
                </h3>

                <p className="font-semibold">
                  Isale Ora
                </p>

                <p className="text-gray-500">
                  Ogbomoso, Oyo State, Nigeria
                </p>
              </div>

              <div className="bg-green-900 text-white p-6 rounded-3xl">
                <Clock size={28} className="mb-3" />

                <h3 className="font-bold text-lg mb-4">
                  Store Hours
                </h3>

                <div className="flex justify-between">
                  <span>Monday - Sunday</span>
                  <span>8:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Map Placeholder */}
          <div className="mt-12 bg-white rounded-3xl shadow-md p-10 text-center">
            <MapPin
              size={50}
              className="mx-auto text-green-800 mb-4"
            />

            <h3 className="text-2xl font-bold mb-2">
              Visit Our Store
            </h3>

            <p className="text-gray-600 mb-6">
              Isale Ora, Ogbomoso, Oyo State, Nigeria
            </p>

            <button className="bg-green-900 text-white px-8 py-3 rounded-full hover:bg-green-800 transition">
              Open Google Maps
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}