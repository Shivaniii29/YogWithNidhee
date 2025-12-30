import { Sparkles } from 'lucide-react';

export default function Hero({ onRegister }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900">
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          opacity: 0.3,
        }}
      ></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-300 text-teal-900 px-6 py-2 rounded-full font-bold text-sm mb-8 animate-pulse shadow-lg">
          ✨ ZERO MEDICINES • 100% NATURAL HEALING ✨
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          <span className="block mb-2">Heal PCOD, Thyroid , </span>
          <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
            Pre-Natal & Post-Natal
          </span>
          <span className="block mt-2"> health with Yoga</span>
        </h1>

        <p className="text-xl md:text-2xl text-teal-100 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          Certified Yoga Therapist guiding women towards hormonal balance,
          natural pregnancy & emotional healing
        </p>

        <button
          onClick={onRegister}
          className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-12 py-5 rounded-full text-xl font-bold hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-pink-500/50"
        >
          <Sparkles
            className="group-hover:rotate-12 transition-transform"
            size={24}
          />
          Register Now
          <Sparkles
            className="group-hover:-rotate-12 transition-transform"
            size={24}
          />
        </button>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { number: '5+', label: 'Years Experience' },
            { number: '100%', label: 'Natural Methods' },
            { number: '0', label: 'Medicines' },
            { number: '∞', label: 'Care & Support' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <div className="text-4xl font-extrabold text-yellow-400 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-teal-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
