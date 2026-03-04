import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, User } from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/#about" },
  { name: "Products", path: "/#products" },
  { name: "Custom Export Solutions", path: "/#contact" },
  { name: "Contact", path: "/contact" },
];

const productLinks = [
  "Onion & Chilli",
  "Pomegranate & Fruits",
  "Watermelon & Muskmelon",
  "Authentic Indian Spices",
  "Fresh, Frozen & Dehydrated",
  "Rice & Grains",
];

const Footer = () => (
  <footer id="contact" className="bg-eco-dark text-white pt-20 pb-8 border-t border-white/10">
    <div className="w-full px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

      {/* Brand Column */}
      <div className="flex flex-col gap-4">
        <Link to="/" className="inline-flex">
          <img
            src="/logo-transparent.png"
            alt="Eco Castle Agro Exports"
            className="h-32 w-auto brightness-110"
          />
        </Link>
        <p className="font-body text-base italic text-gray-300 leading-relaxed">
          Exporting Excellence,<br />Empowering Lives
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="font-display text-xl font-bold text-white mb-6 pb-2 border-b-2 border-eco-gold/40 inline-block">
          Quick Links
        </h4>
        <ul className="space-y-3">
          {quickLinks.map((l) => (
            <li key={l.name}>
              <Link
                to={l.path}
                className="font-body text-base text-gray-300 hover:text-eco-gold transition-colors hover:translate-x-1 inline-block transition-transform"
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Our Products */}
      <div>
        <h4 className="font-display text-xl font-bold text-white mb-6 pb-2 border-b-2 border-eco-gold/40 inline-block">
          Our Products
        </h4>
        <ul className="space-y-3">
          {productLinks.map((l) => (
            <li key={l} className="flex items-start gap-2">
              <span className="text-eco-gold mt-1">▸</span>
              <span className="font-body text-base text-gray-300">{l}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Address & Contact */}
      <div>
        <h4 className="font-display text-xl font-bold text-white mb-6 pb-2 border-b-2 border-eco-gold/40 inline-block">
          Address & Contact
        </h4>
        <div className="space-y-4">
          <p className="font-body text-base text-gray-300 flex items-start gap-3">
            <MapPin size={18} className="text-eco-gold flex-shrink-0 mt-0.5" />
            <span>Shop no. -----, Chavan Vasti, Alipur Road,<br />Barshi-413401, Maharashtra, India</span>
          </p>
          <p className="font-body text-base text-gray-300 flex items-center gap-3">
            <User size={18} className="text-eco-gold flex-shrink-0" />
            Yash Limbaji Waghmare
          </p>
          <p className="font-body text-base text-gray-300 flex items-center gap-3">
            <Mail size={18} className="text-eco-gold flex-shrink-0" />
            yashwaghmare3310@gmail.com
          </p>
          <p className="font-body text-base text-gray-300 flex items-center gap-3">
            <Phone size={18} className="text-eco-gold flex-shrink-0" />
            +91 9307623310
          </p>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="w-full px-10 mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
      <p className="font-body text-base text-gray-400">
        © 2026 Eco Castle Agro Exports. All rights reserved.
      </p>
      <p className="font-body text-sm text-gray-500 italic">
        Exporting Excellence Empowering Lives
      </p>
    </div>
  </footer>
);

export default Footer;
