import React from 'react';
import { MapPin, Star } from 'lucide-react';
import { School } from '../types';

interface SchoolCardProps {
  school: School;
}

export function SchoolCard({ school }: SchoolCardProps) {
  return (
    <div className="bg-[#1a1a1a] rounded-lg overflow-hidden hover:shadow-lg transition-shadow card-hover">
      <img
        src={school.image}
        alt={school.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-white">{school.name}</h3>
          <div className="flex items-center bg-[#333333] px-2 py-1 rounded">
            <Star className="text-[#FFE145] w-4 h-4 mr-1" />
            <span className="text-sm font-medium text-white">{school.rating}</span>
          </div>
        </div>
        
        <div className="mt-2 flex items-center text-gray-400">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{school.address}</span>
        </div>

        <div className="mt-3">
          <span className="text-sm font-medium text-[#FF5A36] bg-[#333333] px-2 py-1 rounded">
            {school.board}
          </span>
          <span className="ml-2 text-sm text-gray-400">
            ₹{school.fees.min.toLocaleString()} - ₹{school.fees.max.toLocaleString()}/year
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {school.facilities.slice(0, 3).map((facility) => (
            <span
              key={facility}
              className="text-xs bg-[#333333] text-gray-300 px-2 py-1 rounded"
            >
              {facility}
            </span>
          ))}
          {school.facilities.length > 3 && (
            <span className="text-xs text-gray-400">
              +{school.facilities.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}