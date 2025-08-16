import React, { useState } from 'react';
import { Modal } from './Modal';
import { Calculator } from 'lucide-react';

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CalculatorModal({ isOpen, onClose }: CalculatorModalProps) {
  const [values, setValues] = useState({
    initialValue: 0,
    growthRate: 5,
    years: 1,
    compoundingFrequency: 12,
  });

  const calculateFutureValue = () => {
    const { initialValue, growthRate, years, compoundingFrequency } = values;
    const r = growthRate / 100;
    const n = compoundingFrequency;
    const t = years;
    return initialValue * Math.pow(1 + r/n, n * t);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Performance Calculator">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Initial Value
          </label>
          <input
            type="number"
            value={values.initialValue}
            onChange={(e) => setValues({ ...values, initialValue: Number(e.target.value) })}
            className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Growth Rate (%)
          </label>
          <input
            type="number"
            value={values.growthRate}
            onChange={(e) => setValues({ ...values, growthRate: Number(e.target.value) })}
            className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Time Period (Years)
          </label>
          <input
            type="number"
            value={values.years}
            onChange={(e) => setValues({ ...values, years: Number(e.target.value) })}
            className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Compounding Frequency
          </label>
          <select
            value={values.compoundingFrequency}
            onChange={(e) => setValues({ ...values, compoundingFrequency: Number(e.target.value) })}
            className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          >
            <option value={1}>Annually</option>
            <option value={2}>Semi-annually</option>
            <option value={4}>Quarterly</option>
            <option value={12}>Monthly</option>
          </select>
        </div>

        <div className="bg-[#222222] p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">Future Value:</span>
            <span className="text-xl font-bold text-[#00A86B]">
              ₹{calculateFutureValue().toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
}