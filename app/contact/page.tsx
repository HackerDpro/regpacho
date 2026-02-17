'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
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
    console.log('Message sent:', formData);
    alert('Thank you for your message! We will respond within 24 hours.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100">
            We're here to help and answer any questions you may have
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-spacing">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Phone</h3>
              <p className="text-gray-600 mb-1">📞 +32 3 455 68 58</p>
              <p className="text-sm text-gray-500">Mon-Fri, 8:00 AM - 4:00 PM</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Main Email</h3>
              <p className="text-gray-600 mb-1">info@regpacho.be</p>
              <p className="text-sm text-gray-500">Response within 24 hours</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Location</h3>
              <p className="text-gray-600 mb-1">Boechoutsesteenweg 87A</p>
              <p className="text-gray-600">2540 Hove, Belgium</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Office Hours</h3>
              <p className="text-gray-600 text-sm mb-1">Monday - Friday</p>
              <p className="text-gray-600 text-sm">8:00 AM - 4:30 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-spacing bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="heading-2 mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="Your name"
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
                  <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select a topic</option>
                    <option value="admission">Admission Inquiry</option>
                    <option value="program">Program Information</option>
                    <option value="event">Event Registration</option>
                    <option value="discipline">Disciplinary Matter</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 h-32"
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full button-primary"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Info */}
            <div>
              <h2 className="heading-2 mb-8">Additional Contact Information</h2>
              
              <div className="bg-white rounded-lg p-6 shadow-md mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Admission Office</h3>
                <p className="text-gray-600 mb-2">For questions about enrollment and programs</p>
                <p className="text-blue-600 font-semibold">admissions@regpacho.be</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Student Affairs</h3>
                <p className="text-gray-600 mb-2">For student-related inquiries and support</p>
                <p className="text-blue-600 font-semibold">student.affairs@regpacho.be</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Academic Office</h3>
                <p className="text-gray-600 mb-2">For academic planning and curriculum questions</p>
                <p className="text-blue-600 font-semibold">academics@regpacho.be</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-bold text-gray-900 mb-3">Parent Portal</h3>
                <p className="text-gray-600 mb-2">Access grades, attendance, and school updates</p>
                <p className="text-blue-600 font-semibold">portal.regpacho.be</p>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                <p className="text-gray-700">
                  <strong>Smartschool Platform:</strong> Parents and students can also contact teachers and staff through our Smartschool learning management system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Directions */}
      <section className="section-spacing bg-white">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">Visit Us</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">How to Reach Us</h3>
              <p className="text-gray-700 mb-4">
                Regina Pacisinstituut is conveniently located in Hove, easily accessible by public transportation and car.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-blue-600 font-bold">🚌</span>
                  <div>
                    <p className="font-semibold text-gray-900">By Bus</p>
                    <p className="text-gray-600 text-sm">Multiple routes serve the Boechoutsesteenweg area</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-blue-600 font-bold">🚗</span>
                  <div>
                    <p className="font-semibold text-gray-900">By Car</p>
                    <p className="text-gray-600 text-sm">Parking available on campus grounds</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-blue-600 font-bold">🚴</span>
                  <div>
                    <p className="font-semibold text-gray-900">By Bike</p>
                    <p className="text-gray-600 text-sm">Bike racks and secure storage available</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2521.682771267873!2d4.401733!3d51.10165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3f4a8c9c9c9c9%3A0x0!2sBoechoutsesteenweg%2087A%2C%202540%20Hove!5e0!3m2!1sen!2sbe!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Frequently Asked Questions?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Check our FAQ page for answers to common questions about admissions, programs, and school policies.
          </p>
          <a href="/faq" className="button-primary">
            View FAQ
          </a>
        </div>
      </section>
    </>
  );
}
