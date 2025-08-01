import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Brain, Briefcase, Code, Star, Clock, Users } from 'lucide-react';

const Programs: React.FC = () => {
  const programCategories = [
    {
      icon: MessageSquare,
      title: 'Soft Skills & Leadership Programs',
      color: 'from-blue-500 to-purple-600',
      programs: [
        {
          name: 'Business Communication Essentials',
          duration: '4 weeks',
          level: 'Beginner to Advanced',
          description: 'Master professional communication skills for workplace success'
        },
        {
          name: 'Spoken English (Basic to Advanced)',
          duration: '6 weeks',
          level: 'All Levels',
          description: 'Improve fluency and confidence in English communication'
        },
        {
          name: 'Public Speaking & Presentation Skills',
          duration: '3 weeks',
          level: 'Intermediate',
          description: 'Overcome fear and deliver impactful presentations'
        },
        {
          name: 'Leadership & Team Building',
          duration: '5 weeks',
          level: 'Advanced',
          description: 'Develop leadership qualities and team management skills'
        },
        {
          name: 'Workplace Etiquette & Professionalism',
          duration: '2 weeks',
          level: 'Beginner',
          description: 'Learn professional behavior and workplace ethics'
        }
      ]
    },
    {
      icon: Brain,
      title: 'Mental Wellness & Personal Development',
      color: 'from-green-500 to-teal-600',
      programs: [
        {
          name: 'Motivational & Self-Empowerment Workshops',
          duration: '3 weeks',
          level: 'All Levels',
          description: 'Build self-confidence and inner motivation'
        },
        {
          name: 'Happiness & Mindfulness Sessions',
          duration: '4 weeks',
          level: 'Beginner',
          description: 'Achieve mental peace and emotional balance'
        },
        {
          name: 'Emotional Intelligence Coaching',
          duration: '5 weeks',
          level: 'Intermediate',
          description: 'Develop emotional awareness and social skills'
        },
        {
          name: 'Stress Management & Resilience Programs',
          duration: '4 weeks',
          level: 'All Levels',
          description: 'Learn effective stress management techniques'
        }
      ]
    },
    {
      icon: Briefcase,
      title: 'HR & Professional Excellence Programs',
      color: 'from-orange-500 to-red-600',
      programs: [
        {
          name: 'HR Analytics',
          duration: '6 weeks',
          level: 'Advanced',
          description: 'Master data-driven HR decision making and analytics'
        },
        {
          name: 'HR Generalist Skills',
          duration: '8 weeks',
          level: 'Intermediate',
          description: 'Comprehensive HR knowledge across all functions'
        },
        {
          name: 'Payroll Management',
          duration: '4 weeks',
          level: 'Intermediate',
          description: 'Complete payroll processing and compliance'
        },
        {
          name: 'Talent Acquisition (TA)',
          duration: '5 weeks',
          level: 'Intermediate',
          description: 'Modern recruitment and talent acquisition strategies'
        },
        {
          name: 'Labour Laws & Compliance',
          duration: '6 weeks',
          level: 'Advanced',
          description: 'Understanding legal aspects of employment'
        }
      ]
    },
    {
      icon: Code,
      title: 'Technology & IT Programs',
      color: 'from-purple-500 to-pink-600',
      programs: [
        {
          name: 'Artificial Intelligence (AI)',
          duration: '10 weeks',
          level: 'Advanced',
          description: 'Introduction to AI concepts and practical applications'
        },
        {
          name: 'Advanced Excel with AI Integration',
          duration: '4 weeks',
          level: 'Intermediate',
          description: 'Excel mastery with modern AI-powered features'
        },
        {
          name: 'Python Programming',
          duration: '8 weeks',
          level: 'Beginner to Advanced',
          description: 'Complete Python programming from basics to advanced'
        },
        {
          name: 'Java Development',
          duration: '10 weeks',
          level: 'Intermediate',
          description: 'Java programming and application development'
        },
        {
          name: 'CSS & Web Development',
          duration: '6 weeks',
          level: 'Beginner',
          description: 'Modern web development with CSS and responsive design'
        },
        {
          name: 'Data Science',
          duration: '12 weeks',
          level: 'Advanced',
          description: 'Complete data science lifecycle and analytics'
        },
        {
          name: 'Business Analyst Training',
          duration: '8 weeks',
          level: 'Intermediate',
          description: 'Business analysis skills and methodologies'
        },
        {
          name: 'Selenium & Automation Testing',
          duration: '6 weeks',
          level: 'Intermediate',
          description: 'Automated testing with Selenium framework'
        },
        {
          name: 'Manual Testing',
          duration: '4 weeks',
          level: 'Beginner',
          description: 'Software testing fundamentals and best practices'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Training Programs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive and evolving suite of programs designed to meet diverse learning needs 
            across educational and career stages
          </p>
        </div>

        {/* Program Categories */}
        <div className="space-y-16">
          {programCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Category Header */}
              <div className={`bg-gradient-to-r ${category.color} p-8`}>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                    <category.icon className="text-white" size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      {category.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Programs Grid */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.programs.map((program, programIndex) => (
                    <div 
                      key={programIndex}
                      className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow hover:border-purple-200"
                    >
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {program.name}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {program.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Clock size={16} />
                          <span>{program.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Star size={16} />
                          <span>{program.level}</span>
                        </div>
                      </div>

                      <button className={`mt-4 w-full bg-gradient-to-r ${category.color} text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity`}>
                        Learn More
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white rounded-2xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Choose from our comprehensive programs and transform your career with expert guidance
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
              className="border-2 border-gray-300 text-white px-8 py-3 rounded-lg hover:border-purple-600 hover:text-purple-600 transition-all"
            >Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Programs;