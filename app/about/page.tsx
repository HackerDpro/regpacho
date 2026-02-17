export default function About() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">About Regina Pacis</h1>
          <p className="text-xl text-blue-100">
            Learn about our heritage, values, and commitment to educational excellence
          </p>
        </div>
      </section>

      {/* History */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="heading-2 mb-6">Our History</h2>
              <p className="text-gray-700 mb-4">
                Regina Pacisinstituut has been a cornerstone of secondary education in Hove for generations. Founded with a vision to provide comprehensive, high-quality education, our institution has evolved to meet the changing needs of students while maintaining our core values of excellence, integrity, and community.
              </p>
              <p className="text-gray-700 mb-4">
                Over the years, we have developed a reputation for academic rigor, innovative teaching methods, and a genuine commitment to the holistic development of every student.
              </p>
              <p className="text-gray-700">
                Today, we serve over 2,000 students across multiple study directions, offering a vibrant, inclusive community where young minds can flourish.
              </p>
            </div>
            <div className="bg-blue-100 rounded-lg p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <p className="text-5xl font-bold text-blue-600 mb-4">Est. 1960</p>
                <p className="text-gray-700">Serving the Hove community for over 60 years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="section-spacing bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">School Leadership</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Director', title: 'School Director', desc: 'Visionary leadership guiding institutional excellence' },
              { name: 'Academic', title: 'Academic Director', desc: 'Overseeing curriculum and academic standards' },
              { name: 'Student', title: 'Student Affairs Director', desc: 'Supporting student welfare and development' },
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition">
                <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold mb-2">{member.title}</h3>
                <p className="text-gray-600 mb-3">{member.desc}</p>
                <p className="text-sm text-blue-600 font-semibold">Available for inquiries</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg border-l-4 border-blue-600">
              <h3 className="text-2xl font-bold text-blue-900 mb-3">Excellence</h3>
              <p className="text-gray-700">
                We pursue the highest standards in academics, character development, and all aspects of school life. Every student is encouraged to reach their full potential.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg border-l-4 border-green-600">
              <h3 className="text-2xl font-bold text-green-900 mb-3">Integrity</h3>
              <p className="text-gray-700">
                Honesty, responsibility, and ethical conduct form the foundation of our community. We model and teach these values through our actions.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-lg border-l-4 border-purple-600">
              <h3 className="text-2xl font-bold text-purple-900 mb-3">Community</h3>
              <p className="text-gray-700">
                We believe in the power of collaboration and mutual support. Together, we create an environment where everyone belongs and thrives.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-lg border-l-4 border-orange-600">
              <h3 className="text-2xl font-bold text-orange-900 mb-3">Growth</h3>
              <p className="text-gray-700">
                Learning is a lifelong journey. We embrace challenges, learn from mistakes, and continuously strive to improve ourselves and our institution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Recognition & Accreditation</h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-md mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">✓ General Secondary Education (ASO)</h3>
              <p className="text-gray-600">
                Officially recognized as an ASO institution by Flemish education authorities, meeting all quality standards and curricular requirements.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-md mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">✓ Quality Assurance</h3>
              <p className="text-gray-600">
                Regular inspections and self-evaluations ensure we maintain excellence and continuously improve our educational offerings.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">✓ Student Success</h3>
              <p className="text-gray-600">
                High graduation rates and strong university acceptance demonstrate our commitment to preparing students for future success.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
