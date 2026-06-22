import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-green-900 border-t border-gray-300 mt-20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-4xl font-bold text-yellow-500 mb-4">
              Abu-rofeeq
            </h2>

            <p className="text-white  leading-relaxed">
              Your trusted source for premium provisions and
              high-quality staples.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-yellow-500 text-xl mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>
                <Link
                  href="/about"
                  className=" text-white hover:text-yellow-700 transition"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-white hover:text-yellow-700 transition"
                >
                  Contact
                </Link>
              </li>

              
              {/* <li>
                <Link
                  href="/shipping-policy"
                  className="text-white hover:text-green-700 transition"
                >
                  Shipping Policy
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-yellow-500 text-xl mb-5">
              Customer Service
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>
                <Link
                  href="/privacy"
                  className="text-white hover:text-yellow-700 transition"
                >
                  Privacy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className=" text-white hover:text-yellow-700 transition"
                >
                  Terms
                </Link>
              </li>

              <li>
                <Link
                  href="/faq"
                  className=" text-white hover:text-yellow-700 transition"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter
          <div>
            <h3 className="font-semibold text-xl mb-5">
              Newsletter
            </h3>

            <p className="text-gray-600 mb-5">
              Stay updated on our weekly deals.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="aburofeeqstore@gmail.com"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-700"
              />

              <button
                type="submit"
                className="bg-green-800 hover:bg-green-900 text-white px-6 py-3 rounded-md transition"
              >
                Join
              </button>
            </form> */}
          {/* </div> */}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-white">
          © 2026 Abu-rofeeq Provisions. Quality & Freshness
          Guaranteed.
        </div>
      </div>
    </footer>
  );
}