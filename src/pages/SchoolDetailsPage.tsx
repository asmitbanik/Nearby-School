import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Globe, Star, MessageCircle } from 'lucide-react';
import { Map } from '../components/Map';
import { ReviewSection } from '../components/ReviewSection';
import { PerformanceChart } from '../components/PerformanceChart';
import { FeeCalculator } from '../components/FeeCalculator';
import { Forum } from '../components/Forum';
import { School, Review } from '../types';

export function SchoolDetailsPage() {
  const { id } = useParams();
  const [school, setSchool] = useState<School | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'forum'>('overview');

  const handleAddReview = (review: Omit<Review, 'id' | 'date'>) => {
    // TODO: Implement review submission
    console.log('New review:', review);
  };

  if (!school) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4 gradient-text">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <img
            src={school.image}
            alt={school.name}
            className="w-full h-64 object-cover rounded-xl mb-6"
          />
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold gradient-text">{school.name}</h1>
              <div className="flex items-center mt-2 text-gray-400">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{school.address}</span>
              </div>
            </div>
            <div className="flex items-center bg-[#1a1a1a] px-4 py-2 rounded-lg">
              <Star className="text-[#FFE145] w-6 h-6 mr-2" />
              <span className="text-2xl font-bold">{school.rating}</span>
            </div>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-8 border-b border-[#333333]">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'overview'
                ? 'text-[#FFE145] border-b-2 border-[#FFE145]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'performance'
                ? 'text-[#FFE145] border-b-2 border-[#FFE145]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Performance
          </button>
          <button
            onClick={() => setActiveTab('forum')}
            className={`px-4 py-2 font-medium transition-colors flex items-center ${
              activeTab === 'forum'
                ? 'text-[#FFE145] border-b-2 border-[#FFE145]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <MessageCircle className="w-4 h-4 mr-1" />
            Community
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div className="bg-[#1a1a1a] p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-[#FFE145]">School Information</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-400">Board</h4>
                    <p className="text-lg">{school.board}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-400">Medium of Instruction</h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {school.mediumOfInstruction.map((medium) => (
                        <span
                          key={medium}
                          className="px-3 py-1 bg-[#333333] rounded-full text-sm"
                        >
                          {medium}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <FeeCalculator
                initialAdmissionFee={school.fees.admission}
                initialMonthlyFee={school.fees.monthly}
              />
            </div>

            <div className="space-y-8">
              <Map
                schools={[school]}
                onSchoolSelect={() => {}}
              />

              <div className="bg-[#1a1a1a] p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-[#FFE145]">Facilities</h3>
                <div className="flex flex-wrap gap-2">
                  {school.facilities.map((facility) => (
                    <span
                      key={facility}
                      className="px-3 py-1 bg-[#333333] rounded-full text-sm"
                    >
                      {facility}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <PerformanceChart school={school} />
        )}

        {activeTab === 'forum' && (
          <Forum />
        )}

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <ReviewSection
            reviews={school.reviews}
            onAddReview={handleAddReview}
          />
        </motion.div>
      </div>
    </div>
  );
}