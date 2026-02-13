import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenIcon,
  LightBulbIcon,
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  ArrowRightIcon,
  ArrowPathIcon,
  BriefcaseIcon,
  TrophyIcon,
  ChartBarIcon,
  SparklesIcon,
  UserGroupIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { idiomsService } from '../services/api';
import IdiomCard from '../components/IdiomCard';
import CategoryCard from '../components/CategoryCard';
import heroBackground from '../assets/english-learning-hero.png';

function HomePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Futuristic Hero Section */}
      <div 
        className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center text-white max-w-4xl px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            Learn English, Unlock Your Potential
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Transform your language skills with personalized, interactive learning
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/signup"
              className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              Get Started
            </Link>
            <Link
              to="/demo"
              className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-16 mb-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="grid grid-cols-1 gap-y-8 gap-x-8 text-center sm:grid-cols-2 lg:grid-cols-4">
              {[
                { value: "10K+", label: "Active Learners" },
                { value: "2.5K+", label: "Learning Resources" },
                { value: "98%", label: "Satisfaction Rate" },
                { value: "50+", label: "Countries" }
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="flex flex-col items-center justify-center bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
                >
                  <p className="text-4xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 sm:py-1">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-base font-semibold leading-7 text-indigo-600"
            >
              Learn Smarter
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Everything you need to master English
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Our AI-powered platform adapts to your learning style, helping you achieve fluency faster than traditional methods.
            </motion.p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Vocabulary Builder",
                  description: "Smart word lists with synonyms, antonyms, and progress tracking",
                  icon: BookOpenIcon,
                  highlight: "bg-gradient-to-r from-indigo-500 to-purple-600"
                },
                {
                  title: "Idioms Mastery",
                  description: "Daily idioms with contextual examples and audio pronunciations",
                  icon: LightBulbIcon,
                  highlight: "bg-gradient-to-r from-amber-500 to-orange-600"
                },
                {
                  title: "Business English",
                  description: "Professional communication for meetings, emails, and presentations",
                  icon: BriefcaseIcon,
                  highlight: "bg-gradient-to-r from-violet-500 to-fuchsia-600"
                },
                {
                  title: "Test Preparation",
                  description: "IELTS, TOEFL, and TOEIC modules with adaptive mock tests",
                  icon: TrophyIcon,
                  highlight: "bg-gradient-to-r from-rose-500 to-pink-600"
                },
                {
                  title: "Progress Tracking",
                  description: "Personalized analytics and milestone achievements",
                  icon: ChartBarIcon,
                  highlight: "bg-gradient-to-r from-blue-500 to-cyan-600"
                },
                {
                  title: "Live Community",
                  description: "Real-time practice sessions with global learners",
                  icon: UserGroupIcon,
                  highlight: "bg-gradient-to-r from-emerald-500 to-teal-600"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="flex flex-col group"
                >
                  <div className="relative flex-1 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                    <div className={`absolute top-0 left-0 w-full h-1 ${feature.highlight}`}></div>
                    <div className={`h-12 w-12 rounded-lg flex items-center justify-center mb-4 ${feature.highlight} text-white`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold leading-7 text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                    <div className="mt-4">
                      <Link to="#" className="text-sm font-semibold leading-6 text-indigo-600 flex items-center group-hover:underline">
                        Learn more <ArrowRightIcon className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="py-24 sm:py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Explore Learning Paths
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="mt-2 text-lg leading-8 text-gray-600"
            >
              Structured learning journeys tailored to your goals
            </motion.p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {[
                { name: "Idioms", count: 1200, icon: BookOpenIcon, color: "from-indigo-500 to-purple-600" },
                { name: "Phrasal Verbs", count: 850, icon: LightBulbIcon, color: "from-amber-500 to-orange-600" },
                { name: "Grammar Rules", count: 150, icon: AcademicCapIcon, color: "from-blue-500 to-cyan-600" },
                { name: "Conversation", count: 300, icon: ChatBubbleLeftRightIcon, color: "from-emerald-500 to-teal-600" },
                { name: "Business", count: 450, icon: BriefcaseIcon, color: "from-violet-500 to-fuchsia-600" },
                { name: "Exam Prep", count: 600, icon: TrophyIcon, color: "from-rose-500 to-pink-600" }
              ].map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                >
                  <CategoryCard
                    name={category.name}
                    count={category.count}
                    icon={category.icon}
                    color={category.color}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-24 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Trusted by learners worldwide
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="mt-2 text-lg leading-8 text-gray-600"
            >
              Join thousands who've transformed their English skills
            </motion.p>
          </div>
          
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {[
              {
                quote: "This platform helped me improve my business English tremendously. I got promoted within 3 months!",
                author: "Sarah K.",
                role: "Marketing Director",
                location: "New York, USA"
              },
              {
                quote: "The idioms section is fantastic. I finally understand native speakers better after just 2 months.",
                author: "Carlos M.",
                role: "Software Engineer",
                location: "Barcelona, Spain"
              },
              {
                quote: "Perfect for IELTS preparation. Scored 8.5 overall thanks to their mock tests and feedback system.",
                author: "Priya S.",
                role: "University Student",
                location: "Mumbai, India"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="flex flex-col bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                      {testimonial.author.charAt(0)}
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <blockquote className="text-gray-600 italic mb-6">"{testimonial.quote}"</blockquote>
                <div className="mt-auto flex items-center text-xs text-gray-500">
                  <GlobeAltIcon className="h-4 w-4 mr-1" />
                  {testimonial.location}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-16 rounded-3xl mx-6">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 opacity-90"></div>
        
        {/* Floating elements */}
        <div className="absolute left-1/4 top-1/4 -z-10 h-64 w-64 rounded-full bg-purple-500 opacity-20 blur-3xl"></div>
        <div className="absolute right-1/4 bottom-1/4 -z-10 h-64 w-64 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Ready to transform your English?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="mt-6 text-lg leading-8 text-gray-300"
            >
              Join thousands of learners achieving fluency faster with our innovative platform.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link
                to="/signup"
                className="rounded-md bg-gradient-to-r from-yellow-400 to-yellow-500 px-6 py-3.5 text-sm font-semibold text-gray-900 shadow-sm hover:from-yellow-300 hover:to-yellow-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 transition-all duration-300 transform hover:scale-105"
              >
                Start Free Trial
              </Link>
              <Link
                to="/demo"
                className="text-sm font-semibold leading-6 text-white flex items-center group"
              >
                Watch Demo <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;