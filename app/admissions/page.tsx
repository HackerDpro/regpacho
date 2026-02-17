'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Admissions() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    year: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', year: '', message: '' });
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">Admissions</h1>
          <p className="text-xl text-blue-100">
            Join our thriving community of learners and achievers
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Application Timeline</h2>
          <div className="max-w-3xl mx-auto">
            {[
              { date: 'November - December', event: 'Open Days & Information Sessions', desc: 'Visit campus and speak with staff' },
              { date: 'January - February', event: 'Application Submission Period', desc: 'Submit your application materials' },
              { date: 'March', event: 'Entrance Assessments', desc: 'Complete placement exams if required' },
              { date: 'April', event: 'Interviews', desc: 'Meet with admissions team' },
              { date: 'May', event: 'Admission Decisions', desc: 'Receive acceptance notification' },
              { date: 'June - August', event: 'Enrollment & Registration', desc: 'Complete enrollment process' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {i + 1}
                  </div>
                  {i < 5 && <div className="w-1 h-16 bg-blue-300 mt-2"></div>}
                </div>
                <div className="pb-8">
                  <p className="text-blue-600 font-bold text-sm">{item.date}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.event}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="section-spacing bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Application Requirements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">First Year Students</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Primary School Records</p>
                    <p className="text-sm text-gray-600">Final grades and teacher recommendations</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Entrance Assessment</p>
                    <p className="text-sm text-gray-600">Mathematics and language evaluation</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Personal Statement</p>
                    <p className="text-sm text-gray-600">Tell us about your interests and goals</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Campus Interview</p>
                    <p className="text-sm text-gray-600">Meet with admissions representative</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Transfer Students</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Current School Records</p>
                    <p className="text-sm text-gray-600">Transcripts and academic history</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Placement Assessment</p>
                    <p className="text-sm text-gray-600">Evaluation for appropriate year placement</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Transfer Application Form</p>
                    <p className="text-sm text-gray-600">Completed application with goals</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Teacher References</p>
                    <p className="text-sm text-gray-600">Letters from current teachers</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition Info */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Tuition & Financial Information</h2>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto border-l-4 border-blue-600">
            <p className="text-gray-700 mb-6">
              Regina Pacisinstituut is a publicly-funded secondary school serving the Hove community. As such, we offer exceptional educational value with transparent, affordable tuition structures.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center pb-3 border-b">
                <span className="font-semibold text-gray-900">Tuition (Annual)</span>
                <span className="text-blue-600 font-bold">€2,400</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b">
                <span className="font-semibold text-gray-900">Materials & Supplies</span>
                <span className="text-blue-600 font-bold">€350</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b">
                <span className="font-semibold text-gray-900">Activities (Optional)</span>
                <span className="text-blue-600 font-bold">€200-500</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Financial assistance programs available for qualifying families. Contact our admissions office for more information about scholarships and payment plans.
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-spacing bg-gray-50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Application Interest Form</h2>
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Student Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Full name"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="+32 3 456 7890"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Applying for Year *</label>
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select a year</option>
                  <option value="first">First Year</option>
                  <option value="second">Second Year</option>
                  <option value="transfer">Transfer (Other Year)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-24"
                  placeholder="Tell us about your interests and why you want to join Regina Pacis..."
                />
              </div>

              <button
                type="submit"
                className="w-full button-primary"
              >
                Submit Application Interest
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-spacing">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Get in Touch</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-600">+32 3 455 68 58</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-600">info@regpacho.be</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Address</h3>
              <p className="text-gray-600">Boechoutsesteenweg 87A<br/>2540 Hove</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Day */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <div className="bg-blue-600 text-white rounded-lg p-8 mb-6">
              <Clock size={48} className="mx-auto mb-4" />
              <h2 className="heading-2 text-white mb-3">Annual Open Day</h2>
              <p className="text-xl mb-2">March 14, 2026</p>
              <p className="text-blue-100">10:00 AM — 6:00 PM</p>
            </div>
            <p className="text-gray-700 mb-6">
              No registration needed! Walk in anytime to tour our facilities, meet teachers, and experience life at Regina Pacis.
            </p>
            <a href="/contact" className="button-primary">
              Reserve Your Time Slot
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
