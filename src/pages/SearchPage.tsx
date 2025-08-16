import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchBar } from '../components/SearchBar';
import { Map } from '../components/Map';
import { BoardFilter } from '../components/BoardFilter';
import { AdvancedFilters } from '../components/AdvancedFilters';
import { SchoolCard } from '../components/SchoolCard';
import { School, BoardType, FilterOptions } from '../types';

export function SearchPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [selectedBoard, setSelectedBoard] = useState<BoardType | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    board: null,
    feeRange: null,
    facilities: [],
    grades: [],
    rating: null,
    mediumOfInstruction: []
  });

  const handleSearch = (location: string) => {
    // TODO: Implement actual search logic
    console.log('Searching near:', location);
  };

  const handleSchoolSelect = (school: School) => {
    // TODO: Implement school selection logic
    console.log('Selected school:', school);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-6 gradient-text">Find Schools Near You</h1>
          <SearchBar onSearch={handleSearch} />
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Map schools={schools} onSchoolSelect={handleSchoolSelect} />
        </motion.div>

        {/* Filters Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <BoardFilter
            selectedBoard={selectedBoard}
            onBoardSelect={setSelectedBoard}
          />
          <AdvancedFilters
            filters={filters}
            onFilterChange={setFilters}
          />
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {schools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}