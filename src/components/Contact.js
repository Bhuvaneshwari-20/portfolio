export default function Contact() {
  return (
    <section id="contact" className="w-full py-16 px-6 md:px-12 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-green-400">Contact Me</h2>
        <p className="text-gray-300 mb-10">
          Have a question or want to work together? Fill out the form below or reach out via email.
        </p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <textarea
            placeholder="Your Message"
            className="md:col-span-2 p-4 h-40 rounded-md bg-gray-800 text-white resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <button
            type="submit"
            className="md:col-span-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-md transition"
          >
            Send Message
          </button>
        </form>

        <div className="mt-10 text-sm text-gray-400">
          Or email me directly at:{" "}
          <a href="mailto:your-email@example.com" className="text-green-400 hover:underline">
            bhuvibhuvanak2003@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
