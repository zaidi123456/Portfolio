function About() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20" id="about">
      <h2 className="text-4xl font-bold text-center text-blue-600">
        About Me
      </h2>

      <div className="mt-10 bg-white shadow-lg rounded-xl p-8">
        <p className="text-gray-700 leading-8">
          I am <strong>Syed Moez Raza Zaidi</strong>, an aspiring Full Stack Web
          Developer with a passion for building modern, responsive, and
          user-friendly web applications. I enjoy learning new technologies,
          solving real-world problems, and continuously improving my programming
          skills. My goal is to become a professional Full Stack Developer and
          contribute to innovative software solutions.
        </p>

        {/* Education */}
        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-blue-600">
            Education
          </h3>

          <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-2">
            <li>Bachelor of Science in Computer Science (BSCS)</li>
            <li>Iqra University, Islamabad</li>
            <li>Graduation: 2026</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default About;