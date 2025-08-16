import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Review } from '../types';

interface ReviewSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export function ReviewSection({ reviews, onAddReview }: ReviewSectionProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [userName, setUserName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating && comment && userName) {
      onAddReview({
        userId: 'temp-user-id', // Replace with actual user ID when auth is implemented
        userName,
        rating,
        comment
      });
      setRating(0);
      setComment('');
      setUserName('');
    }
  };

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-6 text-[#FFE145]">Reviews & Ratings</h3>

      {/* Review Form */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Your Name</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-[#333333] text-white border-none focus:ring-2 focus:ring-[#FF5A36]"
            placeholder="Enter your name"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                className="focus:outline-none"
              >
                <Star
                  className={`w-6 h-6 ${
                    value <= rating ? 'text-[#FFE145] fill-current' : 'text-gray-400'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Your Review</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-[#333333] text-white border-none focus:ring-2 focus:ring-[#FF5A36]"
            rows={4}
            placeholder="Share your experience..."
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-[#FF5A36] text-white rounded-lg hover:bg-[#ff4a23] transition-colors"
        >
          Submit Review
        </button>
      </form>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#222222] p-4 rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{review.userName}</span>
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`w-4 h-4 ${
                      index < review.rating ? 'text-[#FFE145] fill-current' : 'text-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-gray-300">{review.comment}</p>
            <span className="text-sm text-gray-400 mt-2 block">
              {new Date(review.date).toLocaleDateString()}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}