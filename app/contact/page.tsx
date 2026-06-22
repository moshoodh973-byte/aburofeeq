import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function ContactPage() {
  return (
    <div className="bg-[#f8f7f3] min-h-screen">
        <Navbar/>
      {/* Header */}
      {/* <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-900">
            Abu-rofeeq
          </h1>

          <nav className="flex gap-8 text-gray-600">
            <a href="/">Home</a>
            <a href="/shop">Shop</a>
            <a
              href="/contact"
              className="border-b-2 border-green-800 text-black"
            >
              Contact
            </a>
          </nav>

          <div className="flex gap-4 text-xl">
            <span>🛒</span>
            <span>👤</span>
          </div>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-5xl font-bold text-green-900 mb-3">
          Get in Touch
        </h2>

        <p className="text-gray-600 mb-10 max-w-xl">
          Have questions about our artisanal provisions or a recent order?
          We're here to help you bring quality to your kitchen.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold mb-6">
              Send us a Message
            </h3>

            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full mt-1 p-3 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="aburofeeqstore@gmail.com"
                    className="w-full mt-1 p-3 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Subject
                </label>

                <select className="w-full mt-1 p-3 border rounded-lg">
                  <option>Order Inquiry</option>
                  <option>General Question</option>
                  <option>Delivery Issue</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="How can we help you today?"
                  className="w-full mt-1 p-3 border rounded-lg"
                />
              </div>

              <button className="bg-green-900 text-white px-8 py-3 rounded-full hover:bg-green-800">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <h4 className="font-semibold mb-2">📞 Phone Support</h4>
              <p className="font-bold">+234-913-072-9033</p>
              <p className="text-sm text-gray-500">
                Mon-Fri, 9am-6pm
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm">
              <h4 className="font-semibold mb-2">✉️ Email Us</h4>
              <p className="font-bold">
                aburofeeq@gmail.com
              </p>
              <p className="text-sm text-gray-500">
                Response within 24 hours
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm">
              <h4 className="font-semibold mb-2">📍</h4>
              <p className="font-bold">
                isale ora 
              <p className="text-gray-500">
               ogbomoso oyo state
              </p>
              </p>
            </div>

            <div className="bg-[#ece8dc] p-5 rounded-xl">
              <h4 className="font-bold text-xl mb-4">
                Store Hours
              </h4>

              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>All Days</span>
                  <span>08:00 AM - 08:00 PM</span>
                </div>
{/* 
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>09:00 AM - 06:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-orange-500 font-semibold">
                    Closed
                  </span>
                </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        {/* <div className="mt-12 bg-gray-200 rounded-2xl h-[400px] flex items-center justify-center relative">
          <div className="bg-white shadow-lg rounded-xl px-8 py-6 text-center">
            <div className="text-4xl mb-2">📍</div>
            <p>Find us here!</p>
          </div>

          <button className="absolute bottom-5 left-5 bg-white px-6 py-3 rounded-full shadow">
            Open in Google Maps
          </button>
        </div> */}
      </div>

      {/* Footer
      <footer className="bg-[#ece8dc] mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-green-900 mb-3">
              Abu-rofeeq
            </h3>

            <p className="text-gray-600">
              Premium artisanal provisions for the modern
              kitchen. Quality and freshness guaranteed.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">
              COMPANY
            </h4>

            <ul className="space-y-2 text-gray-600">
              <li>About Us</li>
              <li>Contact</li>
              <li>Shipping Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">
              SUPPORT
            </h4>

            <ul className="space-y-2 text-gray-600">
              <li>Privacy</li>
              <li>Terms</li>
              <li>FAQ</li>
            </ul>
          </div>
        </div>

        <div className="border-t text-center py-4 text-gray-500">
          © 2026 Abu-rofeeq Provisions. Quality & Freshness
          Guaranteed.
        </div>
      </footer> */}

      <Footer/>
    </div>
  );
}