import HeroImg from '../assets/img2.png.jpeg';

export default function Hero() {
  return (
    <section className="w-full min-h-screen bg-gray-900 text-white flex items-center justify-center py-10">
      <div className="max-w-6xl w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Text Section */}
        <div className="text-center md:text-left">
          <p className="text-green-400 text-sm sm:text-base md:text-lg mb-2 font-semibold uppercase tracking-wider">
            Full Stack Developer
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            Hi, I'm <span className="text-green-400">Bhuvaneshwari</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6">
            I specialize in building modern, scalable full-stack applications using both Frontend and Backend.
          </p>

          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 transition"
          >
            Contact Me
          </a>
        </div>

        {/* Image Section */}
        <div className="flex justify-center md:justify-end">
          <img
            src={HeroImg}
            alt="Bhuvaneshwari"
            className="rounded-xl object-top object-cover w-64 sm:w-72 md:w-96 h-[300px] sm:h-[400px] md:h-[460px] shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}
