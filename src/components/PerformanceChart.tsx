import React from 'react';
import { motion } from 'framer-motion';
import { School } from '../types';

interface PerformanceChartProps {
  school: School;
}

export function PerformanceChart({ school }: PerformanceChartProps) {
  const maxScore = Math.max(...school.performance.academicResults.map(r => r.topScore));

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-6 text-[#FFE145]">Academic Performance</h3>
      
      {/* Academic Results Chart */}
      <div className="mb-8">
        <div className="flex items-end space-x-4 h-48">
          {school.performance.academicResults.map((result, index) => (
            <div key={result.year} className="flex-1 flex flex-col items-center">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(result.averageScore / maxScore) * 100}%` }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-full bg-[#FF5A36] rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#333333] px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Avg: {result.averageScore}%
                </div>
              </motion.div>
              <div className="mt-2 text-sm text-gray-400">{result.year}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-sm text-gray-400 mb-1">Top Score</h4>
          <div className="text-2xl font-bold text-[#FFE145]">
            {Math.max(...school.performance.academicResults.map(r => r.topScore))}%
          </div>
        </div>
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-sm text-gray-400 mb-1">Pass Rate</h4>
          <div className="text-2xl font-bold text-[#00A86B]">
            {Math.round(
              school.performance.academicResults.reduce((acc, curr) => acc + curr.passPercentage, 0) /
              school.performance.academicResults.length
            )}%
          </div>
        </div>
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-sm text-gray-400 mb-1">Rankings</h4>
          <div className="text-2xl font-bold text-[#FF5A36]">
            #{Math.min(...school.performance.rankings.map(r => r.rank))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h4 className="text-lg font-semibold mb-4 text-white">Recent Achievements</h4>
        <div className="space-y-4">
          {school.performance.achievements.slice(0, 3).map((achievement) => (
            <div key={achievement.title} className="bg-[#222222] p-4 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="font-medium text-white">{achievement.title}</h5>
                  <span className="text-sm text-gray-400">{achievement.category}</span>
                </div>
                <span className="text-sm text-[#FFE145]">{achievement.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}