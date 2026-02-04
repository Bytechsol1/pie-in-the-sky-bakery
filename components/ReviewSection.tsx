import React, { useState } from 'react';
import { INITIAL_REVIEWS } from '../constants';
import { Star, MessageSquare, Plus, X } from 'lucide-react';

const ReviewSection: React.FC = () => {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [newRating, setNewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const newReview = {
        id: reviews.length + 1,
        author: "Valued Customer",
        rating: newRating,
        text: newReviewText,
        date: "Just now"
      };
      setReviews([newReview, ...reviews]);
      setNewReviewText('');
      setIsSubmitting(false);
      setShowForm(false);
    }, 800);
  };

  return (
    <section id="reviews" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">Customer Love</h2>
          <p className="text-stone-500 mt-4 text-lg">See why locals have loved us for 17 years.</p>
        </div>

        {/* Existing Reviews List */}
        <div className="grid gap-8 mb-12">
          {reviews.map((review) => (
            <div key={review.id} className="bg-bakery-50 p-8 rounded-2xl border border-bakery-100 flex flex-col sm:flex-row gap-6 hover:border-bakery-200 transition-colors shadow-sm">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-gradient-to-br from-bakery-200 to-bakery-300 rounded-full flex items-center justify-center text-bakery-800 font-bold text-2xl shadow-inner">
                  {review.author.charAt(0)}
                </div>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-xl text-stone-800">{review.author}</h4>
                  <span className="text-sm text-stone-400 font-medium">{review.date}</span>
                </div>
                <div className="flex mb-3 text-bakery-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} />
                  ))}
                </div>
                <p className="text-stone-600 text-lg leading-relaxed italic">"{review.text}"</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toggle Button / Form */}
        <div className="mt-12">
          {!showForm ? (
            <div className="text-center">
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 bg-stone-800 text-white px-8 py-4 rounded-full font-bold hover:bg-stone-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Plus size={20} />
                Write a Review
              </button>
            </div>
          ) : (
            <div className="bg-stone-50 p-8 md:p-10 rounded-2xl shadow-inner border border-stone-200 animate-fade-in-up">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                  <MessageSquare className="text-bakery-600" size={24} />
                  <h3 className="text-2xl font-bold text-stone-800">Share Your Experience</h3>
                </div>
                <button onClick={() => setShowForm(false)} className="text-stone-400 hover:text-stone-600 transition">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label className="block text-sm font-bold text-stone-700 mb-3 uppercase tracking-wide">How would you rate us?</label>
                  <div className="flex gap-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className={`focus:outline-none transition-transform hover:scale-110 ${newRating >= star ? 'text-bakery-500' : 'text-stone-300'}`}
                      >
                        <Star size={32} fill={newRating >= star ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                  <p className="text-sm text-bakery-600 font-medium mt-2">
                    {newRating === 5 ? "First-class!" : newRating === 4 ? "Better than most" : newRating === 3 ? "About what I expected" : "Needs improvement"}
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-bold text-stone-700 mb-3 uppercase tracking-wide">Your Review</label>
                  <textarea
                    required
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    className="w-full p-4 border border-stone-300 rounded-xl focus:ring-2 focus:ring-bakery-400 focus:border-bakery-400 outline-none min-h-[120px] text-stone-700 bg-white"
                    placeholder="Tell us what you liked..."
                  ></textarea>
                </div>

                <div className="flex gap-4">
                   <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex-1 bg-bakery-600 text-white font-bold py-4 rounded-xl hover:bg-bakery-700 transition shadow-md ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Posting...' : 'Post Review'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-6 py-4 rounded-xl border-2 border-stone-300 text-stone-600 font-bold hover:bg-stone-100 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;