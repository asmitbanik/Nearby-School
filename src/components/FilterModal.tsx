import React, { useState } from 'react';
import { Modal } from './Modal';
import { Check } from 'lucide-react';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}

export function FilterModal({ isOpen, onClose, onApply }: FilterModalProps) {
  const [selectedFilters, setSelectedFilters] = useState({
    timeRange: 'yearly',
    dataType: 'absolute',
    showTrends: true,
    compareWith: [],
  });

  const timeRanges = ['yearly', 'quarterly', 'monthly'];
  const dataTypes = ['absolute', 'relative', 'percentile'];
  const comparisonOptions = [
    'Previous Period',
    'Industry Average',
    'Top Performers',
    'Similar Schools',
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Filter Options">
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">Time Range</h4>
          <div className="flex space-x-2">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedFilters({ ...selectedFilters, timeRange: range })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilters.timeRange === range
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">Data Type</h4>
          <div className="flex space-x-2">
            {dataTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedFilters({ ...selectedFilters, dataType: type })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilters.dataType === type
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">Compare With</h4>
          <div className="grid grid-cols-2 gap-2">
            {comparisonOptions.map((option) => (
              <button
                key={option}
                onClick={() => {
                  const newCompare = selectedFilters.compareWith.includes(option)
                    ? selectedFilters.compareWith.filter((o) => o !== option)
                    : [...selectedFilters.compareWith, option];
                  setSelectedFilters({ ...selectedFilters, compareWith: newCompare });
                }}
                className={`flex items-center justify-between px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilters.compareWith.includes(option)
                    ? 'bg-[#00A86B] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                }`}
              >
                <span>{option}</span>
                {selectedFilters.compareWith.includes(option) && (
                  <Check className="w-4 h-4" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onApply(selectedFilters);
              onClose();
            }}
            className="px-4 py-2 bg-[#FF5A36] text-white rounded-lg hover:bg-[#ff4a23] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </Modal>
  );
}