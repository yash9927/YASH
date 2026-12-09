import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import logo from "../../assets/logo.png";

const securityServices = [
  "Security Guard Services",
  "Gunman Security Services",
  "Personal Body Guards",
  "Security Services For Bouncer",
  "Commercial Security Service",
  "Bank or Court Escorts",
];

const manpowerServices = [
  "Housekeeping Services",
  "Office Boys",
  "Pantry Boys",
  "Maid Service",
  "Industrial Manpower Services",
  "Commercial Manpower Services",
];

const Navbar = () => {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const [mobileSecurityOpen, setMobileSecurityOpen] = useState(false);
  const [mobileManpowerOpen, setMobileManpowerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdown(null);
    setMobileSecurityOpen(false);
    setMobileManpowerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navClass = (path) => `
    relative font-medium text-sm md:text-[15px] transition-colors duration-300 py-1 whitespace-nowrap
    ${location.pathname === path
      ? "text-[#169DD7] font-semibold"
      : "text-gray-700 hover:text-[#169DD7]"
    }
  `;

  const renderDropdown = (type, label, items) => {
    const active = desktopDropdown === type;

    return (
      <div
        className="relative"
        onMouseEnter={() => setDesktopDropdown(type)}
        onMouseLeave={() => setDesktopDropdown(null)}
      >
        <button
          type="button"
          className={`
            flex items-center gap-1 font-medium text-sm md:text-[15px] py-1 transition-colors whitespace-nowrap
            ${active
              ? "text-[#169DD7] font-semibold"
              : "text-gray-700 hover:text-[#169DD7]"
            }
          `}
        >
          {label}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${active ? "rotate-180" : ""
              }`}
          />
        </button>

        <AnimatePresence>
          {active && (
            <>
              <div className="absolute left-0 top-full h-4 w-full" />
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="
                  absolute left-1/2 top-[calc(100%+8px)]
                  z-[80] w-[400px] xl:w-[460px] -translate-x-1/2
                  rounded-2xl border border-gray-100
                  bg-white p-3 shadow-xl
                "
              >
                <div className="grid grid-cols-2 gap-1">
                  {items.map((item) => (
                    <Link
                      key={item}
                      to="/services"
                      className="
                        flex min-h-[44px] items-center justify-between
                        rounded-lg px-3 py-2 text-xs font-semibold text-gray-700
                        transition-colors hover:bg-[#F1FAFE] hover:text-[#169DD7]
                      "
                    >
                      <span className="truncate pr-2">{item}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/95 backdrop-blur-md shadow-md py-3"
        : "bg-white/90 backdrop-blur-sm py-4"
        }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="relative z-10 shrink-0">
            <img
              src={logo}
              alt="Iron Lock Security and Manpower Services"
              className="h-10 sm:h-12 md:h-14 w-auto transition-all duration-300 object-contain"
            />
          </Link>

          {/* Adjusted spacing (space-x-4 lg:space-x-6 xl:space-x-8) to prevent breaking on smaller laptops */}
          <div className="hidden lg:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
            <Link to="/" className={navClass("/")}>Home</Link>
            <Link to="/about" className={navClass("/about")}>About Us</Link>
            {renderDropdown("security", "Security Services", securityServices)}
            {renderDropdown("manpower", "Manpower Services", manpowerServices)}
            <Link to="/gallery" className={navClass("/gallery")}>Gallery</Link>
            <Link to="/faq" className={navClass("/faq")}>FAQ's</Link>
          </div>

          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className="
                px-5 py-2.5 bg-[#081426] text-white text-sm font-semibold
                rounded-lg hover:bg-[#169DD7] transition-all duration-300
                shadow-sm hover:shadow-md flex items-center gap-1.5 whitespace-nowrap
              "
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden relative z-10 p-2 text-gray-800 shrink-0"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden bg-white mt-3 rounded-2xl border border-gray-100 shadow-xl"
            >
              <div className="p-5 space-y-3">
                <Link to="/" className="block py-2 text-base font-semibold text-gray-800 border-b border-gray-100">
                  Home
                </Link>
                <Link to="/about" className="block py-2 text-base font-semibold text-gray-800 border-b border-gray-100">
                  About Us
                </Link>

                <div className="border-b border-gray-100 py-1">
                  <button
                    type="button"
                    onClick={() => setMobileSecurityOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between py-2 text-base font-semibold text-gray-800"
                  >
                    Security Services
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileSecurityOpen ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSecurityOpen && (
                    <div className="grid gap-1 pb-2 pt-1 pl-2">
                      {securityServices.map((service) => (
                        <Link
                          key={service}
                          to="/services"
                          className="rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600"
                        >
                          {service}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-b border-gray-100 py-1">
                  <button
                    type="button"
                    onClick={() => setMobileManpowerOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between py-2 text-base font-semibold text-gray-800"
                  >
                    Manpower Services
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileManpowerOpen ? "rotate-180" : ""}`} />
                  </button>
                  {mobileManpowerOpen && (
                    <div className="grid gap-1 pb-2 pt-1 pl-2">
                      {manpowerServices.map((service) => (
                        <Link
                          key={service}
                          to="/services"
                          className="rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600"
                        >
                          {service}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link to="/gallery" className="block py-2 text-base font-semibold text-gray-800 border-b border-gray-100">
                  Gallery
                </Link>
                <Link to="/faq" className="block py-2 text-base font-semibold text-gray-800 border-b border-gray-100">
                  FAQ's
                </Link>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="block w-full py-3 bg-[#081426] text-white text-center font-semibold rounded-lg hover:bg-[#169DD7] transition-colors"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;