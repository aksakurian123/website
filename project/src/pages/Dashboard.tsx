import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, Calendar, BookOpen, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

interface UserProfile {
  id: string;
  full_name: string;
  phone?: string;
  created_at: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (error) throw error;
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const enrolledPrograms = [
    {
      name: 'Python Programming',
      progress: 75,
      status: 'In Progress',
      nextClass: '2025-01-15 10:00 AM'
    },
    {
      name: 'Business Communication',
      progress: 100,
      status: 'Completed',
      completedDate: '2024-12-20'
    }
  ];

  const upcomingClasses = [
    {
      program: 'Python Programming',
      date: '2025-01-15',
      time: '10:00 AM',
      instructor: 'Dr. Sarah Johnson'
    },
    {
      program: 'Data Science Fundamentals',
      date: '2025-01-16',
      time: '2:00 PM',
      instructor: 'Prof. Mike Chen'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {profile?.full_name || user?.email}!</h1>
          <p className="text-gray-600">Here's your learning progress and upcoming activities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="text-white" size={32} />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">{profile?.full_name}</h2>
                <p className="text-gray-600">Student</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="text-purple-600" size={20} />
                  <span className="text-gray-700">{user?.email}</span>
                </div>
                {profile?.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="text-purple-600" size={20} />
                    <span className="text-gray-700">{profile.phone}</span>
                  </div>
                )}
                <div className="flex items-center space-x-3">
                  <Calendar className="text-purple-600" size={20} />
                  <span className="text-gray-700">
                    Joined {new Date(profile?.created_at || '').toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Programs Enrolled</span>
                  <span className="font-semibold">{enrolledPrograms.length}</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-gray-600">Completed</span>
                  <span className="font-semibold">{enrolledPrograms.filter(p => p.status === 'Completed').length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Enrolled Programs */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <BookOpen className="text-purple-600 mr-2" size={24} />
                My Programs
              </h3>

              <div className="space-y-4">
                {enrolledPrograms.map((program, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-lg font-medium text-gray-900">{program.name}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        program.status === 'Completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {program.status}
                      </span>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{program.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${program.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {program.status === 'In Progress' && program.nextClass && (
                      <p className="text-sm text-gray-600">
                        Next class: {program.nextClass}
                      </p>
                    )}

                    {program.status === 'Completed' && program.completedDate && (
                      <p className="text-sm text-gray-600">
                        Completed on: {new Date(program.completedDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Classes */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Calendar className="text-purple-600 mr-2" size={24} />
                Upcoming Classes
              </h3>

              <div className="space-y-4">
                {upcomingClasses.map((class_, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-medium text-gray-900">{class_.program}</h4>
                        <p className="text-gray-600">Instructor: {class_.instructor}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{new Date(class_.date).toLocaleDateString()}</p>
                        <p className="text-sm text-gray-600">{class_.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="bg-white/20 hover:bg-white/30 transition-colors rounded-lg p-4 text-left">
                  <BookOpen className="mb-2" size={24} />
                  <h4 className="font-medium">Browse Programs</h4>
                  <p className="text-sm text-white/80">Explore new courses</p>
                </button>
                <button className="bg-white/20 hover:bg-white/30 transition-colors rounded-lg p-4 text-left">
                  <Award className="mb-2" size={24} />
                  <h4 className="font-medium">View Certificates</h4>
                  <p className="text-sm text-white/80">Download your certificates</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;