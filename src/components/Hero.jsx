import profile from "../assets/ok.jpeg";

function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-blue-100 via-white to-indigo-100 pt-10 pb-20"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Left Side */}
          <div>
            <p className="text-blue-600 font-semibold text-lg">
              Hello, I'm
            </p>

            <h1 className="text-6xl font-extrabold mt-2">
              Syed Moez Raza Zaidi
            </h1>

            <h2 className="text-3xl text-gray-600 mt-4">
              Aspiring Full Stack Web Developer
            </h2>

            <p className="mt-6 text-gray-700 leading-8 text-lg">
              I am passionate about designing and developing modern,
              responsive, and user-friendly web applications. My goal is to
              become a skilled Full Stack Web Developer, continuously improve
              my technical expertise, and contribute to innovative software
              solutions.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
                Download CV
              </button>

              <a
  href="#contact"
  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition duration-300 inline-block"
>
  Contact Me
</a>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center md:justify-end">
            <img
              src={profile}
              alt="Syed Moez Raza Zaidi"
              className="w-80
               h-91 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;