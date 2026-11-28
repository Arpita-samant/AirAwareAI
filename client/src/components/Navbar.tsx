import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Sparkles, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { selectedCity, setSearchModalOpen, setChatDrawerOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Air Quality', path: '/air-quality' },
    { label: 'AI Planner', path: '/planner' },
    { label: 'Daily Actions', path: '/actions' },
    { label: 'Learning Hub', path: '/learn' },
    { label: 'Health Guide', path: '/health' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E5E9] transition-colors">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo with Flower Identity */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img
              src="/logo.png"
              alt="AirAware Logo"
              className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex items-center gap-1 sm:gap-1.5">
              <span className="font-semibold text-base sm:text-lg tracking-tight text-[#17191C]">
                AirAware
              </span>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-wide uppercase px-1.5 py-0.5 rounded-full bg-[#C7B5D9]/25 text-[#536C8A] border border-[#C7B5D9]/50">
                AI
              </span>
            </div>
          </Link>

          {/* Desktop & Tablet Landscape Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-xl text-sm font-normal transition-all ${
                    active
                      ? 'bg-[#536C8A]/10 text-[#536C8A] font-medium'
                      : 'text-[#6F7782] hover:text-[#17191C] hover:bg-black/[0.03]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Medium Screens (Tablet Portrait: 768px - 1024px) Compact Navigation */}
          <nav className="hidden md:flex lg:hidden items-center space-x-0.5">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-2 py-1 rounded-lg text-xs transition-all ${
                    active
                      ? 'bg-[#536C8A]/10 text-[#536C8A] font-medium'
                      : 'text-[#6F7782] hover:text-[#17191C]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* City Selector Pill */}
            <button
              onClick={() => setSearchModalOpen(true)}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#F9F9FB] hover:bg-[#A8B9D0]/15 border border-[#E4E5E9] text-[#17191C] text-xs sm:text-sm font-normal transition-colors"
              title="Click to change city"
            >
              <MapPin className="w-3.5 h-3.5 text-[#536C8A] shrink-0" />
              <span className="max-w-[75px] xs:max-w-[100px] sm:max-w-[130px] truncate">{selectedCity}</span>
            </button>

            {/* Ask AI Button */}
            <button
              onClick={() => setChatDrawerOpen(true)}
              className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#536C8A] hover:bg-[#435770] text-white text-xs sm:text-sm font-medium shadow-xs transition-all active:scale-98 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C7B5D9]" />
              <span>Ask AI</span>
            </button>

            {/* Mobile / Tablet Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-[#6F7782] hover:text-[#17191C] rounded-xl hover:bg-[#F9F9FB] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Backdrop */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-50 bg-black/25 backdrop-blur-xs min-h-[calc(100vh-4rem)] animate-in fade-in duration-150">
          <div
            className="bg-white border-b border-[#E4E5E9] px-4 pt-3 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top-2 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#6F7782] px-3 pb-1">
              Menu Navigation
            </div>
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? 'bg-[#536C8A]/10 text-[#536C8A] font-medium'
                      : 'text-[#6F7782] hover:bg-[#F9F9FB] hover:text-[#17191C]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#536C8A]" />}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-[#E4E5E9] mt-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F9F9FB] border border-[#E4E5E9] text-xs font-medium text-[#17191C]"
              >
                <MapPin className="w-3.5 h-3.5 text-[#536C8A]" />
                <span>Change City (Currently: {selectedCity})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
