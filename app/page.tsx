import Link from 'next/link';
import { BookOpen, Users, Award, Zap } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-800 text-white py-24">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 font-display">
            Welcome to Regina Pacis Hove
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Excellence in secondary education. We nurture intellectual growth, personal development, and social responsibility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions" className="button-primary bg-white text-blue-600 hover:bg-blue-50">
              Apply Now
            </Link>
            <Link href="/about" className="button-secondary bg-blue-500 text-white hover:bg-blue-400">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-16">Why Choose Regina Pacis?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Comprehensive Programs</h3>
              <p className="text-gray-600">
                Multiple study directions tailored to diverse student interests and career aspirations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Faculty</h3>
              <p className="text-gray-600">
                Dedicated educators committed to fostering intellectual and personal growth.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Holistic Development</h3>
              <p className="text-gray-600">
                We support growth in cognitive, social, emotional, and practical dimensions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Modern Facilities</h3>
              <p className="text-gray-600">
                State-of-the-art infrastructure supporting excellence in learning and activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-2 mb-8">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-6">
              At Regina Pacisinstituut, we are committed to providing world-class secondary education that empowers students to become thoughtful, capable, and compassionate global citizens. Through rigorous academics, diverse opportunities, and supportive community, we foster comprehensive growth and prepare our students for success in their chosen paths.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <h3 className="font-bold text-blue-600 mb-2">Excellence</h3>
                <p className="text-gray-600">Pursuit of highest standards in all endeavors</p>
              </div>
              <div>
                <h3 className="font-bold text-blue-600 mb-2">Community</h3>
                <p className="text-gray-600">Building strong relationships and connections</p>
              </div>
              <div>
                <h3 className="font-bold text-blue-600 mb-2">Growth</h3>
                <p className="text-gray-600">Continuous development across all dimensions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-16">By The Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">6</div>
              <p className="text-gray-600">Years of Secondary Education</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-600">Study Directions</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">200+</div>
              <p className="text-gray-600">Dedicated Teachers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">2000+</div>
              <p className="text-gray-600">Active Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Take the next step in your educational journey. Our Open Day is coming March 14, 2026.
          </p>
          <Link href="/admissions" className="button-primary bg-white text-blue-600 hover:bg-blue-50 inline-block">
            Learn About Admissions
          </Link>
        </div>
      </section>
    </>
  );
}
