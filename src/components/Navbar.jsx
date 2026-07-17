import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import jardinlogo from '../assets/jardin_de_china_logo.png';

const navItems = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Gallery", path: "/gallery" },
  { name: "About", path: "/about" },
  { name: "Contact Us", path: "/contactus" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = ({ isActive }) =>
    `text-sm font-semibold transition ${
      isActive
        ? "text-[#C6533D]"
        : "text-[#18302C] hover:text-[#C6533D]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#FFF8ED]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-4"
        >
          <img
            src={jardinlogo}
            alt="Jardin De China Logo"
            className="h-16 w-16 object-contain shrink-0"
          />

          <div className="flex flex-col justify-center">
            <span className="text-2xl font-black leading-none tracking-tight text-[#18302C]">
              Jardin De China
            </span>

            <span className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#C6533D]">
              Chinese-Latin Cuisine
            </span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={navLinkClasses}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Call Button */}
        <a
          href="tel:7184763755"
          className="hidden items-center gap-2 bg-[#C6533D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#A94331] md:flex"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex h-11 w-11 items-center justify-center border border-black/10 text-[#18302C] transition hover:border-[#C6533D]/30 hover:text-[#C6533D] md:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-black/5 bg-[#FFF8ED] px-6 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 font-semibold transition ${
                    isActive
                      ? "bg-[#C6533D]/10 text-[#C6533D]"
                      : "text-[#18302C] hover:bg-black/5"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <a
              href="tel:7184763755"
              className="mt-3 flex items-center justify-center gap-2 bg-[#C6533D] px-5 py-3 font-bold text-white transition hover:bg-[#A94331]"
            >
              <Phone className="h-4 w-4" />
              Call 718-476-3755
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;