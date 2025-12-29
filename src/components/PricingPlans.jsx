"use client";

import { Check, X, Sparkles, Crown, Zap } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function PricingPlans({ onSelectPlan }) {
  const plans = [
    {
      name: "JUMP START",
      subtitle: "PCOD/PCOS Balance Foundation",
      icon: Zap,
      iconColor: "from-blue-500 to-cyan-500",
      price: "₹3,999",
      duration: "3-Month Access",
      sessions: "3 days/week (Mon, Wed, Fri)",
      timing: "45-min sessions | Morning 8:15 AM or Evening 7:30 PM",
      features: [
        { text: "Live yoga for hormone balance", included: true },
        { text: "Gut & metabolism support", included: true },
        { text: "Community group access", included: true },
        { text: "Session recordings", included: false },
        { text: "WhatsApp support", included: false },
        { text: "Personalized diet", included: false },
      ],
      popular: false,
      gradient: "from-blue-50 to-cyan-50",
      borderColor: "border-blue-300",
      buttonColor: "from-blue-500 to-cyan-500",
    },
    {
      name: "PRO",
      subtitle: "PCOD/PCOS Healing & Fertility Boost",
      icon: Sparkles,
      iconColor: "from-pink-500 to-rose-500",
      price: "₹6,999",
      duration: "3-Month Access",
      sessions: "5 days/week",
      timing: "Session recordings included",
      features: [
        { text: "Everything in JUMP START", included: true },
        { text: "Ovulation & insulin resistance focus", included: true },
        { text: "Weekly progress tracking", included: true },
        { text: "WhatsApp support", included: true },
        { text: "Session recordings", included: true },
        { text: "Personalized fertility diet", included: false },
        { text: "Ayurvedic consultation", included: false },
      ],
      popular: true,
      gradient: "from-pink-50 to-rose-50",
      borderColor: "border-pink-400",
      buttonColor: "from-pink-500 to-rose-500",
    },
    {
      name: "PREMIUM",
      subtitle: "PCOD/PCOS Reversal & Natural Conception",
      icon: Crown,
      iconColor: "from-purple-500 to-indigo-500",
      price: "₹9,999",
      duration: "3-Month Access",
      sessions: "Complete transformation package",
      timing: "Everything you need for natural healing",
      features: [
        { text: "Everything in PRO", included: true },
        { text: "Saturday special sessions", included: true },
        { text: "Personalized PCOD-friendly diet", included: true },
        { text: "Fertility-focused yoga & breathwork", included: true },
        { text: "Natural detox support", included: true },
        { text: "Emotional wellness practices", included: true },
        { text: "Priority WhatsApp support", included: true },
      ],
      popular: false,
      gradient: "from-purple-50 to-indigo-50",
      borderColor: "border-purple-400",
      buttonColor: "from-purple-500 to-indigo-500",
    },
  ];

  const videoTestimonials = [
    {
      id: 1,
      videoUrl: "/videos/testimonial-1.mp4",
      thumbnail: "/yoga-meditation-thumbnail.jpg",
      title: "Sarah's Journey",
      description: "Reversed PCOS in 3 months",
    },
    {
      id: 2,
      videoUrl: "/videos/testimonial-2.mp4",
      thumbnail: "/health-success-story-thumbnail.jpg",
      title: "Priya's Success",
      description: "Natural conception after 2 years",
    },
    {
      id: 3,
      videoUrl: "/videos/testimonial-3.mp4",
      thumbnail: "/wellness-exercises-thumbnail.jpg",
      title: "Anjali's Transformation",
      description: "Lost 15kg, balanced hormones",
    },
    {
      id: 4,
      videoUrl: "/videos/testimonial-4.mp4",
      thumbnail: "/breathwork-practice-thumbnail.jpg",
      title: "Meera's Story",
      description: "Regular cycles restored",
    },
  ];

  const scrollContainerRef = useRef(null);
  const videoRefs = useRef([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, [isClient]);

  return (
    <section className="py-10 bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-pink-400 text-teal-900 px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg">
            Choose Your Healing Path
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-teal-900 mb-4">
            Pricing Plans
          </h2>
          <p className="text-xl text-teal-700 max-w-2xl mx-auto">
            Start your journey to natural healing and hormonal balance
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-b ${plan.gradient} rounded-3xl p-8 ${plan.borderColor} shadow-xl hover:-translate-y-2 transition-all ${
                plan.popular ? "scale-105 border-4" : ""
              }`}
            >
              <div
                className={`bg-gradient-to-r ${plan.iconColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}
              >
                <plan.icon size={32} className="text-white" />
              </div>

              <h3 className="text-2xl font-bold text-teal-900">{plan.name}</h3>
              <p className="text-sm text-teal-700 mb-6">{plan.subtitle}</p>

              <div className="space-y-3 mb-6">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex gap-3">
                    {f.included ? (
                      <Check size={16} className="text-green-500" />
                    ) : (
                      <X size={16} className="text-gray-400" />
                    )}
                    <span className={f.included ? "text-teal-900" : "text-gray-400"}>
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full bg-gradient-to-r ${plan.buttonColor} text-white py-4 rounded-full font-bold`}
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
