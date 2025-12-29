"use client"

import { useState } from "react"
import { X, User, Mail, Phone, Calendar } from "lucide-react"

export default function BookingModal({ isOpen, onClose, selectedPlan }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: selectedPlan,
    timeSlot: "Morning 8:15 AM",
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `Hi! I want to book the *${formData.plan}* plan.%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Preferred Time:* ${formData.timeSlot}%0A%0APlease share the payment details!`

    window.open(`https://wa.me/917047791125?text=${message}`, "_blank")

    onClose()
    setFormData({
      name: "",
      email: "",
      phone: "",
      plan: "",
      timeSlot: "Morning 8:15 AM",
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl max-h-[97vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-5 rounded-t-3xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
          >
            <X size={24} />
          </button>

          <h2 className="text-2xl font-extrabold mb-2">Book Your Spot! 🌸</h2>
          <p className="text-teal-100">Fill in your details to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-teal-900 mb-2">
              <User size={18} />
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:border-teal-500 focus:outline-none"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-teal-900 mb-2">
              <Mail size={18} />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:border-teal-500 focus:outline-none"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-teal-900 mb-2">
              <Phone size={18} />
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:border-teal-500 focus:outline-none"
              placeholder="10-digit mobile number"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-teal-900 mb-2">
              <Calendar size={18} />
              Preferred Time Slot
            </label>
            <select
              name="timeSlot"
              value={formData.timeSlot}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-teal-200 rounded-xl focus:border-teal-500 focus:outline-none"
            >
              <option value="Morning 8:15 AM">Morning 6:00 AM</option>
              <option value="Morning 8:15 AM">Morning 8:00 AM Group Class</option>
              <option value="Morning 8:15 AM">Flexible Class</option>


              <option value="Evening 7:30 PM">Evening 7:30 PM</option>
            </select>
          </div>

          <div className="bg-teal-50 border-2 border-teal-200 rounded-xl p-4">
            <div className="text-sm text-teal-700 mb-1">Selected Plan:</div>
            <div className="text-lg font-bold text-teal-900">{selectedPlan}</div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3.5 rounded-xl font-bold text-lg transition-all shadow-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3.5 rounded-xl font-bold text-lg hover:scale-105 transition-all shadow-lg"
            >
              Continue
            </button>
          </div>

          <p className="text-xs text-center text-teal-600">You'll be redirected to WhatsApp to complete your booking</p>
        </form>
      </div>
    </div>
  )
}
