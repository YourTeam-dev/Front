import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { ImAidKit } from "react-icons/im";

export function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

return (
    <nav className="w-full bg-background-white shadow-sm px-4 py-2 flex items-center justify-between">
        
      {/* Logo and Brand */}
    <div className="flex items-center gap-2">
        <div className="rounded-full bg-primary w-8 h-8 flex items-center justify-center text-white font-bold text-lg"> <ImAidKit /> </div>
        <span className="font-bold text-xl text-primary-dark">HealthConnect</span>
    </div>
    

      {/* Mobile Hamburger */}
    <div className="md:hidden flex items-center">
        <button
        className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle menu"
        >
        <span className="block w-6 h-0.5 bg-neutral-900 mb-1"></span>
        <span className="block w-6 h-0.5 bg-neutral-900 mb-1"></span>
        <span className="block w-6 h-0.5 bg-neutral-900"></span>
        </button>
    </div>
      {/* Mobile Menu */}
    {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-background-white shadow-md flex flex-col items-start gap-4 px-6 py-4 z-50 md:hidden">
          <a href="#" className="body-regular text-text-secondary hover:text-primary w-full">Home</a>
          <a href="#" className="body-regular text-text-secondary hover:text-primary w-full">Find Doctors</a>
          <a href="#" className="body-regular text-text-secondary hover:text-primary w-full">How It Works</a>
          <a href="#" className="body-regular text-text-secondary hover:text-primary w-full">About</a>
          <Button className="w-full">Sign In</Button>
        </div>
      )}
    </nav>
  );
}