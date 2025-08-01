import React from 'react';
import { Users, Award, Target, Heart, Lightbulb, BookOpen, Star, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Users,
      title: 'Holistic Development',
      description: 'We believe in developing the complete individual - technical skills, soft skills, and emotional well-being.'
    },
    {
      icon: Award,
      title: 'Excellence in Education',
      description: 'Our commitment to academic excellence ensures high-quality, industry-relevant training programs.'
    },
    {
      icon: Target,
      title: 'Future-Ready Skills',
      description: 'We focus on skills that are in demand today and will remain relevant in the future job market.'
    },
    {
      icon: Heart,
      title: 'Empowerment Focus',
      description: 'Our programs are designed to empower learners of all backgrounds and career stages.'
    }
  ];

  const achievements = [
    { number: '1000+', label: 'Students Trained' },
    { number: '25+', label: 'Training Programs' },
    { number: '95%', label: 'Success Rate' },
    { number: '50+', label: 'Industry Partners' }
  ];

  const teamHighlights = [
    'Seasoned educator with 15+ years of experience',
    'HR & Learning Development expert',
    'Multi-disciplinary expertise in Academics, HR, and IT',
    'Proven track record in skill development',
    'Industry connections and practical exposure'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About EducoraX</h1>
            <p className="text-xl max-w-3xl mx-auto">
              A progressive, women-founded training platform committed to fostering academic excellence, 
              technical expertise, professional readiness, and emotional well-being.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To build a skilled, confident, and emotionally strong generation through relevant education, 
                practical training, and holistic development.
              </p>
              <p className="text-gray-600">
                We aim to transform individuals—students, job seekers, professionals, and homemakers—into 
                confident, capable contributors in both personal and professional spheres.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-8">
              <Lightbulb className="text-purple-600 mb-4" size={48} />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To be the leading catalyst for change in skill development, bridging the gap between 
                education and employability through innovative, practical, and future-ready training programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at EducoraX
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-xl text-gray-600">Numbers that reflect our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Founded by Excellence</h2>
              <p className="text-gray-600 mb-6">
                EducoraX was founded by a seasoned educator and HR & Learning Development expert 
                with a passion for bridging the gap between education and employability.
              </p>
              <ul className="space-y-3">
                {teamHighlights.map((highlight, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <BookOpen className="text-purple-600 mb-3" size={32} />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Academic Excellence</h3>
                <p className="text-gray-600">
                  Deep understanding of learning methodologies and educational best practices
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <Users className="text-blue-600 mb-3" size={32} />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">HR Expertise</h3>
                <p className="text-gray-600">
                  Industry insights into what employers seek in candidates
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <Star className="text-orange-500 mb-3" size={32} />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">IT Leadership</h3>
                <p className="text-gray-600">
                  Technology expertise ensuring relevant and modern curriculum
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose EducoraX?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets us apart in the world of skill development and training
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">✅ Founded and Led by Excellence</h3>
              <p className="text-gray-700">
                Multi-disciplinary expert in Academics, HR, and IT ensuring comprehensive and practical education.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">✅ Industry-Relevant Curriculum</h3>
              <p className="text-gray-700">
                Courses aligned with real-world job demands and latest industry trends and requirements.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">✅ Holistic Learning Model</h3>
              <p className="text-gray-700">
                Technical skills + Soft skills + Wellness programs for complete personal and professional development.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">✅ Empowerment-Focused Approach</h3>
              <p className="text-gray-700">
                Designed for all age groups and career stages - students, professionals, and homemakers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            EducoraX is not just a learning platform—it is a catalyst for change, designed to empower 
            you with knowledge, confidence, and resilience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-900 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Start Your Journey
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-purple-900 transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;