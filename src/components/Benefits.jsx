import { Heart, Leaf, Award, Users } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Leaf,
      title: '100% Natural',
      description: 'Ancient yoga wisdom for modern healing'
    },
    {
      icon: Heart,
      title: 'Drug-Free Solution',
      description: 'No side effects, only holistic wellness'
    },
    {
      icon: Award,
      title: '5+ Years Experience',
      description: 'Certified yoga therapist with proven results'
    },
    {
      icon: Users,
      title: 'PCOD/PCOS Specialist',
      description: 'Expert in hormonal balance & natural conception'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4">
            Why Choose YogWithNidhee?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-yellow-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-2 border-teal-100 hover:border-teal-300"
            >
              <div className="bg-gradient-to-br from-teal-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <benefit.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">{benefit.title}</h3>
              <p className="text-teal-700 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
