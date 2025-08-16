import React from 'react';
import { motion } from 'framer-motion';
import { FilterOptions } from '../types';

interface AdvancedFiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export function AdvancedFilters({ filters, onFilterChange }: AdvancedFiltersProps) {
  const facilities = [
    'Swimming Pool',
    'Sports Complex',
    'Science Labs',
    'Library',
    'Smart Classes',
    'Computer Lab',
    'Playground',
    'Auditorium'
  ];

  const grades = [
    'Pre-Primary',
    'Primary',
    'Secondary',
    'Senior Secondary'
  ];

  const mediums = [
    'English',
    'Hindi',
    'Telugu',
    'Kannada',
    'Punjabi',
    'Tamil',
    'Malayalam',
    'Marathi',
    'Gujarati',
    'Bengali',
    'Urdu',
    'Odia'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-[#1a1a1a] p-6 rounded-xl space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Fee Range */}
        <div>
          <h4 className="text-sm font-semibold mb-2 text-[#FFE145]">Fee Range (₹)</h4>
          <input
            type="range"
            min="0"
            max="500000"
            step="10000"
            value={filters.feeRange?.[1] || 500000}
            onChange={(e) => onFilterChange({
              ...filters,
              feeRange: [0, parseInt(e.target.value)]
            })}
            className="w-full accent-[#FF5A36]"
          />
          <div className="text-sm text-gray-400">
            Up to ₹{(filters.feeRange?.[1] || 500000).toLocaleString()}/year
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h4 className="text-sm font-semibold mb-2 text-[#FFE145]">Minimum Rating</h4>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => onFilterChange({
                  ...filters,
                  rating: rating === filters.rating ? null : rating
                })}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
                  ${filters.rating === rating ? 'bg-[#FF5A36]' : 'bg-[#333333] hover:bg-[#444444]'}`}
              >
                {rating}
              </button>
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div>
          <h4 className="text-sm font-semibold mb-2 text-[#FFE145]">Facilities</h4>
          <div className="flex flex-wrap gap-2">
            {facilities.map((facility) => (
              <button
                key={facility}
                onClick={() => onFilterChange({
                  ...filters,
                  facilities: filters.facilities.includes(facility)
                    ? filters.facilities.filter(f => f !== facility)
                    : [...filters.facilities, facility]
                })}
                className={`px-3 py-1 rounded-full text-sm transition-colors
                  ${filters.facilities.includes(facility)
                    ? 'bg-[#00A86B] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'}`}
              >
                {facility}
              </button>
            ))}
          </div>
        </div>

        {/* Medium of Instruction */}
        <div>
          <h4 className="text-sm font-semibold mb-2 text-[#FFE145]">Medium of Instruction</h4>
          <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto custom-scrollbar">
            {mediums.map((medium) => (
              <button
                key={medium}
                onClick={() => onFilterChange({
                  ...filters,
                  mediumOfInstruction: filters.mediumOfInstruction.includes(medium)
                    ? filters.mediumOfInstruction.filter(m => m !== medium)
                    : [...filters.mediumOfInstruction, medium]
                })}
                className={`px-3 py-1 rounded-full text-sm transition-colors
                  ${filters.mediumOfInstruction.includes(medium)
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'}`}
              >
                {medium}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Fee Calculator */}
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-sm font-semibold mb-3 text-[#FFE145]">Fee Calculator</h4>
          <div className="space-y-2">
            <div>
              <label className="text-sm text-gray-400">Admission Fee</label>
              <input
                type="number"
                className="w-full px-3 py-2 bg-[#333333] rounded text-white"
                placeholder="Enter amount"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400">Monthly Fee</label>
              <input
                type="number"
                className="w-full px-3 py-2 bg-[#333333] rounded text-white"
                placeholder="Enter amount"
              />
            </div>
            <button className="w-full px-4 py-2 bg-[#FF5A36] text-white rounded hover:bg-[#ff4a23] transition-colors">
              Calculate Total
            </button>
          </div>
        </div>

        {/* Scholarship Info */}
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-sm font-semibold mb-3 text-[#FFE145]">Scholarships & Aid</h4>
          <div className="space-y-2">
            <div className="flex items-center text-gray-300">
              <span className="w-3 h-3 bg-[#00A86B] rounded-full mr-2"></span>
              Merit-based Scholarships
            </div>
            <div className="flex items-center text-gray-300">
              <span className="w-3 h-3 bg-[#FF5A36] rounded-full mr-2"></span>
              Need-based Financial Aid
            </div>
            <div className="flex items-center text-gray-300">
              <span className="w-3 h-3 bg-[#FFE145] rounded-full mr-2"></span>
              Sports Scholarships
            </div>
            <button className="w-full px-4 py-2 bg-[#00A86B] text-white rounded hover:bg-[#009960] transition-colors">
              Check Eligibility
            </button>
          </div>
        </div>

        {/* Admission Tracker */}
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-sm font-semibold mb-3 text-[#FFE145]">Admission Status</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Application Status</span>
              <span className="text-[#00A86B]">Open</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Last Date</span>
              <span className="text-white">March 31, 2025</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Available Seats</span>
              <span className="text-white">45</span>
            </div>
            <button className="w-full px-4 py-2 bg-[#FFE145] text-gray-900 rounded hover:bg-[#ffd712] transition-colors">
              Track Application
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}