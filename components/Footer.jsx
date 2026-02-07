"use client";

export default function Footer() {
  return (
    <footer className="bg-white text-black py-6">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-2 border-t border-red-600 pt-4">
        <p className="text-sm md:text-base text-gray-800">
          &copy; {new Date().getFullYear()} Star Bright Cleaning Services. All rights reserved.
        </p>
        <p className="text-sm md:text-base">
          Developed by{" "}
          <a
            href="https://github.com/yourusername"
            className="text-red-600 hover:text-red-400 transition-colors"
          >
            Mdebe
          </a>
        </p>
      </div>
    </footer>
  );
}
