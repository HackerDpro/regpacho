'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What programs does Regina Pacis offer?',
      a: 'Regina Pacisinstituut offers General Secondary Education (ASO) with multiple study directions including Science & Technology, Languages & Humanities, Life Sciences, Digital & Media, Arts & Creativity, and Social Sciences. Each program is designed to meet diverse student interests and career aspirations.'
    },
    {
      q: 'What is the admission process?',
      a: 'The admission process includes submission of your primary school records, completion of entrance assessments (for first-year students), a personal interview, and attendance at our Open Day. Applications are reviewed carefully on a competitive basis, and we prioritize student potential and fit with our community.'
    },
    {
      q: 'Is there financial aid available?',
      a: 'Yes, we offer financial assistance programs for qualifying families. Please contact our admissions office at info@regpacho.be or call +32 3 455 68 58 to discuss available scholarships, payment plans, and financial aid options.'
    },
    {
      q: 'What is the school calendar?',
      a: 'The 2025-2026 academic year runs from September through June. We observe standard Flemish holidays including autumn, winter, and spring breaks. For a detailed calendar with all important dates and events, please visit our Calendar page.'
    },
    {
      q: 'What are school hours?',
      a: 'School typically begins at 8:00 AM and ends at 4:15 PM. The day is divided into seven class blocks with breaks. Some students may have extended day programs or optional afternoon activities. Check our Calendar page for the complete daily schedule.'
    },
    {
      q: 'Do you offer extracurricular activities?',
      a: 'Absolutely! We offer a wide range of clubs, sports programs, cultural activities, and student organizations. These activities are integral to our philosophy of holistic development and help students explore interests beyond the classroom.'
    },
    {
      q: 'Is there a uniform requirement?',
      a: 'Yes, we have a school uniform policy. The uniform fosters community identity and maintains a focused learning environment. Specific details about uniform requirements and dress code are available on our website and provided during admission.'
    },
    {
      q: 'How can I contact the school?',
      a: 'You can reach us by phone at +32 3 455 68 58, email at info@regpacho.be, or visit us in person at Boechoutsesteenweg 87A, 2540 Hove. Our office hours are Monday-Friday, 8:00 AM - 4:30 PM. You can also use our contact form on the website.'
    },
    {
      q: 'Can my child transfer to Regina Pacis mid-year?',
      a: 'Transfer admissions are considered on a case-by-case basis depending on availability and the student\'s academic standing. We encourage potential transfer students to contact our admissions office to discuss their situation and determine eligibility.'
    },
    {
      q: 'What technology and facilities does the school have?',
      a: 'Regina Pacis has modern facilities including well-equipped classrooms, science laboratories, computer labs, a library, sports facilities, and collaborative learning spaces. We integrate technology into our curriculum to prepare students for the digital world.'
    },
    {
      q: 'How involved are parents in school activities?',
      a: 'We strongly believe in school-family partnerships. Parents are encouraged to attend conferences, volunteer for school events, and stay involved in their child\'s education. We have regular communication through our parent portal and Smartschool platform.'
    },
    {
      q: 'What is the student-to-teacher ratio?',
      a: 'We maintain a favorable student-to-teacher ratio to ensure personalized attention and support. This allows our teachers to know each student well and provide individualized guidance and instruction.'
    },
    {
      q: 'How is academic progress monitored?',
      a: 'Student progress is monitored continuously through regular assessments, quizzes, tests, and projects. Parents receive periodic progress reports and have the opportunity to meet with teachers during parent-teacher conferences held several times per year.'
    },
    {
      q: 'What support services are available?',
      a: 'We offer academic support programs, counseling services, career guidance, and special education services for students who need additional help. Our student affairs team is committed to supporting the well-being and success of every student.'
    },
    {
      q: 'When is the annual Open Day?',
      a: 'Our annual Open Day is held in March (March 14, 2026 for the current year) from 10:00 AM to 6:00 PM. No registration is needed—just walk in anytime to tour our facilities and meet our staff and students!'
    }
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100">
            Get answers to common questions about Regina Pacis
          </p>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="mb-4 bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition"
              >
                <button
                  onClick={() => setExpandedId(expandedId === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-gray-900 hover:bg-gray-50 transition"
                >
                  <span className="text-lg">{faq.q}</span>
                  <ChevronDown
                    size={24}
                    className={`text-blue-600 transition-transform ${expandedId === index ? 'rotate-180' : ''}`}
                  />
                </button>

                {expandedId === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t text-gray-700 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Help */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Didn't find your answer?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            If you have questions not addressed here, please don't hesitate to reach out to us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="button-primary">
              Contact Us
            </a>
            <a href="mailto:info@regpacho.be" className="button-secondary">
              Email Info
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
