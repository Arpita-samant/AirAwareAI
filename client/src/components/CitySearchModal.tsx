import React, { useState, useEffect } from 'react';
import { Search, MapPin, X, Navigation, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { GeocodedCity } from '../types';

const POPULAR_CITIES = [
  { name: 'Delhi', country: 'India', admin1: 'Delhi', lat: 28.6139, lon: 77.2090 },
  { name: 'Mumbai', country: 'India', admin1: 'Maharashtra', lat: 19.0760, lon: 72.8777 },
  { name: 'Bengaluru', country: 'India', admin1: 'Karnataka', lat: 12.9716, lon: 77.5946 },
  { name: 'Kolkata', country: 'India', admin1: 'West Bengal', lat: 22.5726, lon: 88.3639 },
  { name: 'Chennai', country: 'India', admin1: 'Tamil Nadu', lat: 13.0827, lon: 80.2707 },
  { name: 'Hyderabad', country: 'India', admin1: 'Telangana', lat: 17.3850, lon: 78.4867 },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060 },
];

export const CitySearchModal: React.FC = () => {
  const { searchModalOpen, setSearchModalOpen, selectCity, fetchCurrentLocation, isLoading } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodedCity[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    if (!searchModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchModalOpen, setSearchModalOpen]);

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const hits = await api.searchCities(query.trim());
        setResults(hits);
      } catch (e) {
        console.warn('City geocoding search failed:', e);
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  if (!searchModalOpen) return null;

  const handleSelect = async (name: string, lat?: number, lon?: number, country?: string, admin1?: string) => {
    setSearchModalOpen(false);
    setQuery('');
    setResults([]);
    await selectCity(name, lat, lon, country, admin1);
  };

  const handleCurrentLoc = async () => {
    setSearchModalOpen(false);
    await fetchCurrentLocation();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center sm:items-start justify-center pt-4 sm:pt-16 px-3 sm:px-4 bg-black/40 backdrop-blur-2xs animate-in fade-in duration-150"
      onClick={() => setSearchModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search city or location"
    >
      <div 
        className="w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-[#E4E5E9] overflow-hidden max-h-[92vh] flex flex-col transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E4E5E9] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 text-[#17191C] font-medium text-base">
            <img src="/logo.png" alt="AirAware" className="w-5 h-5 object-contain" />
            <span>Select Your City</span>
          </div>
          <button
            onClick={() => setSearchModalOpen(false)}
            aria-label="Close search modal"
            className="p-1.5 text-[#6F7782] hover:text-[#17191C] rounded-lg hover:bg-[#F9F9FB] transition-colors focus-visible:ring-2 focus-visible:ring-[#536C8A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input */}
        <div className="p-4 sm:p-5 border-b border-[#E4E5E9] shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6F7782] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Indian or global city (e.g. Mumbai, Pune, Tokyo)..."
              aria-label="Search city or location name"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E4E5E9] focus:outline-hidden focus:ring-2 focus:ring-[#536C8A]/30 focus:border-[#536C8A] text-sm font-normal bg-white"
            />
            {isSearching && (
              <Loader2 className="w-4 h-4 text-[#536C8A] absolute right-3.5 top-1/2 -translate-y-1/2 animate-spin" />
            )}
          </div>

          {/* Current location button */}
          <button
            onClick={handleCurrentLoc}
            disabled={isLoading}
            className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#E4E5E9] bg-[#F9F9FB] hover:bg-[#A8B9D0]/15 text-[#536C8A] font-medium text-xs transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-[#65BFA7]" />
            <span>Use My Current GPS Location (Local Sensors)</span>
          </button>
        </div>

        {/* Scrollable list: Results or Popular */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 divide-y divide-[#E4E5E9]">
          {results.length > 0 ? (
            <div>
              <div className="text-[11px] font-medium text-[#6F7782] uppercase tracking-wider mb-2">
                Matching Cities ({results.length})
              </div>
              <div className="space-y-1">
                {results.map((c, idx) => (
                  <button
                    key={`${c.name}-${c.latitude}-${idx}`}
                    onClick={() => handleSelect(c.name, c.latitude, c.longitude, c.country, c.admin1)}
                    className="w-full text-left p-3 rounded-xl hover:bg-[#F9F9FB] transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#6F7782] group-hover:text-[#536C8A]" />
                      <div>
                        <div className="text-sm font-medium text-[#17191C]">{c.name}</div>
                        <div className="text-xs text-[#6F7782]">
                          {[c.admin1, c.country].filter(Boolean).join(', ')}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-[#536C8A] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Select →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : query.trim().length >= 2 && !isSearching ? (
            <div className="py-8 text-center text-xs text-[#6F7782]">
              No matching locations found for "{query}". Try checking the spelling or searching a major nearby city.
            </div>
          ) : (
            <div>
              <div className="text-[11px] font-medium text-[#6F7782] uppercase tracking-wider mb-2">
                Popular Urban Hubs
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {POPULAR_CITIES.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => handleSelect(c.name, c.lat, c.lon, c.country, c.admin1)}
                    className="p-3 text-left rounded-xl border border-[#E4E5E9] hover:bg-[#F9F9FB] hover:border-[#A8B9D0]/60 transition-all flex items-center gap-2.5"
                  >
                    <MapPin className="w-4 h-4 text-[#65BFA7] shrink-0" />
                    <div className="overflow-hidden">
                      <div className="text-sm font-medium text-[#17191C] truncate">{c.name}</div>
                      <div className="text-xs text-[#6F7782] truncate">{c.country}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
