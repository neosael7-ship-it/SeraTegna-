import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Search, UserCheck, TrendingUp, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center lg:text-left lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <TrendingUp className="h-4 w-4" />
                <span>#1 Job Platform in Ethiopia</span>
              </div>
              <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
                Connecting <span className="text-blue-600">Talent</span> with <span className="text-blue-600">Opportunity</span>
              </h1>
              <p className="text-xl text-gray-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                SeraTegna is the premier destination for job seekers and employers in Ethiopia. Find your next career move or hire the best local talent today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/jobs"
                  className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center space-x-2"
                >
                  <Search className="h-5 w-5" />
                  <span>Browse Jobs</span>
                </Link>
                <Link
                  to="/signup"
                  className="w-full sm:w-auto bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center space-x-2"
                >
                  <UserCheck className="h-5 w-5" />
                  <span>Join Now</span>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-gray-400">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900">10k+</span>
                  <span className="text-xs uppercase font-bold tracking-widest">Active Jobs</span>
                </div>
                <div className="h-8 w-px bg-gray-100"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900">500+</span>
                  <span className="text-xs uppercase font-bold tracking-widest">Companies</span>
                </div>
                <div className="h-8 w-px bg-gray-100"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900">50k+</span>
                  <span className="text-xs uppercase font-bold tracking-widest">Workers</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative z-10 bg-white p-4 rounded-[2rem] shadow-2xl border border-gray-100">
                <img
                  src="https://picsum.photos/seed/ethiopia-work/800/600"
                  alt="Ethiopian Professionals"
                  className="rounded-[1.5rem] w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-50 flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-2xl">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Verified Employers</p>
                    <p className="text-xs text-gray-500">Trusted by top local firms</p>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 bg-blue-600 p-6 rounded-3xl shadow-2xl text-white flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-2xl">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">All Over Ethiopia</p>
                    <p className="text-xs text-blue-100">Addis, Bahir Dar, & more</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full -z-10 blur-3xl opacity-50"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose SeraTegna?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We've built the most efficient way to navigate the Ethiopian job market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Local Focus',
                desc: 'Tailored specifically for the Ethiopian market with regional support.',
                icon: MapPin,
                color: 'bg-blue-50 text-blue-600',
              },
              {
                title: 'Fast Matching',
                desc: 'Our intelligent system connects the right workers with the right CEOs.',
                icon: TrendingUp,
                color: 'bg-green-50 text-green-600',
              },
              {
                title: 'Secure Platform',
                desc: 'Verified profiles and secure communication for peace of mind.',
                icon: CheckCircle2,
                color: 'bg-purple-50 text-purple-600',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className={`${feature.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to start your journey?</h2>
              <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
                Join thousands of Ethiopians who have already found their dream jobs or perfect employees.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  to="/signup"
                  className="w-full sm:w-auto bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Get Started for Free</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/jobs"
                  className="w-full sm:w-auto bg-white/10 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  Browse Job Listings
                </Link>
              </div>
            </div>
            {/* Abstract background shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -ml-32 -mb-32"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Sera<span className="text-blue-600">Tegna</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm">© 2026 SeraTegna. All rights reserved. Made for Ethiopia.</p>
            <div className="flex space-x-6 text-sm font-bold text-gray-500">
              <Link to="/jobs" className="hover:text-blue-600 transition-colors">Jobs</Link>
              <Link to="/signup" className="hover:text-blue-600 transition-colors">Sign Up</Link>
              <Link to="/login" className="hover:text-blue-600 transition-colors">Login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
