import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, Target, Heart, MessageSquare, Brain, Briefcase, Code } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: Users,
      title: 'Expert Trainers',
      description: 'Learn from industry professionals with practical experience'
    },
    {
      icon: Award,
      title: 'Industry-Relevant Curriculum',
      description: 'Courses aligned with real-world job demands and latest trends'
    },
    {
      icon: Target,
      title: 'Holistic Approach',
      description: 'Technical skills + Soft skills + Mental wellness = Complete development'
    },
    {
      icon: Heart,
      title: 'Empowerment Focused',
      description: 'Designed for all age groups and career stages'
    }
  ];

  const programCategories = [
    {
      icon: MessageSquare,
      title: 'Soft Skills & Leadership',
      description: 'Business Communication, Public Speaking, Leadership & Team Building',
      programs: ['Business Communication Essentials', 'Spoken English', 'Public Speaking', 'Leadership & Team Building', 'Workplace Etiquette'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Brain,
      title: 'Mental Wellness & Personal Development',
      description: 'Motivational Workshops, Mindfulness, Emotional Intelligence',
      programs: ['Motivational Workshops', 'Happiness & Mindfulness', 'Emotional Intelligence', 'Stress Management', 'Resilience Programs'],
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Briefcase,
      title: 'HR & Professional Excellence',
      description: 'HR Analytics, Talent Acquisition, Payroll Management',
      programs: ['HR Analytics', 'HR Generalist Skills', 'Payroll Management', 'Talent Acquisition', 'Labour Laws & Compliance'],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Code,
      title: 'Technology & IT Programs',
      description: 'AI, Python, Java, Data Science, Web Development',
      programs: ['Artificial Intelligence (AI)', 'Python Programming', 'Java Development', 'Data Science', 'Web Development', 'Business Analyst Training'],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Empower Your Future with{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                EducoraX
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A progressive, women-founded training platform bridging the gap between education and employability. 
              Transform into a confident, capable contributor in both personal and professional spheres.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/programs"
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Explore Programs</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-lg hover:bg-purple-600 hover:text-white transition-all transform hover:scale-105"
              >
                Get Started Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose EducoraX?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Founded and led by a multi-disciplinary expert in Academics, HR, and IT
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Training Verticals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive programs designed to meet diverse learning needs across educational and career stages
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {programCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`bg-gradient-to-r ${category.color} p-6`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <category.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{category.title}</h3>
                      <p className="text-white/90">{category.description}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 gap-2">
                    {category.programs.map((program, programIndex) => (
                      <div key={programIndex} className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}></div>
                        <span className="text-gray-700">{program}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>View All Programs</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl mb-8 max-w-4xl mx-auto">
              To build a skilled, confident, and emotionally strong generation through relevant education, 
              practical training, and holistic development.
            </p>
            <p className="text-lg text-purple-200 max-w-3xl mx-auto">
              EducoraX is not just a learning platform—it is a catalyst for change, designed to empower learners 
              with the knowledge, confidence, and resilience to excel academically, professionally, and personally.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who have transformed their careers and personal lives with EducoraX
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105"
            >
              Start Your Journey
            </Link>
            <Link
              to="/contact"
              className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-purple-600 hover:text-purple-600 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;