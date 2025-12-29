"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Service1 from '../assets/Service1.jpg'
import Service2 from '../assets/Service2.jpeg'
import Service3 from '../assets/Service3.jpeg'
import Service4 from '../assets/Service4.jpeg'
import Service5 from '../assets/Service5.jpg'
import Service6 from '../assets/Service6.jpg'
import Service7 from '../assets/Service7.jpg'
import Service8 from '../assets/Service8.jpg'








export default function ProgramsSwiperSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [slidesPerView, setSlidesPerView] = useState(3)

  const programs = [
    {
      title: "PCOD / PCOS Healing Yoga",
      description: "Hormone balance • Period regulation • Weight & mood control",
      image: Service1,
      imageQuery: "woman practicing yoga for hormone balance and PCOS healing",
    },
    {
      title: "Thyroid & Hormonal Balance Yoga",
      description: "Metabolism support • Fatigue & hair fall relief",
      image: Service2,
      imageQuery: "woman doing yoga for thyroid and hormonal balance",
    },
    {
      title: "Stress & Anxiety Healing Program",
      description: "Pranayama • Meditation • Yoga Nidra",
      image: Service3,
      imageQuery: "peaceful woman meditating for stress relief and anxiety healing",
    },
    {
      title: "Infertility / Fertility Support Yoga",
      description: "Natural conception support • Pelvic & womb health",
      image:Service4,
      imageQuery: "woman practicing fertility yoga for natural conception",
    },
    {
      title: "Prenatal Yoga",
      description: "Safe pregnancy yoga • Normal delivery support",
      image: Service5,
      imageQuery: "pregnant woman doing prenatal yoga safely",
    },
    {
      title: "Postnatal Yoga",
      description: "Weight loss • Core strengthening • Emotional healing",
      image: Service6,
      imageQuery: "new mother practicing postnatal yoga for recovery",
    },
    {
      title: "Weight Loss Yoga",
      description: "Fat loss • Inch loss • Lifestyle correction",
      image: Service7,
      imageQuery: "woman doing dynamic yoga for weight loss and fitness",
    },
    {
      title: "Natural Weight Gain Yoga",
      description: "Digestive strength • Hormonal nourishment",
      image: Service8,
      imageQuery: "woman practicing gentle yoga for healthy weight gain",
    },
  ]

  const maxSlide = programs.length - slidesPerView

  // Handle responsive slides per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesPerView(1)
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2)
      } else {
        setSlidesPerView(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Fix slide index when slidesPerView changes
  useEffect(() => {
    if (currentSlide > maxSlide) {
      setCurrentSlide(maxSlide)
    }
  }, [slidesPerView, maxSlide, currentSlide])

  // Autoplay
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1))
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, maxSlide])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1))
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1))
    setIsAutoPlaying(false)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg">
            Women Healing Yoga Programs
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4">
            Our Programs & Services
          </h2>
          <p className="text-lg text-teal-700 max-w-2xl mx-auto">
            Specialized yoga programs designed for women's unique health needs
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-400 mx-auto mt-6"></div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden py-5">
            <div
              className="flex transition-transform duration-500 ease-in-out gap-4 md:gap-6"
              style={{
                transform: `translateX(-${
                  currentSlide * (100 / slidesPerView + (slidesPerView === 1 ? 0 : 2))
                }%)`,
              }}
            >
              {programs.map((program, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-full">
                    <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden">
                      <img
                        src={`${program.image}?query=${encodeURIComponent(program.imageQuery)}`}
                        alt={program.title}
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-900/70 to-transparent"></div>
                    </div>
                    <div className="p-4 md:p-6">
                      <h3 className="text-lg md:text-xl font-bold text-teal-900 mb-2 md:mb-3">
                        {program.title}
                      </h3>
                      <p className="text-teal-700 text-sm leading-relaxed">
                        {program.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-teal-900 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-teal-900 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Next slide"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxSlide + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-8 bg-gradient-to-r from-pink-500 to-purple-500"
                  : "w-3 bg-teal-300 hover:bg-teal-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
