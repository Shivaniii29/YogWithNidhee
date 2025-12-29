"use client"

import { useEffect, useRef, useState } from "react"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"

import video1 from "../assets/video1.mp4"
import video2 from "../assets/video2.mp4"
import video3 from "../assets/video3.mp4"
import video4 from "../assets/video4.mp4"
import video5 from "../assets/video5.mp4"
import video6 from "../assets/video6.mp4"

// Videos should be placed in the public/videos folder

export default function VideoSwiperSection() {
  const videoRefs = useRef([])
  const [playingVideos, setPlayingVideos] = useState(new Set())
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [hoveredVideo, setHoveredVideo] = useState(null)
  const [isMobile, setIsMobile] = useState(false)
  const containerRef = useRef(null)

  const videoTestimonials = [
    {
      id: 1,
      videoUrl: video1,
      thumbnail: "/yoga-meditation-thumbnail.jpg",
      title: "PCOD/PCOS",
      description: "Start your day with energizing poses",
    },
    {
      id: 2,
      videoUrl: video2,
      thumbnail: "/health-success-story-thumbnail.jpg",
      title: "Thyroid",
      description: "Real transformation in 3 months",
    },
    {
      id: 3,
      videoUrl: video3,
      thumbnail: "/wellness-exercises-thumbnail.jpg",
      title: "Thyroid",
      description: "Balance hormones naturally",
    },
    {
      id: 4,
      videoUrl: video4,
      thumbnail: "/breathwork-practice-thumbnail.jpg",
      title: "Uterous Health",
      description: "Reduce stress and inflammation",
    },
    {
      id: 5,
      videoUrl: video5,
      thumbnail: "/evening-relaxation-thumbnail.jpg",
      title: "Natural Concieve",
      description: "Wind down with gentle stretches",
    },
    {
      id: 6,
      videoUrl: video6,
      thumbnail: "/nutrition-tips-thumbnail.jpg",
      title: "Healthy Periods",
      description: "PCOD-friendly meal ideas",
    },
  ]

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = isMobile ? videoTestimonials.length - 1 : 3
        if (prev >= maxIndex) {
          return 0
        }
        return prev + 1
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, isMobile, videoTestimonials.length])

  const handlePrevious = () => {
    setIsAutoPlaying(false)
    const maxIndex = isMobile ? videoTestimonials.length - 1 : 3
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setIsAutoPlaying(false)
    const maxIndex = isMobile ? videoTestimonials.length - 1 : 3
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  const goToSlide = (index) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index)
  }

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const videoIndex = Number.parseInt(entry.target.dataset.videoIndex)
        const video = videoRefs.current[videoIndex]

        if (entry.isIntersecting) {
          video?.play().catch(() => {
            console.log("[v0] Video autoplay prevented")
          })
          setPlayingVideos((prev) => new Set(prev).add(videoIndex))
        } else {
          video?.pause()
          setPlayingVideos((prev) => {
            const newSet = new Set(prev)
            newSet.delete(videoIndex)
            return newSet
          })
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video)
    })

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video)
      })
    }
  }, [])

  const handleVideoClick = (index) => {
    const video = videoRefs.current[index]
    if (video) {
      if (video.paused) {
        video.play()
        setPlayingVideos((prev) => new Set(prev).add(index))
      } else {
        video.pause()
        setPlayingVideos((prev) => {
          const newSet = new Set(prev)
          newSet.delete(index)
          return newSet
        })
      }
    }
  }

  const handleVideoHover = (index, isHovering) => {
    const video = videoRefs.current[index]
    if (video && isHovering) {
      setHoveredVideo(index)
      video.play()
      setPlayingVideos((prev) => new Set(prev).add(index))
    } else if (video && !isHovering) {
      setHoveredVideo(null)
      video.pause()
      setPlayingVideos((prev) => {
        const newSet = new Set(prev)
        newSet.delete(index)
        return newSet
      })
    }
  }

  const numberOfDots = isMobile ? videoTestimonials.length : 4

  return (
    <section className="py-10 bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-pink-400 text-teal-900 px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg">
            Watch Real Transformations
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4">From Imbalance to Wellness</h2>
          <p className="text-lg text-teal-700 max-w-2xl mx-auto">
            See how women like you are healing naturally with our program
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-yellow-400 mx-auto mt-6"></div>
        </div>

        <div className="relative">
          <button
            onClick={handlePrevious}
            className="flex absolute left-0 md:left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 bg-white hover:bg-teal-50 text-teal-900 rounded-full p-2 md:p-3 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110"
            aria-label="Previous videos"
          >
            <ChevronLeft size={24} className="md:w-7 md:h-7" />
          </button>

          <button
            onClick={handleNext}
            className="flex absolute right-0 md:right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 bg-white hover:bg-teal-50 text-teal-900 rounded-full p-2 md:p-3 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110"
            aria-label="Next videos"
          >
            <ChevronRight size={24} className="md:w-7 md:h-7" />
          </button>

          <div className="overflow-hidden max-w-6xl mx-auto px-8 md:px-0" ref={containerRef}>
            <div
              className="flex gap-4 md:gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: isMobile
                  ? `translateX(-${currentIndex * 100}%)`
                  : `translateX(-${currentIndex * (100 / 3)}%)`,
              }}
            >
              {videoTestimonials.map((video, index) => (
                <div
                  key={video.id}
                  className="flex-shrink-0 w-full md:w-[300px] lg:w-[320px]"
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  onMouseLeave={() => setIsAutoPlaying(true)}
                >
                  <div
                    className="relative group rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 bg-teal-900"
                    onMouseEnter={() => handleVideoHover(index, true)}
                    onMouseLeave={() => handleVideoHover(index, false)}
                  >
                    <div
                      className={`relative bg-gradient-to-b from-teal-800 to-teal-900 transition-all duration-300 ${hoveredVideo === index ? "scale-95" : ""}`}
                      style={{ height: isMobile ? "60vh" : "75vh" }}
                    >
                      <video
                        ref={(el) => (videoRefs.current[index] = el)}
                        data-video-index={index}
                        className="w-full h-full object-cover"
                        loop
                        muted
                        playsInline
                        poster={video.thumbnail}
                        onClick={() => handleVideoClick(index)}
                      >
                        <source src={video.videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>

                      {!playingVideos.has(index) && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer">
                          <div className="bg-white/90 rounded-full p-4 transform group-hover:scale-110 transition-transform">
                            <Play size={32} className="text-teal-900 fill-teal-900" />
                          </div>
                        </div>
                      )}

                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <h3 className="text-white font-bold text-lg mb-1">{video.title}</h3>
                        <p className="text-white/90 text-sm">{video.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: numberOfDots }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === index
                    ? "w-8 h-3 bg-gradient-to-r from-pink-500 to-yellow-400"
                    : "w-3 h-3 bg-teal-300 hover:bg-teal-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
