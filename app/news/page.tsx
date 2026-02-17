export default function News() {
  const news = [
    {
      date: '2026-02-10',
      title: 'Winter Sports Week Concludes with Exciting Competitions',
      excerpt: 'Students participated in various winter sports competitions including skiing, ice skating, and indoor basketball tournaments. Great spirit and sportsmanship throughout!',
      category: 'Sports',
      image: '🏆'
    },
    {
      date: '2026-02-05',
      title: 'Science Fair Registration Now Open',
      excerpt: 'Our annual Science Fair is returning in April! Students from all year groups are invited to submit their innovative projects. Registration deadline is March 15.',
      category: 'Academic',
      image: '🔬'
    },
    {
      date: '2026-01-28',
      title: 'Career Day Brings Industry Leaders to Campus',
      excerpt: 'Over 40 professionals from various industries shared insights about their careers and education paths. An inspiring day for students planning their futures.',
      category: 'Event',
      image: '💼'
    },
    {
      date: '2026-01-15',
      title: 'Second Semester Successfully Launched',
      excerpt: 'The new semester has begun with renewed energy! Students are settling into their spring courses and extracurricular activities.',
      category: 'School',
      image: '📚'
    },
    {
      date: '2025-12-20',
      title: 'Magical Holiday Concert Celebrates Talents',
      excerpt: 'Our annual holiday concert featured performances from the choir, orchestra, and various ensembles. Standing ovations and holiday cheer filled the auditorium!',
      category: 'Culture',
      image: '🎄'
    },
    {
      date: '2025-12-10',
      title: 'Community Service Initiative Supports Local Organizations',
      excerpt: 'Regina Pacis students donated over 200 hours of volunteer time to local charities this month. Proud of our students\' commitment to community!',
      category: 'Community',
      image: '❤️'
    },
    {
      date: '2025-11-20',
      title: 'New Digital Learning Lab Opens',
      excerpt: 'We\'re excited to announce the opening of our state-of-the-art Digital Learning Lab. Students now have access to latest technology for coding and digital projects.',
      category: 'Facilities',
      image: '💻'
    },
    {
      date: '2025-11-05',
      title: 'Midterm Exams Week Concludes Successfully',
      excerpt: 'Students completed their midterm assessments. Great effort shown by all! Results will be shared in the coming weeks.',
      category: 'Academic',
      image: '✏️'
    },
  ];

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Sports': return 'bg-green-100 text-green-800';
      case 'Academic': return 'bg-blue-100 text-blue-800';
      case 'Event': return 'bg-purple-100 text-purple-800';
      case 'School': return 'bg-gray-100 text-gray-800';
      case 'Culture': return 'bg-pink-100 text-pink-800';
      case 'Community': return 'bg-orange-100 text-orange-800';
      case 'Facilities': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">News & Updates</h1>
          <p className="text-xl text-blue-100">
            Latest happenings at Regina Pacisinstituut
          </p>
        </div>
      </section>

      {/* Featured News */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Recent News</h2>
          
          <div className="grid gap-8">
            {news.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden border border-gray-200">
                <div className="md:flex">
                  <div className="md:w-32 bg-blue-50 flex items-center justify-center p-8 text-5xl">
                    {item.image}
                  </div>
                  <div className="flex-1 p-8">
                    <div className="flex items-start justify-between mb-3">
                      <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {new Date(item.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 mb-4">
                      {item.excerpt}
                    </p>
                    <a href="#" className="text-blue-600 font-semibold hover:text-blue-800 transition">
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Stay Updated</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest news, updates, and announcements from Regina Pacis.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="button-primary px-8"
            >
              Subscribe
            </button>
          </form>
          <p className="text-sm text-gray-600 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-spanning">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-purple-600">
              <div className="text-4xl mb-4">🎭</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Spring Cultural Festival</h3>
              <p className="text-gray-600 mb-4">
                Celebrate our diverse student body with performances, food, and cultural exhibits.
              </p>
              <p className="text-blue-600 font-semibold">March 28 - April 5, 2026</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-green-600">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Annual Science Fair</h3>
              <p className="text-gray-600 mb-4">
                Students showcase their innovative research projects and experiments.
              </p>
              <p className="text-blue-600 font-semibold">April 20, 2026</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-pink-600">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Graduation Ceremony</h3>
              <p className="text-gray-600 mb-4">
                Celebrate our graduating class and their achievements throughout their journey.
              </p>
              <p className="text-blue-600 font-semibold">June 28, 2026</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
