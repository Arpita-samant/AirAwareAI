import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Heart } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#E4E5E9] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="AirAware Logo"
                className="w-7 h-7 object-contain"
              />
              <span className="font-semibold text-lg text-[#17191C]">AirAware</span>
            </div>
            <p className="text-sm text-[#6F7782] max-w-md leading-relaxed font-normal">
              Empowering urban citizens to understand atmospheric pollution, make informed personal decisions, and take daily micro-actions for cleaner community air.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#536C8A] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#65BFA7] inline-block" />
              <span>Real-time Global & Indian CPCB Air Quality Monitoring</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-xs font-medium text-[#17191C] uppercase tracking-wider mb-3">
              Explore
            </div>
            <ul className="space-y-2 text-sm text-[#6F7782]">
              <li>
                <Link to="/" className="hover:text-[#536C8A] transition-colors">
                  Home Dashboard
                </Link>
              </li>
              <li>
                <Link to="/air-quality" className="hover:text-[#536C8A] transition-colors">
                  Air Quality & Comparison
                </Link>
              </li>
              <li>
                <Link to="/planner" className="hover:text-[#536C8A] transition-colors">
                  AI Personalized Daily Planner
                </Link>
              </li>
              <li>
                <Link to="/actions" className="hover:text-[#536C8A] transition-colors">
                  Daily Clean-Air Challenges
                </Link>
              </li>
              <li>
                <Link to="/health" className="hover:text-[#536C8A] transition-colors">
                  Health & Protection Tips
                </Link>
              </li>
            </ul>
          </div>

          {/* Health Disclaimer */}
          <div>
            <div className="text-xs font-medium text-[#17191C] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span>Health Disclaimer</span>
            </div>
            <p className="text-xs text-[#6F7782] leading-relaxed font-normal">
              AirAware provides educational environmental information and lifestyle guidance based on publicly reported AQI data. It is not intended as medical diagnosis, treatment, or clinical advice. Consult a licensed medical professional for personal respiratory health concerns.
            </p>
          </div>
        </div>

        <div className="border-t border-[#E4E5E9] mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6F7782] gap-4">
          <div>© {CURRENT_YEAR} AirAware. Built with nature-inspired AI design.</div>
          <div className="flex items-center gap-1 text-[#6F7782]">
            <span>Breathing better together</span>
            <Heart className="w-3.5 h-3.5 text-[#C7B5D9] fill-[#C7B5D9]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
