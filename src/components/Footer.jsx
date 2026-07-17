import { Link } from "react-router-dom";
import { Clock, MapPin, Phone } from "lucide-react";
import logo from "../assets/MordecAI_logo.png";
import { restaurantData } from "../data/restaurantData";
import jardinlogo from '../assets/jardin_de_china_logo.png';
 
function Footer() {
  return (
    <footer className="bg-[#122F2A] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Restaurant */}
        <div>
          <Link to="/" className="text-2xl font-black">
            {restaurantData.name}
          </Link>

          <p className="mt-4 max-w-sm leading-7 text-white/65">
            {restaurantData.description}
          </p>
          <img
            src={jardinlogo}
            alt="Jardin De China Logo"
            className="h-16 w-16 object-contain shrink-0"
          />
        </div>

        {/* Navigation */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E3AE4F]">
            Explore
          </h2>

          <div className="mt-5 flex flex-col gap-3 text-white/70">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>

            <Link to="/menu" className="transition hover:text-white">
              Menu
            </Link>

            <Link to="/gallery" className="transition hover:text-white">
              Gallery
            </Link>

            <Link to="/about" className="transition hover:text-white">
              About
            </Link>

            <Link to="/contactus" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E3AE4F]">
            Contact
          </h2>

          <div className="mt-5 space-y-4 text-white/70">
            <a
              href={restaurantData.phoneHref}
              className="flex items-start gap-3 transition hover:text-white"
            >
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#D8674F]" />
              <span>{restaurantData.phone}</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=37-37+Junction+Blvd+Corona+NY+11368"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition hover:text-white"
            >
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#D8674F]" />

              <span>
                {restaurantData.address.street}
                <br />
                Corona, NY 11368
              </span>
            </a>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E3AE4F]">
            Hours
          </h2>

          <div className="mt-5 flex items-start gap-3 text-white/70">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-[#D8674F]" />

            <div>
              <p>{restaurantData.hoursSummary}</p>

              <p className="mt-2 text-sm text-white/50">
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 md:flex-row md:items-center md:justify-between">
          {/* Left */}
          <div>
            <p className="text-sm text-white/45">
              © {new Date().getFullYear()} Jardin De China. All rights reserved.
            </p>

            <p className="mt-1 text-sm text-white/30">
              Chinese-Latin cuisine in Corona, Queens.
            </p>
          </div>

          {/* Right */}
          <a
            href="https://getmordecai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 self-start border border-white/10 bg-white/5 px-4 py-2 transition hover:border-[#E3AE4F] hover:bg-white/10"
          >
            <span className="text-sm text-white/50 transition group-hover:text-white">
              Developed by
            </span>

            <img
              src={logo}
              alt="MordecAI"
              className="h-7 w-auto transition group-hover:scale-105"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;