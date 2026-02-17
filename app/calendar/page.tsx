export default function Calendar() {
  const events = [
    {
      month: 'September',
      items: [
        { date: '1', event: 'School Year Begins', type: 'school' },
        { date: '15', event: 'Welcome Assembly', type: 'event' },
        { date: '25', event: 'First Parent-Teacher Conferences', type: 'meeting' },
      ]
    },
    {
      month: 'October',
      items: [
        { date: '10', event: 'Fall Sports Tournament', type: 'sport' },
        { date: '31', event: 'Halloween Cultural Week', type: 'event' },
      ]
    },
    {
      month: 'November',
      items: [
        { date: '5', event: 'Midterm Exams Begin', type: 'exam' },
        { date: '20', event: 'Science Fair Registration Opens', type: 'event' },
      ]
    },
    {
      month: 'December',
      items: [
        { date: '15', event: 'Winter Holiday Break Begins', type: 'holiday' },
        { date: '20', event: 'Holiday Celebration Concert', type: 'event' },
      ]
    },
    {
      month: 'January',
      items: [
        { date: '8', event: 'Classes Resume', type: 'school' },
        { date: '15', event: 'Semester Begins', type: 'school' },
        { date: '28', event: 'Career Day', type: 'event' },
      ]
    },
    {
      month: 'February',
      items: [
        { date: '10', event: 'Winter Sports Week', type: 'sport' },
        { date: '14', event: 'Open Classroom Day', type: 'event' },
      ]
    },
    {
      month: 'March',
      items: [
        { date: '14', event: 'Annual Open Day (10 AM - 6 PM)', type: 'event' },
        { date: '20', event: 'Science Symposium', type: 'event' },
      ]
    },
    {
      month: 'April',
      items: [
        { date: '1', event: 'Spring Holiday Break', type: 'holiday' },
        { date: '15', event: 'Classes Resume', type: 'school' },
      ]
    },
    {
      month: 'May',
      items: [
        { date: '1', event: 'Labour Day Holiday', type: 'holiday' },
        { date: '25', event: 'Spring Concert', type: 'event' },
      ]
    },
    {
      month: 'June',
      items: [
        { date: '5', event: 'Final Exams Begin', type: 'exam' },
        { date: '25', event: 'School Year Ends', type: 'school' },
        { date: '28', event: 'Graduation Ceremony', type: 'event' },
      ]
    },
  ];

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'school': return 'bg-blue-100 text-blue-800';
      case 'exam': return 'bg-red-100 text-red-800';
      case 'event': return 'bg-purple-100 text-purple-800';
      case 'sport': return 'bg-green-100 text-green-800';
      case 'holiday': return 'bg-yellow-100 text-yellow-800';
      case 'meeting': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">School Calendar 2025-2026</h1>
          <p className="text-xl text-blue-100">
            Important dates, holidays, and events throughout the year
          </p>
        </div>
      </section>

      {/* Calendar Grid */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {events.map((monthData, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="bg-blue-600 text-white px-6 py-4">
                  <h2 className="text-2xl font-bold">{monthData.month}</h2>
                </div>
                <div className="p-6 space-y-4">
                  {monthData.items.map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="flex-shrink-0">
                        <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-blue-200">
                          <span className="text-blue-600 font-bold text-sm">{item.date}</span>
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{item.event}</p>
                        <span className={`inline-block text-xs font-semibold px-2 py-1 rounded mt-1 ${getTypeColor(item.type)}`}>
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Holiday Info */}
      <section className="section-spacing bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Holiday Schedule</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-yellow-500">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Summer Holiday</h3>
                  <p className="text-gray-600">July - August</p>
                </div>
                <span className="text-yellow-600 font-bold">8 weeks</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-yellow-500">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Autumn Holiday</h3>
                  <p className="text-gray-600">Late October - Early November</p>
                </div>
                <span className="text-yellow-600 font-bold">2 weeks</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-yellow-500">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Winter Holiday</h3>
                  <p className="text-gray-600">December - January</p>
                </div>
                <span className="text-yellow-600 font-bold">3 weeks</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-yellow-500">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Spring Holiday</h3>
                  <p className="text-gray-600">Late March - Early April</p>
                </div>
                <span className="text-yellow-600 font-bold">2 weeks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Day Schedule */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Daily Schedule</h2>
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Time</th>
                  <th className="px-6 py-3 text-left">Activity</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">8:00 AM</td>
                  <td className="px-6 py-3 text-gray-700">School Begins</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">8:00 - 9:00 AM</td>
                  <td className="px-6 py-3 text-gray-700">Block 1 - First Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">9:00 - 10:00 AM</td>
                  <td className="px-6 py-3 text-gray-700">Block 2 - Second Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">10:00 - 10:15 AM</td>
                  <td className="px-6 py-3 text-gray-700 bg-green-50">Break</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">10:15 - 11:15 AM</td>
                  <td className="px-6 py-3 text-gray-700">Block 3 - Third Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">11:15 AM - 12:15 PM</td>
                  <td className="px-6 py-3 text-gray-700">Block 4 - Fourth Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">12:15 - 1:00 PM</td>
                  <td className="px-6 py-3 text-gray-700 bg-orange-50">Lunch Break</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">1:00 - 2:00 PM</td>
                  <td className="px-6 py-3 text-gray-700">Block 5 - Fifth Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">2:00 - 3:00 PM</td>
                  <td className="px-6 py-3 text-gray-700">Block 6 - Sixth Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">3:00 - 3:15 PM</td>
                  <td className="px-6 py-3 text-gray-700 bg-green-50">Break</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">3:15 - 4:15 PM</td>
                  <td className="px-6 py-3 text-gray-700">Block 7 - Seventh Class Period</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold text-gray-900">4:15 PM</td>
                  <td className="px-6 py-3 text-gray-700 font-semibold">School Ends</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-600 mt-6 max-w-2xl mx-auto">
            *Schedule may vary for students with optional afternoon activities or sports programs. Extended day programs available for eligible students.
          </p>
        </div>
      </section>
    </>
  );
}
