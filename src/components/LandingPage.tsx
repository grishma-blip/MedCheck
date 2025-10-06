import { Pill, Sparkles, Shield, Heart, ChevronRight, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

export default function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Drug Interaction Checker',
      description: 'Stay safe with real-time interaction warnings between your medications',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Side Effects Tracker',
      description: 'Know what to expect and when to contact your doctor',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Pill,
      title: 'Pill Identifier',
      description: 'Instantly identify any pill with our advanced search tool',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Sparkles,
      title: 'Personal Health Hub',
      description: 'Track your medications and manage your health journey',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 animate-fade-in">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-900 to-blue-600 flex items-center justify-center shadow-lg">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
              MedCheck
            </span>
          </div>
          <button
            onClick={onSignIn}
            className="px-6 py-2.5 rounded-full font-semibold text-blue-900 hover:bg-blue-50 transition-all duration-300"
          >
            Sign In
          </button>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 px-6">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />

        <div className="absolute top-40 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute top-60 right-20 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed" />
        <div className="absolute bottom-40 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-sm font-semibold mb-8 animate-scale-in">
            <Sparkles className="w-4 h-4" />
            <span>Your Personal Health Companion</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
            <span className="bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-600 bg-clip-text text-transparent">
              Smart Medication
            </span>
            <br />
            <span className="text-gray-900">Management</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12 animate-fade-in">
            Take control of your health with AI-powered drug interactions, side effects tracking, and personalized medication insights
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <button
              onClick={onGetStarted}
              className="group px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              Get Started Free
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-blue-900 rounded-full font-semibold text-lg border-2 border-blue-900 hover:bg-blue-50 transition-all duration-300"
            >
              Learn More
            </button>
          </div>

          <div className="mt-16 flex justify-center gap-8 animate-fade-in">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900">50K+</div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900">10M+</div>
              <div className="text-gray-600">Checks Made</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-4xl font-bold text-blue-900">
                4.9 <Star className="w-8 h-8 fill-yellow-400 text-yellow-400" />
              </div>
              <div className="text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Everything you need to stay
              <span className="block bg-gradient-to-r from-blue-900 to-cyan-600 bg-clip-text text-transparent">
                safe and informed
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features designed for your health and peace of mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 hover-lift shadow-lg"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-300 rounded-full filter blur-3xl animate-float-delayed" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Ready to take control of your health?
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-12">
            Join thousands of users who trust MedCheck for their medication safety
          </p>
          <button
            onClick={onGetStarted}
            className="group px-10 py-5 bg-white text-blue-900 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
          >
            Start Your Free Trial
            <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">MedCheck</span>
          </div>
          <p className="text-gray-400 mb-4">Your trusted medication safety companion</p>
          <p className="text-sm text-gray-500">
            Medical information is for educational purposes only. Always consult healthcare professionals.
          </p>
        </div>
      </footer>
    </div>
  );
}
