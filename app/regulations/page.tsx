export default function Regulations() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="heading-1 text-white mb-4">School Regulations</h1>
          <p className="text-xl text-blue-100">
            Community standards and policies for a respectful learning environment
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom">
          <h2 className="heading-3 mb-6">Table of Contents</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Attendance & Punctuality',
              'Uniform & Dress Code',
              'Academic Integrity',
              'Conduct & Discipline',
              'Technology Use',
              'Health & Safety',
              'Anti-Bullying Policy',
              'Grievance Procedures'
            ].map((item, i) => (
              <a key={i} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="text-blue-600 hover:text-blue-800 font-semibold">
                • {item}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="section-spacing">
        <div className="container-custom max-w-3xl">
          
          {/* Attendance */}
          <div id="attendance-punctuality" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Attendance & Punctuality</h2>
            <p className="text-gray-700 mb-4">Regular attendance is essential for academic success and is required by Flemish education law.</p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Students are expected to arrive by 8:00 AM each school day</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Absences must be reported by a parent/guardian on the first day</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Medical certificates required for absences exceeding 3 consecutive days</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Excessive unauthorized absences may result in disciplinary action</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Tardiness is recorded and communicated to parents</span>
              </li>
            </ul>
          </div>

          {/* Uniform */}
          <div id="uniform-dress-code" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Uniform & Dress Code</h2>
            <p className="text-gray-700 mb-4">All students are required to wear the official school uniform to maintain community identity and minimize distractions.</p>
            <div className="bg-blue-50 p-6 rounded-lg mb-4">
              <h3 className="font-bold text-gray-900 mb-3">Uniform Requirements:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Navy blue blazer with school crest</li>
                <li>• White or light blue collared shirt</li>
                <li>• Navy blue trousers or skirt</li>
                <li>• Black leather shoes</li>
                <li>• School tie (mandatory for formal events)</li>
                <li>• Dark socks or tights</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-3"><strong>PE Classes:</strong> Students may wear appropriate athletic wear during physical education periods.</p>
            <p className="text-gray-700"><strong>Exceptions:</strong> Medical accommodations and cultural considerations are approved on a case-by-case basis.</p>
          </div>

          {/* Academic Integrity */}
          <div id="academic-integrity" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Academic Integrity</h2>
            <p className="text-gray-700 mb-4">Academic honesty is a core value. We expect all work to be the student's original effort.</p>
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="font-bold text-red-900 mb-3">Prohibited Actions:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Plagiarism or copying others' work</li>
                <li>• Unauthorized collaboration on assignments</li>
                <li>• Cheating on tests or exams</li>
                <li>• Fabricating sources or data</li>
                <li>• Using unauthorized materials during assessments</li>
              </ul>
            </div>
            <p className="text-gray-700 mt-4">Violations result in academic consequences and may include parent notification, detention, or suspension.</p>
          </div>

          {/* Conduct & Discipline */}
          <div id="conduct-discipline" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Conduct & Discipline</h2>
            <p className="text-gray-700 mb-4">All students are expected to maintain respectful, responsible behavior at all times.</p>
            <div className="space-y-4">
              <div className="bg-white border-l-4 border-yellow-500 p-4">
                <h3 className="font-bold text-gray-900">Minor Infractions:</h3>
                <p className="text-gray-700 text-sm">May result in verbal warnings, detention, or parent contact</p>
              </div>
              <div className="bg-white border-l-4 border-orange-500 p-4">
                <h3 className="font-bold text-gray-900">Serious Infractions:</h3>
                <p className="text-gray-700 text-sm">May result in suspension or other disciplinary measures</p>
              </div>
              <div className="bg-white border-l-4 border-red-500 p-4">
                <h3 className="font-bold text-gray-900">Severe Violations:</h3>
                <p className="text-gray-700 text-sm">May result in expulsion</p>
              </div>
            </div>
            <p className="text-gray-700 mt-6"><strong>Zero Tolerance:</strong> Violence, weapons, drugs, and discrimination are not tolerated.</p>
          </div>

          {/* Technology Use */}
          <div id="technology-use" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Technology Use</h2>
            <p className="text-gray-700 mb-4">Technology resources are provided for educational purposes.</p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Personal devices may be used only with teacher permission</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>School Wi-Fi usage is monitored and content-filtered</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Cyberbullying and harassment via technology are prohibited</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Inappropriate online content is strictly forbidden</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Photography/recording others requires consent</span>
              </li>
            </ul>
          </div>

          {/* Health & Safety */}
          <div id="health-safety" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Health & Safety</h2>
            <p className="text-gray-700 mb-4">The safety and well-being of our community is paramount.</p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>All emergency procedures must be followed immediately</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Medical information must be kept current with the school</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Students with allergies must register with the school nurse</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Prohibited substances include alcohol, tobacco, and drugs</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">•</span>
                <span>Hazardous materials and weapons are strictly forbidden</span>
              </li>
            </ul>
          </div>

          {/* Anti-Bullying */}
          <div id="anti-bullying-policy" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Anti-Bullying Policy</h2>
            <p className="text-gray-700 mb-4">Regina Pacis maintains a zero-tolerance policy for bullying and harassment in any form.</p>
            <div className="bg-purple-50 p-6 rounded-lg mb-4">
              <h3 className="font-bold text-purple-900 mb-3">Bullying Includes:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Physical aggression or intimidation</li>
                <li>• Verbal harassment or name-calling</li>
                <li>• Social exclusion or isolation</li>
                <li>• Cyberbullying or online harassment</li>
                <li>• Discrimination based on protected characteristics</li>
              </ul>
            </div>
            <p className="text-gray-700 mb-3">All incidents will be:</p>
            <ul className="space-y-2 text-gray-700 mb-4">
              <li>1. Reported to administration immediately</li>
              <li>2. Investigated thoroughly</li>
              <li>3. Addressed with appropriate consequences</li>
              <li>4. Communicated to parents/guardians</li>
            </ul>
            <p className="text-gray-700"><strong>Support:</strong> Victims of bullying have access to counseling and support services.</p>
          </div>

          {/* Grievance Procedures */}
          <div id="grievance-procedures" className="mb-12">
            <h2 className="heading-2 mb-4 pb-3 border-b-2 border-blue-600">Grievance Procedures</h2>
            <p className="text-gray-700 mb-6">Students and parents can address concerns through our structured grievance process.</p>
            
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border-l-4 border-blue-600">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl font-bold text-blue-600 bg-blue-100 w-10 h-10 flex items-center justify-center rounded-full">1</span>
                  <h3 className="text-lg font-bold text-gray-900">Speak with the Involved Party</h3>
                </div>
                <p className="text-gray-600 ml-13">Begin by addressing the concern directly with the teacher, staff member, or student involved</p>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-blue-600">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl font-bold text-blue-600 bg-blue-100 w-10 h-10 flex items-center justify-center rounded-full">2</span>
                  <h3 className="text-lg font-bold text-gray-900">Contact the Student Affairs Director</h3>
                </div>
                <p className="text-gray-600 ml-13">If unresolved, submit a written complaint to student.affairs@regpacho.be</p>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-blue-600">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl font-bold text-blue-600 bg-blue-100 w-10 h-10 flex items-center justify-center rounded-full">3</span>
                  <h3 className="text-lg font-bold text-gray-900">Meet with Administration</h3>
                </div>
                <p className="text-gray-600 ml-13">Schedule a formal meeting to discuss the grievance with school leadership</p>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-blue-600">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl font-bold text-blue-600 bg-blue-100 w-10 h-10 flex items-center justify-center rounded-full">4</span>
                  <h3 className="text-lg font-bold text-gray-900">Appeal to School Board</h3>
                </div>
                <p className="text-gray-600 ml-13">If not satisfied, formal appeal to the School Board for review</p>
              </div>
            </div>

            <p className="text-gray-700 mt-8 p-4 bg-blue-50 rounded-lg">
              <strong>Confidentiality:</strong> All grievances are handled with appropriate confidentiality to protect all parties involved.
            </p>
          </div>

          <div className="mt-12 p-6 bg-gray-900 text-white rounded-lg">
            <p className="mb-3">
              <strong>Questions about these regulations?</strong>
            </p>
            <p>
              Contact our Student Affairs office at <a href="mailto:student.affairs@regpacho.be" className="text-blue-300 hover:underline">student.affairs@regpacho.be</a> or call +32 3 455 68 58
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-blue-50">
        <div className="container-custom text-center">
          <h2 className="heading-2 mb-6">Need More Information?</h2>
          <a href="/contact" className="button-primary">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
