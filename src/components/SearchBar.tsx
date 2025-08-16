import React, { useState, useEffect } from 'react';
import { Search, MapPin, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBarProps {
  onSearch: (location: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    // Ask for location permission when component mounts
    if ('geolocation' in navigator) {
      navigator.permissions.query({ name: 'geolocation' }).then(result => {
        if (result.state === 'prompt') {
          // We'll wait for the user to click the location button
        } else if (result.state === 'granted') {
          getCurrentLocation();
        }
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocationError(null);
    if (location.trim()) {
      onSearch(location);
    }
  };

  const getCurrentLocation = () => {
    setLocationError(null);
    setIsLocating(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onSearch(`${latitude},${longitude}`);
          setIsLocating(false);
        },
        (error) => {
          setIsLocating(false);
          switch (error.code) {
            case error.PERMISSION_DENIED:
              setLocationError("Please allow location access to find nearby schools.");
              break;
            case error.POSITION_UNAVAILABLE:
              setLocationError("Location information is unavailable.");
              break;
            case error.TIMEOUT:
              setLocationError("Location request timed out.");
              break;
            default:
              setLocationError("An unknown error occurred.");
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    } else {
      setLocationError("Geolocation is not supported by your browser.");
      setIsLocating(false);
    }
  };

  return (
    <div className="w-full max-w-3xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Enter your location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 pl-12 text-lg rounded-lg bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FF5A36] focus:border-transparent placeholder-gray-500"
          />
          <Search className="absolute left-4 text-gray-400" size={20} />
          <button
            type="button"
            onClick={getCurrentLocation}
            className="absolute right-4 text-[#FF5A36] hover:text-[#ff4a23] transition-colors focus:outline-none"
            title="Use current location"
            disabled={isLocating}
          >
            {isLocating ? (
              <Loader className="w-5 h-5 animate-spin" />
            ) : (
              <MapPin size={20} />
            )}
          </button>
        </div>
      </form>

      <AnimatePresence>
        {locationError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 text-[#FF5A36] text-sm flex items-center"
          >
            <MapPin className="w-4 h-4 mr-2" />
            {locationError}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}