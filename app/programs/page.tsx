import { BookOpen, Code, Microscope, Globe, Palette, Calculator } from 'lucide-react';

export default function Programs() {
  const programs = [
    {
      icon: <Calculator size={32} />,
      name: 'Science & Technology',
      description: 'Advanced programs in mathematics, physics, chemistry, and computer science',
      focus: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'Engineering Basics'],
    },
    {
      icon: <Globe size={32} />,
      name: 'Languages & Humanities',
      description: 'Development of linguistic skills and cultural understanding',
      focus: ['Dutch', 'English', 'French', 'History', 'Geography'],
    },
    {
      icon: <Microscope size={32} />,
      name: 'Life Sciences',
      description: 'Comprehensive study of biology, environmental science, and health',
      focus: ['Biology', 'Environmental Science', 'Health Education', 'Anatomy'],
    },
    {
      icon: <Code size={32} />,
      name: 'Digital & Media',
      description: 'Modern digital literacy and media production skills',
      focus: ['Digital Literacy', 'Media Studies', 'Web Design', 'Information Technology'],
    },
    {
      icon: <Palette size={32} />,
      name: 'Arts & Creativity',
      description: 'Expression through visual arts, music, and performance',
      focus: ['Visual Arts', 'Music', 'Drama', 'Creative Writing'],
    },
    {
      icon: <BookOpen size={32} />,
      name: 'Social Sciences',
      description: 'Understanding society, economics, and human development',
      focus: ['Economics', 'Sociology', 'Psychology', 'Business Studies'],
    },
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">Academic Programs</h1>
          <p className="text-xl text-blue-100">
            Diverse, comprehensive study directions tailored to every student's interests and aspirations
          </p>
        </div>
      </section>

      {/* Program Grid */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-4">Our Study Directions</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Choose from our comprehensive range of programs, each designed to develop critical thinking, practical skills, and personal growth.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition p-8 border-t-4 border-blue-600">
                <div className="text-blue-600 mb-4">{program.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{program.name}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Focus Areas:</p>
                  <ul className="space-y-2">
                    {program.focus.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-center">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Year Structure */}
      <section className="section-spacing bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Six-Year Secondary Program</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                years: 'First & Second Year',
                title: 'Foundation Stage',
                desc: 'Broad, foundational education with core subjects in science, mathematics, languages, and humanities. Students explore diverse interests and develop fundamental skills.',
              },
              {
                years: 'Third & Fourth Year',
                title: 'Exploration Stage',
                desc: 'Continued general education with increasing specialization options. Students begin focusing on preferred study directions while maintaining broad educational base.',
              },
              {
                years: 'Fifth & Sixth Year',
                title: 'Specialization Stage',
                desc: 'Deep engagement with chosen study direction. Advanced coursework, research projects, and preparation for university or professional pathways.',
              },
              {
                years: 'Throughout',
                title: 'Extracurricular',
                desc: 'Sports, clubs, cultural activities, and leadership opportunities that complement classroom learning and develop well-rounded individuals.',
              },
            ].map((stage, i) => (
              <div key={i} className="bg-white rounded-lg p-8 shadow-md border-l-4 border-blue-600">
                <p className="text-blue-600 font-bold text-sm mb-2">{stage.years}</p>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{stage.title}</h3>
                <p className="text-gray-600">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Our Teaching Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Student-Centered</h3>
              <p className="text-gray-600">
                Methods tailored to individual learning styles and paces, ensuring every student can succeed.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Active Learning</h3>
              <p className="text-gray-600">
                Hands-on experiences, projects, and collaborative learning that engage students deeply.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Real-World Connection</h3>
              <p className="text-gray-600">
                Linking classroom learning to practical applications and contemporary issues.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Find Your Perfect Program</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Our admissions advisors can help you find the program that matches your interests and goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/admissions" className="button-primary">
              Start Your Application
            </a>
            <a href="/contact" className="button-secondary">
              Schedule a Tour
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
