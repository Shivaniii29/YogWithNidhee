"use client"

import { useState, useEffect } from "react"
import { Star, Send, ChevronDown } from "lucide-react"

export default function SimpleReviews() {
  const [reviews, setReviews] = useState([])
  const [name, setName] = useState("")
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState("")
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("reviews")
    if (saved) {
      setReviews(JSON.parse(saved))
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name || rating === 0 || !comment) {
      alert("Please fill all fields")
      return
    }

    const newReview = {
      id: Date.now(),
      name,
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    }

    const updatedReviews = [newReview, ...reviews]
    setReviews(updatedReviews)
    localStorage.setItem("reviews", JSON.stringify(updatedReviews))

    setName("")
    setRating(0)
    setComment("")
  }

  const displayedReviews = showAll ? reviews : reviews.slice(0, 4)

  return (
    <section className="py-16 bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-pink-400 text-teal-900 px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg">
            Share Your Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4">What Our Customers Say</h2>
          <p className="text-lg text-teal-700 max-w-2xl mx-auto">
            Join hundreds of satisfied customers sharing their success stories
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-yellow-400 mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-teal-100 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-teal-900 mb-6">Write Your Review</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-teal-900 mb-2">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-teal-200 bg-white text-teal-900 placeholder:text-teal-400 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-200 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-teal-900 mb-3">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-all duration-200 hover:scale-125 active:scale-110"
                    >
                      <Star
                        className={`w-10 h-10 transition-all ${
                          star <= (hoverRating || rating)
                            ? "fill-yellow-400 text-yellow-400 drop-shadow-lg"
                            : "text-teal-200"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-teal-900 mb-2">Your Review</label>
                <textarea
                  placeholder="Share your experience with us..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 border-teal-200 bg-white text-teal-900 placeholder:text-teal-400 resize-none focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-200 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-yellow-400 text-white rounded-xl hover:from-pink-600 hover:to-yellow-500 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Submit Review
              </button>
            </form>
          </div>

          <div className="bg-gradient-to-br from-teal-800 to-teal-900 p-8 rounded-2xl shadow-xl text-white">
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-lg mb-6 leading-relaxed">
              "This program has completely transformed my life! The natural approach to healing and the supportive
              community made all the difference. I feel healthier and more balanced than ever before."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 flex items-center justify-center font-bold text-teal-900">
                S
              </div>
              <div>
                <p className="font-bold">Sarah singh</p>
                <p className="text-teal-300 text-sm">Verified Customer</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-teal-900 mb-6">Recent Reviews</h3>
          {reviews.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl shadow-lg border-2 border-teal-100">
              <Star className="w-16 h-16 text-teal-300 mx-auto mb-4" />
              <p className="text-teal-600 text-lg font-semibold">No reviews yet</p>
              <p className="text-teal-500">Be the first to share your experience!</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                {displayedReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white p-6 rounded-2xl shadow-lg border-2 border-teal-100 hover:shadow-xl hover:border-pink-200 transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-teal-400 to-teal-600 flex items-center justify-center font-bold text-white">
                          {review.name ? review.name.charAt(0).toUpperCase() : "?"}
                        </div>
                        <div>
                          <h4 className="font-bold text-teal-900">{review.name || "Anonymous"}</h4>
                          <p className="text-sm text-teal-600">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-teal-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-teal-800 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>

              {reviews.length > 4 && (
                <div className="text-center mt-8">
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-xl hover:from-teal-700 hover:to-teal-800 transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
                  >
                    {showAll ? "Show Less" : `Show More (${reviews.length - 4} more)`}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
