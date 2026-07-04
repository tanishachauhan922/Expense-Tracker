import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-amber-100 to-white border-t-2
    border-amber-400  "
    id="footersec">
      <div className="max-w-6xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between gap-10">

        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-amber-600">
            Budget Tracker
          </h1>
          <p className="text-gray-600 mt-2">
            Track your expenses, save smarter, live better.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-16 text-gray-700">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-900">Product</h3>
            <a href="#features" className="hover:text-amber-600">Features</a>
            <a href="#" className="hover:text-amber-600">Dashboard</a>
            <a href="#" className="hover:text-amber-600">Analytics</a>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-gray-900">Company</h3>
            <a href="#" className="hover:text-amber-600">About</a>
            <a href="#" className="hover:text-amber-600">Contact</a>
          </div>
        </div>


      </div>

      {/* Bottom line */}
      <div className="text-center text-gray-500 py-4 border-t border-amber-100">
        © 2026 Budget Tracker. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;