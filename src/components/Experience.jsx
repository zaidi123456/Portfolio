function Experience() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <h2 className="text-4xl font-bold text-center text-blue-600">
        Experience
      </h2>

      <p className="text-center text-gray-600 mt-4">
        My professional experience and technical contributions.
      </p>

      <div className="mt-12 space-y-8">

        {/* Experience 1 */}
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            Web Development Intern
          </h3>

          <p className="text-blue-600 font-semibold mt-1">
            Arch Technologies (Remote)
          </p>

          <p className="text-gray-500 mb-4">
            August 2026 – Present
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Successfully completed a remote Web Development internship by developing and submitting assigned web development projects.
            </li>

            <li>
              Designed responsive and interactive web applications using HTML, CSS, JavaScript, and modern web development practices.
            </li>

            <li>
              Enhanced practical front-end development skills through hands-on project implementation and problem-solving.
            </li>

            <li>
              Successfully met project requirements and submission deadlines while following clean coding standards.
            </li>
          </ul>
        </div>

        {/* Experience 2 */}
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            Web Development Intern
          </h3>

          <p className="text-blue-600 font-semibold mt-1">
            Enexol — Islamabad, Pakistan
          </p>

          <p className="text-gray-500 mb-4">
            May 2025 – June 2025
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Learned and implemented core web development concepts using HTML, CSS, and JavaScript.
            </li>

            <li>
              Assisted in creating responsive and visually structured web pages.
            </li>

            <li>
              Worked on front-end layouts, styling techniques, and basic user interactivity.
            </li>

            <li>
              Collaborated with team members to understand development workflows and debugging practices.
            </li>
          </ul>
        </div>

        {/* Experience 3 */}
        <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            Robotics & Machine Learning Developer
          </h3>

          <p className="text-blue-600 font-semibold mt-1">
            Team Project — Islamabad, Pakistan
          </p>

          <p className="text-gray-500 mb-4">
            October 2024 – December 2024
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Developed robotics-based solutions and contributed to autonomous system development.
            </li>

            <li>
              Worked on hardware and software integration for robotic applications.
            </li>

            <li>
              Collaborated with team members on system testing, debugging, and implementation.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Experience;