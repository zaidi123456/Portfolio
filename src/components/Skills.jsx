function Skills() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <h2 className="text-4xl font-bold text-center text-blue-600">
        My Skills
      </h2>

      <p className="text-center text-gray-600 mt-4">
        Here are the technologies and tools I work with.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-12">

        {/* Frontend */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-blue-600 mb-4">
            Frontend
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li>✔ HTML5</li>
            <li>✔ CSS3</li>
            <li>✔ JavaScript</li>
            <li>✔ React.js</li>
            <li>✔ Next.js</li>
            <li>✔ Tailwind CSS</li>
          </ul>
        </div>

        {/* Backend */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-blue-600 mb-4">
            Backend
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li>✔ Node.js</li>
            <li>✔ Express.js</li>
          </ul>
        </div>

        {/* Database & Tools */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold text-blue-600 mb-4">
            Database & Tools
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li>✔ MySQL</li>
            <li>✔ Prisma ORM</li>
            <li>✔ Git & GitHub</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Skills;