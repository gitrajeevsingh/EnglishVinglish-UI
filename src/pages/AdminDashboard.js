import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChartBarIcon, 
  DocumentPlusIcon, 
  UsersIcon, 
  BookOpenIcon, 
  AcademicCapIcon 
} from '@heroicons/react/24/solid';
import { adminService } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalIdioms: 0,
    totalVocabulary: 0,
    totalTests: 0,
    totalUsers: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [idioms, vocabulary, tests] = await Promise.all([
          adminService.getAllIdioms(),
          adminService.getAllVocabulary(),
          adminService.getAllTests()
        ]);

        setStats({
          totalIdioms: idioms.data.length,
          totalVocabulary: vocabulary.data.length,
          totalTests: tests.data.length,
          totalUsers: 0 // You'll need to implement a backend endpoint for this
        });
      } catch (error) {
        console.error('Failed to fetch admin stats', error);
      }
    };

    fetchStats();
  }, []);

  const dashboardCards = [
    {
      title: 'Idioms',
      count: stats.totalIdioms,
      icon: <BookOpenIcon className="h-8 w-8 text-blue-500" />,
      link: '/admin/idioms'
    },
    {
      title: 'Vocabulary',
      count: stats.totalVocabulary,
      icon: <AcademicCapIcon className="h-8 w-8 text-green-500" />,
      link: '/admin/vocabulary'
    },
    {
      title: 'Tests',
      count: stats.totalTests,
      icon: <DocumentPlusIcon className="h-8 w-8 text-purple-500" />,
      link: '/admin/tests'
    },
    {
      title: 'Users',
      count: stats.totalUsers,
      icon: <UsersIcon className="h-8 w-8 text-red-500" />,
      link: '/admin/users'
    }
  ];

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>
      
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardCards.map((card, index) => (
          <Link 
            key={index} 
            to={card.link} 
            className="bg-white shadow-md rounded-lg p-6 flex items-center justify-between hover:shadow-lg transition-shadow"
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-700">{card.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{card.count}</p>
            </div>
            {card.icon}
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link 
            to="/admin/idioms/new" 
            className="bg-blue-100 hover:bg-blue-200 text-blue-800 p-4 rounded-lg flex items-center justify-center"
          >
            <DocumentPlusIcon className="h-6 w-6 mr-2" /> Add Idiom
          </Link>
          <Link 
            to="/admin/vocabulary/new" 
            className="bg-green-100 hover:bg-green-200 text-green-800 p-4 rounded-lg flex items-center justify-center"
          >
            <DocumentPlusIcon className="h-6 w-6 mr-2" /> Add Vocabulary
          </Link>
          <Link 
            to="/admin/tests/new" 
            className="bg-purple-100 hover:bg-purple-200 text-purple-800 p-4 rounded-lg flex items-center justify-center"
          >
            <DocumentPlusIcon className="h-6 w-6 mr-2" /> Create Test
          </Link>
          <Link 
            to="/admin/users" 
            className="bg-red-100 hover:bg-red-200 text-red-800 p-4 rounded-lg flex items-center justify-center"
          >
            <UsersIcon className="h-6 w-6 mr-2" /> Manage Users
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;