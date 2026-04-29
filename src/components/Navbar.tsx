import { useState, useEffect } from 'react';
import { ArrowRight, LogIn, Menu, X } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { SignedIn, SignedOut, useAuth, UserButton } from '@clerk/clerk-react';

type NavbarProps = {
  aiState: "idle" | "thinking" | "analysing" | "done" | "error";
};

const Navbar = ({ aiState }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isSignedIn } = useAuth();
  const [logoAnimation, setLogoAnimation] = useState(false);
  const [navbarAnimation, setNavbarAnimation] = useState(false);


  useEffect(() => {
    // Step 1: Logo drops after 2 seconds
    const logoTimeout = setTimeout(() => {
      setLogoAnimation(true);
    }, 2000);

    // Step 2: Navbar expands from logo after logo animation completes
    const navbarTimeout = setTimeout(() => {
      setNavbarAnimation(true);
    }, 2300);

    return () => {
      clearTimeout(logoTimeout);
      clearTimeout(navbarTimeout);
    };
  }, []);

  return (
    <header className={`left-1/2 -translate-x-1/2 z-50 flex items-center ${isSignedIn ? 'justify-between' : 'justify-evenly'} max-md:justify-between max-md:px-5 py-3 relative transition-all duration-500 ${isSignedIn
      ? "fixed top-4 w-[34%] max-sm:w-[90%] max-md:w-[70%] max-lg:w-[60%] backdrop-opacity-40 max-w-5xl rounded-full px-5 bg-linear-to-br from-[#3A3A3A]/80 via-[#111113]/90 to-[#000000] backdrop-blur-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
      : "md:py-5 md:backdrop-blur-2xl"
      }`}>

      {/* Logo Section with Apple Island-style animation */}
      <Link to="/" className="flex items-center">
        {/* Logo container that drops */}
        <div
          className={`
            relative transition-all duration-800 ease-[cubic-bezier(0.34,1.2,0.64,1)]
            ${logoAnimation
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-12 opacity-0 scale-75"}
          `}
        >
          <img src="logo.svg" alt="logo" className="w-10 h-10" />
        </div>

        {/* Title that slides in from logo with perspective */}
        <div
          className={`
            overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.34,1.2,0.64,1)] delay-100
            ${navbarAnimation ? "max-w-50 opacity-100 ml-2" : "max-w-0 opacity-0 ml-0"}
          `}
        >
          <h1 className="font-semibold tracking-tight text-white text-xl sm:text-2xl whitespace-nowrap">
            Perspective
          </h1>
        </div>
      </Link>

      {/* Navbar Items Container - Expands from logo like Apple Island */}
      <div
        className={`
          flex items-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.34,1.2,0.64,1)]
          ${navbarAnimation
            ? "opacity-100 scale-100 translate-x-0"
            : "opacity-0 scale-95 -translate-x-4 pointer-events-none"}
        `}
      >
        <SignedOut>
          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center justify-between text-white gap-4 lg:gap-5 font-medium">
              <Link to="/about">
                <li className="nav-item cursor-pointer hover:text-gray-300 transition-colors duration-200">
                  About
                </li>
              </Link>
              <Link to="/features">
                <li className="nav-item cursor-pointer hover:text-gray-300 transition-colors duration-200">
                  Features
                </li>
              </Link>
              <Link to="/pricing">
                <li className="nav-item cursor-pointer hover:text-gray-300 transition-colors duration-200">
                  Pricing
                </li>
              </Link>
              <Link to="/how-it-works">
                <li className="nav-item cursor-pointer hover:text-gray-300 transition-colors duration-200">
                  How it works
                </li>
              </Link>
            </ul>
          </nav>

          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Link to="/signin" className="py-2 px-4 lg:px-5 text-sm lg:text-base border-white border font-medium text-white rounded-[5px] cursor-pointer transform transition-all duration-300 hover:scale-105">
              Log In
            </Link>
            <Link to="/signup" className="py-2 px-4 lg:px-5 text-sm lg:text-base bg-white text-gray-900 border-white border font-medium rounded-[5px] cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-gray-100">
              Get Started
            </Link>
          </div>
          <button
            className="md:hidden p-2 text-white z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </SignedOut>

        <SignedIn>
          <div
            className={`
              flex items-center gap-3 px-4 py-2
              rounded-full
              bg-linear-to-br from-[#1A1A1A]/85 via-[#0E0E10]/90 to-[#050505]
              backdrop-blur-[80px]
              border border-white/10
              shadow-[0_25px_90px_rgba(0,0,0,0.7)]
              transition-all duration-500
            `}
          >
            <span className={`w-2 h-2 rounded-full ${(aiState == "idle" || aiState == "done") ? "bg-green-400" : (aiState == "error" ? "bg-red-400" : "bg-yellow-400")} animate-pulse shadow-[0_0_14px_rgba(34,197,94,0.7)]`} />
            <span className="text-white/70 text-sm tracking-wide font-light">
              {aiState === "idle" && "Ready"}
              {aiState === "thinking" && "Thinking..."}
              {aiState === "analysing" && "Analysing..."}
              {aiState === "done" && "Done"}
              {aiState === "error" && "Error"}
            </span>
            <div className="w-px h-4 bg-white/10 mx-1" />
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8",
                },
              }}
            />
          </div>
        </SignedIn>
      </div>

      {/* Mobile Menu - Same as before but with animation trigger */}
      {/* REPLACE ONLY YOUR MOBILE MENU BLOCK WITH THIS */}

      <SignedOut>
        <div
          className={`
      md:hidden fixed inset-0 z-9999
      transition-all duration-300
      ${isMenuOpen ? "visible opacity-100" : "invisible opacity-0"}
    `}
        >
          {/* FULL SOLID BACKGROUND */}
          <div
            onClick={() => setIsMenuOpen(false)}
            className={`
        absolute inset-0 bg-[#050505]
        transition-opacity duration-300
        ${isMenuOpen ? "opacity-100" : "opacity-0"}
      `}
          />

          {/* DRAWER */}
          <div
            className={`
        absolute right-0 top-0 h-full w-full sm:w-105
        bg-[#050505]
        border-l border-white/10
        shadow-[-30px_0_80px_rgba(0,0,0,0.75)]
        transition-transform duration-500 ease-out
        ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
      `}
          >
            {/* INTERNAL BACKGROUND (COVERS EVERYTHING) */}
            <div className="absolute inset-0 bg-[#050505]" />

            {/* SOFT BRAND GLOW */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-10 -right-20 w-72 h-72 rounded-full bg-[#645AE1]/10 blur-[120px]" />
              <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-[#8B98EC]/10 blur-[120px]" />
            </div>

            {/* CONTENT */}
            <div className="relative z-10 h-full flex flex-col">

              {/* HEADER */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <img src="/logo.svg" className="w-8 h-8" />
                  <span className="text-white font-semibold tracking-wide">
                    Perspective
                  </span>
                </div>

                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/3 border border-white/10 flex items-center justify-center"
                >
                  <X className="w-5 h-5 text-white/70" />
                </button>
              </div>

              {/* BODY */}
              <div className="flex-1 px-6 py-8 flex flex-col justify-between">

                {/* LINKS */}
                <div className="space-y-3">
                  {[
                    ["About", "/about"],
                    ["Features", "/features"],
                    ["Pricing", "/pricing"],
                    ["How it works", "/how-it-works"],
                    ["Examples", "/examples"],
                    ["Contact", "/contact"],
                  ].map(([label, path]) => (
                    <Link
                      key={label}
                      to={path}
                      onClick={() => setIsMenuOpen(false)}
                      className="
                  flex items-center justify-between
                  px-5 py-4 rounded-2xl
                  bg-white/3
                  border border-white/5
                  hover:bg-white/6
                  transition-all duration-300
                "
                    >
                      <span className="text-white text-lg font-medium">
                        {label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-white/40" />
                    </Link>
                  ))}
                </div>

                {/* CTA */}
                <div className="pt-10">
                  <Link
                    to="/signin"
                    onClick={() => setIsMenuOpen(false)}
                    className="
                w-full flex items-center justify-center gap-2
                py-4 rounded-2xl
                border border-white/10
                bg-white/3
                text-white
              "
                  >
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setIsMenuOpen(false)}
                    className="
                mt-4 w-full flex items-center justify-center gap-2
                py-4 rounded-2xl
                bg-white
               font-medium
              "
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div className="mt-8 pt-6 border-t border-white/5 flex justify-between text-xs text-white/30">
                    <span>© 2026</span>

                    <div className="flex gap-4">
                      <Link to="/privacy-policy">Privacy</Link>
                      <Link to="/terms-of-service">Terms</Link>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </SignedOut>
    </header>
  );
};

export default Navbar;