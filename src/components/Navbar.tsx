import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/#about" },
  { name: "Products", path: "/#products" },
  { name: "Custom Export Solutions", path: "/#contact" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState("/");
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, { scope: navRef });

  // Scroll-spy: watch sections on the homepage
  useEffect(() => {
    if (location.pathname !== "/") {
      setActivePath(location.pathname);
      return;
    }

    // Section IDs mapped to nav paths
    const sections = [
      { id: "about",    path: "/#about" },
      { id: "products", path: "/#products" },
      { id: "contact",  path: "/#contact" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) setActivePath(match.path);
          }
        });
      },
      { threshold: 0.35 }
    );

    // Observe each section
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // If near top, highlight Home
    const onScroll = () => {
      if (window.scrollY < 100) setActivePath("/");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.pathname]);

  // Smooth scroll on hash navigation
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: "smooth" }), 100);
      }
    } else if (location.pathname === "/" && !location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  const isActive = (path: string) => activePath === path;

  const handleLinkClick = (path: string, e: React.MouseEvent) => {
    setOpen(false);

    if (path === "/" && location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActivePath("/");
    } else if (path.startsWith("/#")) {
      setActivePath(path);
      const id = path.substring(2);
      if (location.pathname === "/") {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10">
      <div className="w-full flex items-center justify-between px-4 md:px-8 py-2">

        {/* LEFT — Logo */}
        <Link to="/" onClick={(e) => handleLinkClick("/", e)} className="flex-shrink-0 group">
          <img 
            src="/logo-transparent.png" 
            alt="Eco Castle Agro Exports" 
            className="h-14 lg:h-28 w-auto lg:w-80 object-contain transition-transform group-hover:scale-105" 
          />
        </Link>

        {/* CENTER — Nav Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) => handleLinkClick(link.path, e)}
              className={`relative font-body text-lg xl:text-xl font-semibold tracking-wide transition-all hover:scale-105 whitespace-nowrap pb-1 group/link ${
                isActive(link.path)
                  ? "text-eco-gold"
                  : "text-gray-200 hover:text-white"
              }`}
            >
              {link.name}
              {/* Active underline */}
              <span
                className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-eco-gold transition-all duration-300 ${
                  isActive(link.path) ? "w-full" : "w-0 group-hover/link:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* RIGHT — CTA + Mobile Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden lg:inline-flex rounded-full bg-eco-gold px-5 py-2.5 text-base font-bold text-white hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-eco-gold/20 whitespace-nowrap flex-shrink-0"
          >
            Get a Free Quote
          </Link>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-black border-b border-white/10"
          >
            <div className="flex flex-col gap-4 p-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={(e) => handleLinkClick(link.path, e)}
                  className="font-display text-lg font-bold text-gray-300 hover:text-eco-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-eco-gold px-6 py-3 text-sm font-bold text-white text-center shadow-lg shadow-eco-gold/20"
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
