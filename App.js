import './App.css'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white font-sans">

      {/* Hero Section */}
      <section className="px-6 py-16 md:px-16 lg:px-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-blue-400 text-lg mb-3">
              Industrial Automation & Embedded Systems
            </p>

            <h1 className="text-5xl font-bold mb-4">
              Rama Krishnan
            </h1>

            <h2 className="text-2xl text-slate-300 mb-6">
              Electronics Engineer | PLC Programmer
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Electronics Engineer with hands-on experience in PCB Testing,
              Industrial Automation, PLC Programming, Embedded Systems,
              SCADA, IoT, and Hardware Troubleshooting.
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href="#projects"
                className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-2xl font-semibold"
              >
                View Projects
              </a>

              <a
                href="https://www.linkedin.com/in/rama-krishnan-g-310005231"
                target="_blank"
                className="border border-slate-600 hover:border-blue-400 transition px-6 py-3 rounded-2xl font-semibold"
              >
                LinkedIn
              </a>

              <a
                href="mailto:11223ramakrishnan@gmail.com"
                className="bg-slate-800 hover:bg-slate-700 transition px-6 py-3 rounded-2xl font-semibold"
              >
                Contact
              </a>

            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-slate-900 p-4 rounded-3xl shadow-2xl border border-slate-800">
              <img
                src="/profile.jpg"
                alt="Profile"
                className="w-80 h-80 object-cover rounded-3xl"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Education & Experience */}
      <section className="px-6 md:px-16 lg:px-24 py-10">
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4 text-blue-400">
              Education
            </h2>

            <div className="space-y-4">

              <div>
                <h3 className="text-xl font-semibold">
                  B.E. Electronics and Communication Engineering
                </h3>

                <p className="text-slate-300">
                  Government College of Engineering, Tirunelveli
                </p>

                <p className="text-slate-400">
                  Anna University | 2022 – 2025 | CGPA: 7.5
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  Diploma – Electrical and Electronics Engineering
                </h3>

                <p className="text-slate-300">
                  M.S.P. Velayutha Nadar Polytechnic College, Tenkasi
                </p>

                <p className="text-slate-400">
                  2018 – 2021 | Score: 91%
                </p>
              </div>

            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-4 text-blue-400">
              Experience
            </h2>

            <div className="space-y-5">

              <div>
                <h3 className="text-xl font-semibold">
                  Testing & Service Engineer
                </h3>

                <p className="text-slate-300">
                  Josh Tech Services Pvt. Ltd., Bangalore
                </p>

                <p className="text-slate-400">
                  1 Year Experience in PCB Testing & Troubleshooting
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-blue-300">
                  Industrial Automation
                </h3>

                <p className="text-slate-400">
                  PLC, SCADA, HMI, VFD, Siemens TIA Portal
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-blue-300">
                  NEBOSH Certified
                </h3>

                <p className="text-slate-400">
                  Safety & Industrial Standards
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-16 lg:px-24 py-10">

        <h2 className="text-3xl font-bold mb-8 text-blue-400">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-semibold mb-4">
              Automation
            </h3>

            <ul className="space-y-2 text-slate-300">
              <li>• PLC Programming</li>
              <li>• Ladder Logic</li>
              <li>• SCADA</li>
              <li>• HMI</li>
              <li>• VFD</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-semibold mb-4">
              PLC Platforms
            </h3>

            <ul className="space-y-2 text-slate-300">
              <li>• Siemens</li>
              <li>• Delta</li>
              <li>• Omron</li>
              <li>• ABB</li>
              <li>• Allen Bradley</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-semibold mb-4">
              Embedded Systems
            </h3>

            <ul className="space-y-2 text-slate-300">
              <li>• Arduino</li>
              <li>• ESP8266</li>
              <li>• IoT Monitoring</li>
              <li>• PCB Testing</li>
              <li>• Hardware Troubleshooting</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 md:px-16 lg:px-24 py-10">

        <h2 className="text-3xl font-bold mb-8 text-blue-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
              alt="Project"
              className="h-60 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3">
                Smart Rubber Pyrolysis System
              </h3>

              <p className="text-slate-400 leading-relaxed mb-4">
                IoT based monitoring system using ESP8266,
                BMP180, MQ-2 and DS18B20 sensors with
                real-time dashboard monitoring.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1563770660941-10a63607692e?q=80&w=1200&auto=format&fit=crop"
              alt="Automation"
              className="h-60 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3">
                PLC Water Tank & Motor Control
              </h3>

              <p className="text-slate-400 leading-relaxed mb-4">
                Developed PLC ladder logic with interlocking,
                fail-safe conditions and emergency stop protection.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-16 lg:px-24 py-16">

        <div className="bg-blue-600 rounded-3xl p-10 text-center">

          <h2 className="text-4xl font-bold mb-4">
            Let’s Connect
          </h2>

          <p className="text-lg text-blue-100 mb-6">
            Open to opportunities in Industrial Automation,
            PLC Programming and Embedded Systems.
          </p>

          <div className="space-y-2 text-lg">
            <p>📧 11223ramakrishnan@gmail.com</p>
            <p>📱 +91 8903864880</p>
            <p>🔗 linkedin.com/in/rama-krishnan-g-310005231</p>
          </div>

        </div>
      </section>

    </div>
  )
}