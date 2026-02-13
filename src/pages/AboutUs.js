import React from 'react';
import { 
  UsersIcon,
  BookOpenIcon, 
  CodeBracketIcon, 
  GlobeAltIcon,
  TrophyIcon,
  BriefcaseIcon
} from '@heroicons/react/24/solid';

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
    <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400">{description}</p>
  </div>
);

const TeamMember = ({ name, role, image, social }) => (
  <div className="text-center">
    <img 
      src={image} 
      alt={name} 
      className="w-40 h-40 rounded-full mx-auto mb-4 object-cover border-4 border-white dark:border-gray-800 shadow-md"
    />
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{name}</h3>
    <p className="text-primary-600 mb-3">{role}</p>
    <div className="flex justify-center space-x-3">
      {social.map((item, index) => (
        <a key={index} href={item.url} className="text-gray-500 hover:text-primary-600">
          {item.icon}
        </a>
      ))}
    </div>
  </div>
);

const AboutUs = () => {
  const stats = [
    { value: '10,000+', label: 'Students' },
    { value: '50+', label: 'Countries' },
    { value: '98%', label: 'Satisfaction' },
    { value: '24/7', label: 'Support' }
  ];

  const features = [
    {
      icon: <BookOpenIcon className="w-6 h-6 text-primary-600" />,
      title: 'Comprehensive Curriculum',
      description: 'Structured learning paths from beginner to advanced levels with real-world applications.'
    },
    {
      icon: <CodeBracketIcon className="w-6 h-6 text-primary-600" />,
      title: 'Tech-Driven Learning',
      description: 'Interactive exercises, speech recognition, and AI-powered feedback for rapid progress.'
    },
    {
      icon: <GlobeAltIcon className="w-6 h-6 text-primary-600" />,
      title: 'Global Perspective',
      description: 'Learn English with a global mindset, understanding cultural nuances and international communication.'
    },
    {
      icon: <TrophyIcon className="w-6 h-6 text-primary-600" />,
      title: 'Proven Success',
      description: 'Backed by research and success stories from learners worldwide.'
    },
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: '/team/sarah.jpg',
      social: [
        { icon: <i className="fab fa-twitter"></i>, url: '#' },
        { icon: <i className="fab fa-linkedin"></i>, url: '#' }
      ]
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: '/team/michael.jpg',
      social: [
        { icon: <i className="fab fa-github"></i>, url: '#' },
        { icon: <i className="fab fa-linkedin"></i>, url: '#' }
      ]
    },
    {
      name: 'Elena Rodriguez',
      role: 'Head of Education',
      image: '/team/elena.jpg',
      social: [
        { icon: <i className="fab fa-twitter"></i>, url: '#' },
        { icon: <i className="fab fa-instagram"></i>, url: '#' }
      ]
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      {/* Hero Banner */}
      <div className="relative bg-primary-600 py-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl mb-6">
            About EnglishVinglish
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Revolutionizing English language learning through innovation, technology, and personalized experiences.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-12">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <img 
                src="/about-image.jpg" 
                alt="Learning English" 
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Founded in 2018, EnglishVinglish began with a simple mission: to make English language learning accessible, 
                engaging, and effective for everyone. What started as a small tutoring service has grown into a 
                comprehensive digital platform serving thousands worldwide.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Our team of linguists, educators, and technologists work tirelessly to create learning experiences that 
                adapt to individual needs, leveraging the latest advancements in educational technology.
              </p>
              <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                Learn More About Our Method
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose EnglishVinglish
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We combine proven teaching methods with cutting-edge technology for optimal results.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Passionate professionals dedicated to your language learning success.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <TeamMember 
                key={index}
                name={member.name}
                role={member.role}
                image={member.image}
                social={member.social}
              />
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your English Skills?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of learners who have achieved fluency with our innovative platform.
          </p>
          <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Learning Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;