function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <h2 className="text-4xl font-bold text-center text-blue-600">
        Contact Me
      </h2>

      <p className="text-center text-gray-600 mt-4">
        Feel free to reach out for opportunities, collaborations, or any questions.
      </p>

      <div className="mt-12 max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <div className="space-y-6">

          <div>
            <h3 className="text-lg font-semibold text-blue-600">Email</h3>
            <p className="text-gray-700">
              zaidiraza154@gmail.com
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-600">Phone</h3>
            <p className="text-gray-700">
              +92 337 6250124
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-600">Location</h3>
            <p className="text-gray-700">
              Islamabad, Pakistan
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-600">LinkedIn</h3>
            <a
              href="linkedin.com/in/raza-zaidi-b574202b3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              linkedin.com/in/raza-zaidi-b574202b3
            </a>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-600">GitHub</h3>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              github.com/yourusername
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;