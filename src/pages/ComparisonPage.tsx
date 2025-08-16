import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { School } from '../types';
import { SchoolCard } from '../components/SchoolCard';
import { 
  BarChart2, Award, BookOpen, Users, DollarSign, MapPin, 
  Filter, ChevronDown, Check, Star, Building2
} from 'lucide-react';

export function ComparisonPage() {
  const [selectedSchools, setSelectedSchools] = useState<School[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'academic' | 'facilities' | 'fees'>('overview');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [highlightedFeatures, setHighlightedFeatures] = useState<string[]>([]);

  const comparisonCategories = {
    overview: [
  { name: 'Board', icon: <img src="/logo.svg" alt="Board" className="w-4 h-4 inline" /> },
      { name: 'Rating', icon: <Star className="w-4 h-4" /> },
      { name: 'Distance', icon: <MapPin className="w-4 h-4" /> },
      { name: 'Student-Teacher Ratio', icon: <Users className="w-4 h-4" /> },
      { name: 'Year Established', icon: <Building2 className="w-4 h-4" /> },
      { name: 'Campus Size', icon: <MapPin className="w-4 h-4" /> }
    ],
    academic: [
      { name: 'Average Score', icon: <BarChart2 className="w-4 h-4" /> },
      { name: 'Pass Percentage', icon: <Award className="w-4 h-4" /> },
  { name: 'University Placements', icon: <img src="/logo.svg" alt="University Placements" className="w-4 h-4 inline" /> },
      { name: 'Academic Awards', icon: <Award className="w-4 h-4" /> },
      { name: 'Special Programs', icon: <BookOpen className="w-4 h-4" /> },
      { name: 'Faculty Qualification', icon: <Users className="w-4 h-4" /> }
    ],
    facilities: [
      { name: 'Sports Facilities', icon: <Award className="w-4 h-4" /> },
      { name: 'Labs', icon: <BookOpen className="w-4 h-4" /> },
      { name: 'Library', icon: <BookOpen className="w-4 h-4" /> },
  { name: 'Smart Classrooms', icon: <img src="/logo.svg" alt="Smart Classrooms" className="w-4 h-4 inline" /> },
      { name: 'Transportation', icon: <MapPin className="w-4 h-4" /> },
      { name: 'Medical Facility', icon: <Users className="w-4 h-4" /> }
    ],
    fees: [
      { name: 'Admission Fee', icon: <DollarSign className="w-4 h-4" /> },
      { name: 'Monthly Fee', icon: <DollarSign className="w-4 h-4" /> },
      { name: 'Annual Fee', icon: <DollarSign className="w-4 h-4" /> },
      { name: 'Lab Charges', icon: <DollarSign className="w-4 h-4" /> },
      { name: 'Transportation Fee', icon: <DollarSign className="w-4 h-4" /> },
      { name: 'Scholarships Available', icon: <Award className="w-4 h-4" /> }
    ]
  };

  const filterOptions = [
    'Show Only Differences',
    'Highlight Best Values',
    'Hide Empty Fields',
    'Show Percentage Differences'
  ];

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const toggleHighlight = (feature: string) => {
    setHighlightedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const getComparisonValue = (school: School, feature: string) => {
    // This would be replaced with actual data from the school object
    const mockData: { [key: string]: any } = {
      'Rating': { value: 4.5, type: 'rating' },
      'Distance': { value: '2.5 km', type: 'text' },
      'Student-Teacher Ratio': { value: '15:1', type: 'text' },
      'Average Score': { value: 85, type: 'percentage' },
      'Pass Percentage': { value: 92, type: 'percentage' },
      'Campus Size': { value: '5 acres', type: 'text' },
      'Monthly Fee': { value: 5000, type: 'currency' }
    };

    return mockData[feature] || { value: '-', type: 'text' };
  };

  const renderComparisonValue = (value: { value: any, type: string }) => {
    switch (value.type) {
      case 'rating':
        return (
          <div className="flex items-center">
            <span className="mr-1">{value.value}</span>
            <Star className="w-4 h-4 text-[#FFE145] fill-current" />
          </div>
        );
      case 'percentage':
        return (
          <div className="relative w-full h-4 bg-[#333333] rounded">
            <div 
              className="absolute h-full bg-[#00A86B] rounded"
              style={{ width: `${value.value}%` }}
            />
            <span className="absolute right-2 text-xs text-white">
              {value.value}%
            </span>
          </div>
        );
      case 'currency':
        return `₹${value.value.toLocaleString()}`;
      default:
        return value.value;
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Compare Schools</h1>
              <p className="text-gray-400 mt-2">
                Select up to 3 schools to compare their features side by side
              </p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-[#1a1a1a] rounded-lg hover:bg-[#222222] transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <div className="bg-[#1a1a1a] p-4 rounded-xl">
                <div className="flex flex-wrap gap-4">
                  {filterOptions.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => toggleFilter(filter)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        selectedFilters.includes(filter)
                          ? 'bg-[#FF5A36] text-white'
                          : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                      }`}
                    >
                      {selectedFilters.includes(filter) && (
                        <Check className="w-4 h-4" />
                      )}
                      <span>{filter}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {selectedSchools.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <h2 className="text-2xl font-semibold mb-4">No Schools Selected</h2>
            <p className="text-gray-400">
              Add schools from the search page to compare them
            </p>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8"
            >
              {selectedSchools.map((school) => (
                <div key={school.id} className="relative">
                  <SchoolCard school={school} />
                  <button
                    onClick={() => setSelectedSchools(schools => 
                      schools.filter(s => s.id !== school.id)
                    )}
                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </motion.div>

            {/* Comparison Tabs */}
            <div className="flex space-x-4 mb-8 border-b border-[#333333] overflow-x-auto">
              <TabButton
                active={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                icon={<BarChart2 className="w-4 h-4" />}
                label="Overview"
              />
              <TabButton
                active={activeTab === 'academic'}
                onClick={() => setActiveTab('academic')}
                icon={<BookOpen className="w-4 h-4" />}
                label="Academic"
              />
              <TabButton
                active={activeTab === 'facilities'}
                onClick={() => setActiveTab('facilities')}
                icon={<Award className="w-4 h-4" />}
                label="Facilities"
              />
              <TabButton
                active={activeTab === 'fees'}
                onClick={() => setActiveTab('fees')}
                icon={<DollarSign className="w-4 h-4" />}
                label="Fees"
              />
            </div>

            {/* Comparison Table */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="overflow-x-auto"
            >
              <table className="w-full bg-[#1a1a1a] rounded-xl">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="p-4 text-left text-[#FFE145]">Feature</th>
                    {selectedSchools.map((school) => (
                      <th key={school.id} className="p-4 text-left">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-[#FF5A36]" />
                          <span>{school.name}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonCategories[activeTab].map(({ name: feature, icon }) => (
                    <motion.tr
                      key={feature}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`border-b border-gray-700 hover:bg-[#222222] transition-colors ${
                        highlightedFeatures.includes(feature) ? 'bg-[#2a2a2a]' : ''
                      }`}
                    >
                      <td className="p-4">
                        <button
                          onClick={() => toggleHighlight(feature)}
                          className="flex items-center space-x-2 font-medium hover:text-[#FFE145] transition-colors"
                        >
                          {icon}
                          <span>{feature}</span>
                        </button>
                      </td>
                      {selectedSchools.map((school) => (
                        <td key={school.id} className="p-4">
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-gray-300"
                          >
                            {renderComparisonValue(getComparisonValue(school, feature))}
                          </motion.div>
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            {/* Comparison Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#1a1a1a] p-6 rounded-xl"
              >
                <h3 className="text-xl font-semibold mb-4 text-[#FFE145]">Academic Performance</h3>
                <div className="space-y-4">
                  {selectedSchools.map((school) => (
                    <div key={school.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{school.name}</span>
                        <span>85%</span>
                      </div>
                      <div className="w-full h-2 bg-[#333333] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '85%' }}
                          className="h-full bg-[#00A86B]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#1a1a1a] p-6 rounded-xl"
              >
                <h3 className="text-xl font-semibold mb-4 text-[#FFE145]">Fee Structure</h3>
                <div className="space-y-4">
                  {selectedSchools.map((school) => (
                    <div key={school.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{school.name}</span>
                        <span>₹50,000</span>
                      </div>
                      <div className="w-full h-2 bg-[#333333] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '60%' }}
                          className="h-full bg-[#FF5A36]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-4 py-2 font-medium whitespace-nowrap transition-colors ${
        active
          ? 'text-[#FFE145] border-b-2 border-[#FFE145]'
          : 'text-gray-400 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}