import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Search, Check, Info, AlertCircle, DollarSign, Calendar } from 'lucide-react';
import { Scholarship } from '../types';

interface ScholarshipInfoProps {
  scholarships: Scholarship[];
}

export function ScholarshipInfo({ scholarships }: ScholarshipInfoProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showEligibility, setShowEligibility] = useState<string | null>(null);

  const scholarshipTypes = ['Merit', 'Need-based', 'Sports', 'Cultural', 'Other'];

  const filteredScholarships = scholarships.filter(scholarship => {
    const matchesSearch = scholarship.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || scholarship.type === selectedType;
    return matchesSearch && matchesType && scholarship.isActive;
  });

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6">
      <div className="flex items-center mb-6">
        <Award className="w-6 h-6 text-[#FFE145] mr-2" />
        <h3 className="text-xl font-semibold text-[#FFE145]">Scholarships & Financial Aid</h3>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search scholarships..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {scholarshipTypes.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(selectedType === type ? null : type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedType === type
                ? 'bg-[#FF5A36] text-white'
                : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredScholarships.map((scholarship) => (
          <motion.div
            key={scholarship.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#222222] p-4 rounded-lg"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-semibold text-white">{scholarship.name}</h4>
                <span className="text-sm text-gray-400">{scholarship.type}</span>
              </div>
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-[#00A86B]" />
                <span className="text-[#00A86B] font-semibold">
                  ₹{scholarship.amount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Deadline: {new Date(scholarship.deadline).toLocaleDateString()}</span>
              </div>
              {scholarship.isActive ? (
                <div className="flex items-center text-[#00A86B]">
                  <Check className="w-4 h-4 mr-1" />
                  <span>Active</span>
                </div>
              ) : (
                <div className="flex items-center text-[#FF5A36]">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  <span>Closed</span>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowEligibility(
                showEligibility === scholarship.id ? null : scholarship.id
              )}
              className="flex items-center text-sm text-[#FFE145] hover:text-[#ffd712] transition-colors"
            >
              <Info className="w-4 h-4 mr-1" />
              <span>View Eligibility Criteria</span>
            </button>

            {showEligibility === scholarship.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pl-4 border-l-2 border-[#333333]"
              >
                <h5 className="text-sm font-medium text-gray-400 mb-2">Eligibility Criteria:</h5>
                <ul className="space-y-2">
                  {scholarship.criteria.map((criterion, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-300">
                      <Check className="w-4 h-4 mr-2 text-[#00A86B] flex-shrink-0 mt-1" />
                      <span>{criterion}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}