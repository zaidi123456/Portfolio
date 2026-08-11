function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <h2 className="text-4xl font-bold text-center text-blue-600">
        My Projects
      </h2>

      <p className="text-center text-gray-600 mt-4">
        Here are some of the projects I have developed using modern web technologies.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mt-12">

        {/* Smart Energy Manager */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            Multi Agent Smart Energy Manager
          </h3>

          <p className="text-gray-600 mt-4">
            A smart energy management system that monitors and optimizes electricity
            consumption in real time using IoT devices and AI-powered Flask agents
            through an interactive web dashboard.
          </p>

          <p className="mt-4">
            <strong>Role:</strong> Full Stack Developer
          </p>

          <p className="mt-2">
            <strong>Technologies:</strong> React, Node.js, Express.js, MySQL,
            Python, Flask, Arduino, PZEM Sensor, IoT
          </p>

          <p className="mt-2">
            <strong>Outcome:</strong> Developed a real-time energy monitoring
            system with live electricity usage data, analytics, and intelligent optimization.
          </p>
        </div>

        {/* Personal Portfolio */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            Personal Portfolio
          </h3>

          <p className="text-gray-600 mt-4">
            A responsive portfolio website showcasing my education, technical
            skills, professional experience, projects, and contact information
            through a modern and interactive user interface.
          </p>

          <p className="mt-4">
            <strong>Role:</strong> Front-End Developer
          </p>

          <p className="mt-2">
            <strong>Technologies:</strong> React, Tailwind CSS, JavaScript
          </p>

          <p className="mt-2">
            <strong>Outcome:</strong> Built a professional portfolio website to
            showcase my skills, projects, and achievements.
          </p>
        </div>

        {/* Job Portal */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            Job Portal
          </h3>

          <p className="text-gray-600 mt-4">
            A full-stack recruitment platform where employers can post job
            openings and job seekers can search and apply for available opportunities.
          </p>

          <p className="mt-4">
            <strong>Role:</strong> Full Stack Developer
          </p>

          <p className="mt-2">
            <strong>Technologies:</strong> Next.js, React, Node.js, MySQL,
            Prisma ORM
          </p>

          <p className="mt-2">
            <strong>Outcome:</strong> Developed a secure recruitment platform
            with job posting, application management, and authentication features.
          </p>
        </div>

        {/* To-Do List Web Application */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
          <h3 className="text-2xl font-bold">
            To-Do List Web Application
          </h3>

          <p className="text-gray-600 mt-4">
            A responsive task management application that enables users to add,
            edit, and delete tasks. Task data is stored using the browser's Local
            Storage, ensuring tasks remain available after refreshing or reopening
            the application.
          </p>

          <p className="mt-4">
            <strong>Role:</strong> Front-End Developer
          </p>

          <p className="mt-2">
            <strong>Technologies:</strong> HTML5, CSS3, JavaScript, Local Storage
          </p>

          <p className="mt-2">
            <strong>Outcome:</strong> Developed a fully functional task
            management application supporting CRUD operations with persistent
            client-side data storage.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;