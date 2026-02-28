export default function Footer() {
  return (
    <footer className="bg-black py-12 px-8 lg:px-24 border-t border-white/10 text-gray-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="text-2xl font-extrabold tracking-widest text-white">
          GNX <span className="text-gray-500">GLOBAL</span>
        </div>
        
        {/* Social Links */}
        <div className="flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        
      </div>
      
      {/* Copyright */}
      <div className="max-w-7xl mx-auto mt-8 text-center md:text-left text-xs text-gray-600">
        &copy; {new Date().getFullYear()} GNX Global. All rights reserved. Designed for the future.
      </div>
    </footer>
  );
}