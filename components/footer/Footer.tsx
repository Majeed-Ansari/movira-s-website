const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Movira-S
            </h2>

            <p className="text-gray-400 mt-5 leading-relaxed">
              AI-powered immigration and workforce mobility ecosystem
              helping individuals and enterprises relocate globally.
            </p>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-white font-semibold mb-5">
              Services
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Work Visa</li>

              <li>Tourist Visa</li>

              <li>Business Visa</li>

              <li>Permanent Residency</li>

            </ul>

          </div>

          {/* Destinations */}
          <div>

            <h3 className="text-white font-semibold mb-5">
              Destinations
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Canada</li>

              <li>Australia</li>

              <li>United Kingdom</li>

              <li>Germany</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-white font-semibold mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Dubai, UAE</li>

              <li>hello@movira-s.com</li>

              <li>www.movira-s.com</li>

            </ul>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">

          © 2026 Movira-S. All rights reserved.

        </div>

      </div>

    </footer>
  );
};

export default Footer;