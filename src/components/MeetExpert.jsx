import { Award, Heart, Sparkles } from 'lucide-react';
import nidhi5 from '../assets/nidhi5.jpg'

export default function MeetExpert() {
  return (
    <section className="py-10 bg-gradient-to-br from-white via-teal-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4">
            Meet Your Wellness Guide
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-yellow-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-gradient-to-br from-pink-300 to-yellow-300 rounded-full blur-3xl opacity-30"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-teal-300 to-emerald-300 rounded-full blur-3xl opacity-30"></div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={nidhi5}
                alt="Yoga Expert - Camel Pose"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute top-4 right-4 bg-yellow-400 text-teal-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                Certified Expert ✨
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-block bg-gradient-to-r from-pink-100 to-yellow-100 px-4 py-2 rounded-full">
              <span className="text-teal-900 font-bold">
                🌸 Your Healing Journey Starts Here
              </span>
            </div>

            <h3 className="text-3xl font-extrabold text-teal-900">
              Nidhee - Certified Yoga Therapist
            </h3>

            <p className="text-lg text-teal-800 leading-relaxed">
              With over{' '}
              <span className="font-bold text-pink-600">
                5+ years of dedicated experience
              </span>
              , I specialize in helping women overcome PCOS, PCOD, thyroid
              issues, and fertility challenges through the transformative
              power of yoga.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white p-4 rounded-2xl shadow-md border-l-4 border-teal-500">
                <Award className="text-teal-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-teal-900 mb-1">
                    PCOS/PCOD Specialist
                  </h4>
                  <p className="text-teal-700 text-sm">
                    Expert in hormonal balance and metabolic health through
                    targeted yoga therapy
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-2xl shadow-md border-l-4 border-pink-500">
                <Heart className="text-pink-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-teal-900 mb-1">
                    Natural Conception Expert
                  </h4>
                  <p className="text-teal-700 text-sm">
                    Guiding couples toward natural pregnancy through holistic
                    wellness practices
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-2xl shadow-md border-l-4 border-yellow-500">
                <Sparkles className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-teal-900 mb-1">
                    Certified Yoga Therapist
                  </h4>
                  <p className="text-teal-700 text-sm">
                    Trained in therapeutic yoga techniques for women's health
                    and emotional healing
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-900 to-emerald-900 text-white p-6 rounded-2xl">
              <p className="text-lg font-medium italic">
                "My mission is to empower every woman with the tools to heal
                naturally, embrace their fertility, and live with vibrant
                health and joy."
              </p>
              <p className="mt-3 text-teal-200 font-bold">- Nidhee</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
